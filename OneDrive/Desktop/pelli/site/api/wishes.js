/** Guest-book API (Vercel + Aiven MySQL).  GET -> { wishes }   POST -> { wish, pending }
 *  Env: DATABASE_URL, optional DB_CA, optional WISHES_MODERATION=on (new wishes hidden until approved in /admin) */
const { q, configured, clean, body, limited } = require('./_db');
const MOD = (process.env.WISHES_MODERATION || '').toLowerCase() === 'on';
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!configured()) return res.status(503).json({ error: 'not_configured' });
  try {
    if (req.method === 'GET') return res.status(200).json({ wishes: await q('SELECT id,name,relation,message,created_at FROM wishes WHERE approved=1 ORDER BY created_at DESC LIMIT 150') });
    if (req.method === 'POST') {
      if (limited(req)) return res.status(429).json({ error: '429' });
      const b = body(req);
      if (b.website) return res.status(200).json({ wish: null }); // honeypot
      const name = clean(b.name, 50), message = clean(b.message, 500), relation = clean(b.relation, 30) || null;
      if (!name || !message) return res.status(400).json({ error: 'Name and message are required' });
      await q('INSERT INTO wishes (name,relation,message,approved) VALUES (?,?,?,?)', [name, relation, message, MOD ? 0 : 1]);
      return res.status(200).json({ wish: { name, relation, message, created_at: new Date().toISOString() }, pending: MOD });
    }
    res.setHeader('Allow', 'GET, POST'); return res.status(405).json({ error: 'method_not_allowed' });
  } catch (e) { console.error(e); return res.status(500).json({ error: 'server_error' }); }
};
