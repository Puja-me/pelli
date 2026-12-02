/** RSVP API: POST { name, guests, events, note } -> saved in MySQL so you can see totals in /admin */
const { q, configured, clean, body, limited } = require('./_db');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  if (!configured()) return res.status(503).json({ error: 'not_configured' });
  try {
    if (limited(req)) return res.status(429).json({ error: '429' });
    const b = body(req), name = clean(b.name, 60), events = clean(b.events, 200), note = clean(b.note, 300) || null;
    const guests = Math.min(30, Math.max(1, parseInt(b.guests, 10) || 1));
    if (!name) return res.status(400).json({ error: 'Name is required' });
    await q('INSERT INTO rsvps (name,guests,events,note) VALUES (?,?,?,?)', [name, guests, events || '-', note]);
    return res.status(200).json({ ok: true });
  } catch (e) { console.error(e); return res.status(500).json({ error: 'server_error' }); }
};
