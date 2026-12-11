// Yozish (PUT/POST/DELETE) faqat boshlovchi paroli bilan. Oʻqish (GET) hamma uchun ochiq.
export async function onRequest(c) {
  const { request: r, env } = c;
  if (r.method !== 'GET' && r.method !== 'HEAD') {
    const k = r.headers.get('x-admin-key') || '';
    if (!env.ADMIN_PASSWORD || k !== env.ADMIN_PASSWORD)
      return new Response('{"error":"auth"}', { status: 401, headers: { 'content-type': 'application/json' } });
  }
  const res = await c.next();
  const out = new Response(res.body, res);
  out.headers.set('cache-control', 'no-store');
  return out;
}
