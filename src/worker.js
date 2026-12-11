const J = (o, s = 200) => new Response(JSON.stringify(o), {
  status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' }
});

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (!u.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
      const method = req.method;
    const pw = String(env.ADMIN_PASSWORD || '').trim();

    // Tekshiruv uchun (parolning oʻzi koʻrsatilmaydi)
    if (u.pathname === '/api/status') return J({ db: !!env.DB, admin_password_set: !!pw, ascii_only: /^[\x20-\x7e]*$/.test(pw) });

    // Yozish faqat boshlovchi paroli bilan; oʻqish hamma uchun ochiq
    if (method !== 'GET' && method !== 'HEAD') {
      const k = (req.headers.get('x-admin-key') || '').trim();
      if (!pw || k !== pw) return J({ error: 'auth' }, 401);
    }

    try {
      if (u.pathname === '/api/login' && method === 'POST') return J({ ok: 1 });

      if (u.pathname === '/api/games' && method === 'GET') {
        const { results } = await env.DB.prepare(
          'SELECT id,date,author,stage,players,updated FROM games ORDER BY created DESC'
        ).all();
        return J(results);
      }

      const m = u.pathname.match(/^\/api\/games\/([^/]+)$/);
      if (m) {
        const id = decodeURIComponent(m[1]);

        if (method === 'GET') {
          const row = await env.DB.prepare('SELECT data,updated FROM games WHERE id=?').bind(id).first();
          if (!row) return J({ error: 'topilmadi' }, 404);
          const since = +u.searchParams.get('since') || 0;
          if (since && row.updated <= since) return J({ same: true });
          const g = JSON.parse(row.data);
          g.updated = row.updated;
          return J(g);
        }

        if (method === 'PUT') {
          const g = await req.json();
          delete g.updated;
          const n = Date.now();
          const players = g.g && g.g.group ? g.g.group.flat().length : 0;
          await env.DB.prepare(
            `INSERT INTO games(id,date,author,stage,players,data,created,updated) VALUES(?1,?2,?3,?4,?5,?6,?7,?7)
             ON CONFLICT(id) DO UPDATE SET date=excluded.date,author=excluded.author,stage=excluded.stage,
             players=excluded.players,data=excluded.data,updated=excluded.updated`
          ).bind(id, g.date || '', g.author || '', g.stage || '', players, JSON.stringify(g), n).run();
          return J({ ok: 1, updated: n });
        }

        if (method === 'DELETE') {
          await env.DB.prepare('DELETE FROM games WHERE id=?').bind(id).run();
          return J({ ok: 1 });
        }
      }
      return J({ error: 'yoʻq' }, 404);
    } catch (e) {
      return J({ error: String(e) }, 500);
    }
  }
};
