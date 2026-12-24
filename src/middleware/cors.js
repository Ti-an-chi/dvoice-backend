export const cors = () => (request) => {
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'access-control-allow-origin': 'http://localhost:7700',
        'access-control-allow-methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
        'access-control-allow-headers': 'Content-Type, Authorization',
        'access-control-max-age': '86400',
      },
    });
  }
  // Non-preflight: continue
};

// middleware/cors.js
const ALLOWED = new Set(['http://localhost:7700', 'http://localhost:8800']);

export const withCors = (request, response) => {
  const origin = request.headers.get('origin');
  const allow = origin && ALLOWED.has(origin) ? origin : null;
  const headers = new Headers(response?.headers);

  if (allow) {
    headers.set('access-control-allow-origin', allow);
    headers.append('vary', 'Origin');
  }
  if (request.method === 'OPTIONS') {
    headers.set('access-control-allow-methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    headers.set('access-control-allow-headers', 'Content-Type, Authorization');
    headers.set('access-control-max-age', '86400');
    return new Response(null, { status: 204, headers });
  }
  return new Response(response?.body ?? null, { status: response?.status ?? 500, headers });
};