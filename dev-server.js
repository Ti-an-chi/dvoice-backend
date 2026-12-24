// dev-server.js — local node server that runs the Cloudflare Worker module
import { createServer } from 'http';
import { loadEnv } from './src/utils/loadEnv.js';

loadEnv();

// Env passed to the worker. Add anything else your controllers need.
const env = {
  B2_KEY_ID: process.env.B2_KEY_ID,
  B2_APPLICATION_KEY: process.env.B2_APPLICATION_KEY,
  
  B2_BUCKET_NAME: process.env.B2_BUCKET_NAME,
  B2_REGION: process.env.B2_REGION,
  B2_ENDPOINT: process.env.B2_ENDPOINT,
};

const PORT = process.env.PORT ? Number(process.env.PORT) : 39217;

// Import the worker AFTER loadEnv() so any module-level env reads are set.
const { default: worker } = await import('./src/index.js');

const server = createServer(async (req, res) => {
  // Read request body (only for methods that can have one)
  const hasBody = !['GET', 'HEAD', 'DELETE'].includes(req.method);
  const chunks = [];
  if (hasBody) {
    for await (const chunk of req) chunks.push(chunk);
  }
  const body = chunks.length ? Buffer.concat(chunks) : undefined;

  // Build a Fetch API Request that the Worker understands
  const url = `http://${req.headers.host}${req.url}`;
  const headers = new Headers();
  for (const [k, v] of Object.entries(req.headers)) {
    if (v !== undefined) headers.set(k, Array.isArray(v) ? v.join(', ') : v);
  }
  const request = new Request(url, {
    method: req.method,
    headers,
    body,
    // Cloudflare Workers supports duplex; node's undici needs this to allow streams.
    duplex: hasBody ? 'half' : undefined,
  });

  // Context stub so ctx.anything doesn't crash
  const ctx = { waitUntil: () => {}, passThroughOnException: () => {} };

  try {
    const response = await worker.fetch(request, env, ctx);
    res.statusCode = response.status;
    for (const [key, value] of response.headers) {
      res.setHeader(key, value);
    }
    const text = await response.text();
    res.end(text);
  } catch (err) {
    console.error('[dev-server] unhandled:', err);
    res.statusCode = 500;
    res.setHeader('content-type', 'application/json');
    res.end(JSON.stringify({ success: false, error: err.message }));
  }
});

server.listen(PORT, () => {
  console.log(`\n  Local:    http://localhost:${PORT}`);
  console.log(`  Health:   http://localhost:${PORT}/api/health`);
  console.log(`  Overview: http://localhost:${PORT}/api/overview`);
  console.log(`  Env:      Supabase ${env.SUPABASE_URL ? '✓' : '—'}, JWT ${env.JWT_SECRET ? '✓' : '—'}\n`);
});