export async function onRequestGet({ env }) {
  const { results } = await env.DB.prepare(
    'SELECT id,date,author,stage,players,updated FROM games ORDER BY created DESC'
  ).all();
  return new Response(JSON.stringify(results), { headers: { 'content-type': 'application/json' } });
}
