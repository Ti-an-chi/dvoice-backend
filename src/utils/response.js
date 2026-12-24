export const json = (body, status = 200, extra = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', ...extra },
  });

export const ok = (data) => json({ success: true, data });
export const created = (data) => json({ success: true, data }, 201);
export const noContent = () => new Response(null, { status: 204 });
export const badRequest = (message) => json({ success: false, error: message }, 400);
export const notFound = (message = 'Not found') => json({ success: false, error: message }, 404);
export const conflict = (message) => json({ success: false, error: message }, 409);
export const serverError = (message = 'Internal error') =>
  json({ success: false, error: message }, 500);