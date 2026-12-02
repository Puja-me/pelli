/**
 * Guest-book API for Vercel (Node serverless function, no dependencies).
 *   GET  /api/wishes  -> { wishes: [...] }
 *   POST /api/wishes  -> { wish } (body: name, message, relation?, website = honeypot)
 *
 * Backend: Supabase (Postgres) through its REST API. Set these in
 * Vercel > Project > Settings > Environment Variables:
 *   SUPABASE_URL                e.g. https://abcd1234.supabase.co
 *   SUPABASE_SERVICE_ROLE_KEY   the secret "service_role" key (NEVER put it in front-end code)
 *   WISHES_MODERATION           "on" = new wishes stay hidden until you approve them (optional)
 *
 * Using Firebase, MongoDB, Airtable, etc. instead? Only listWishes() and
 * insertWish() below need to change.
 */
const URL_ = process.env.SUPABASE_URL, KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const MOD = (process.env.WISHES_MODERATION || '').toLowerCase() === 'on';
const H = () => ({ apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' });

async function listWishes() {
  const r = await fetch(`${URL_}/rest/v1/wishes?select=id,name,relation,message,created_at&approved=eq.true&order=created_at.desc&limit=150`, { headers: H() });
  if (!r.ok) throw new Error('db_read_' + r.status);
  return r.json();
}
async function insertWish(w) {
  const r = await fetch(`${URL_}/rest/v1/wishes`, { method: 'POST', headers: { ...H(), Prefer: 'return=representation' }, body: JSON.stringify({ ...w, approved: !MOD }) });
  if (!r.ok) throw new Error('db_write_' + r.status);
  return (await r.json())[0];
}

const hits = new Map(); // tiny per-instance rate limit: 5 wishes / 10 min / IP
function limited(ip) {
  const now = Date.now(), a = (hits.get(ip) || []).filter(t => now - t < 6e5);
  a.push(now); hits.set(ip, a); return a.length > 5;
}
const clean = (s, n) => String(s || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, n);

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!URL_ || !KEY) return res.status(503).json({ error: 'not_configured' });
  try {
    if (req.method === 'GET') return res.status(200).json({ wishes: await listWishes() });
    if (req.method === 'POST') {
      const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0] || 'x';
      if (limited(ip)) return res.status(429).json({ error: '429' });
      const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
      if (b.website) return res.status(200).json({ wish: null }); // bot filled the honeypot
      const name = clean(b.name, 50), message = clean(b.message, 500), relation = clean(b.relation, 30);
      if (!name || !message) return res.status(400).json({ error: 'Name and message are required' });
      const wish = await insertWish({ name, message, relation: relation || null });
      return res.status(200).json({ wish, pending: MOD });
    }
    res.setHeader('Allow', 'GET, POST'); return res.status(405).json({ error: 'method_not_allowed' });
  } catch (e) { console.error(e); return res.status(500).json({ error: 'server_error' }); }
};
