const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json' } });

export async function onRequestGet({ env, params, request }) {
  const row = await env.DB.prepare('SELECT data,updated FROM games WHERE id=?').bind(params.id).first();
  if (!row) return J({ error: 'topilmadi' }, 404);
  const since = +new URL(request.url).searchParams.get('since') || 0;
  if (since && row.updated <= since) return J({ same: true });
  const g = JSON.parse(row.data);
  g.updated = row.updated;
  return J(g);
}

export async function onRequestPut({ env, params, request }) {
  const g = await request.json();
  delete g.updated;
  const n = Date.now();
  const players = g.g && g.g.group ? g.g.group.flat().length : 0;
  await env.DB.prepare(
    `INSERT INTO games(id,date,author,stage,players,data,created,updated) VALUES(?1,?2,?3,?4,?5,?6,?7,?7)
     ON CONFLICT(id) DO UPDATE SET date=excluded.date,author=excluded.author,stage=excluded.stage,
     players=excluded.players,data=excluded.data,updated=excluded.updated`
  ).bind(params.id, g.date || '', g.author || '', g.stage || '', players, JSON.stringify(g), n).run();
  return J({ ok: 1, updated: n });
}

export async function onRequestDelete({ env, params }) {
  await env.DB.prepare('DELETE FROM games WHERE id=?').bind(params.id).run();
  return J({ ok: 1 });
}
