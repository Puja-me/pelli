/** Private admin API. Send header  Authorization: Bearer <ADMIN_TOKEN>.
 *  GET -> { rsvps, wishes, totals }     POST { action: approve|hide|delete, id, kind?: 'rsvp' } */
const crypto = require('crypto');
const { q, configured, body } = require('./_db');
const ok = t => { const a = Buffer.from(String(t || '')), b = Buffer.from(process.env.ADMIN_TOKEN || '');
  return b.length > 7 && a.length === b.length && crypto.timingSafeEqual(a, b); };
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!configured() || !process.env.ADMIN_TOKEN) return res.status(503).json({ error: 'not_configured' });
  if (!ok((req.headers.authorization || '').replace(/^Bearer /, ''))) return res.status(401).json({ error: 'unauthorized' });
  try {
    if (req.method === 'GET') {
      const rsvps = await q('SELECT id,name,guests,events,note,created_at FROM rsvps ORDER BY created_at DESC');
      const wishes = await q('SELECT id,name,relation,message,approved,created_at FROM wishes ORDER BY created_at DESC LIMIT 500');
      return res.status(200).json({ rsvps, wishes, totals: { families: rsvps.length, guests: rsvps.reduce((s, r) => s + r.guests, 0) } });
    }
    if (req.method === 'POST') {
      const { action, id, kind } = body(req), n = parseInt(id, 10); if (!n) return res.status(400).json({ error: 'bad_id' });
      if (kind === 'rsvp' && action === 'delete') await q('DELETE FROM rsvps WHERE id=?', [n]);
      else if (action === 'delete') await q('DELETE FROM wishes WHERE id=?', [n]);
      else if (action === 'approve' || action === 'hide') await q('UPDATE wishes SET approved=? WHERE id=?', [action === 'approve' ? 1 : 0, n]);
      else return res.status(400).json({ error: 'bad_action' });
      return res.status(200).json({ ok: true });
    }
    return res.status(405).json({ error: 'method_not_allowed' });
  } catch (e) { console.error(e); return res.status(500).json({ error: 'server_error' }); }
};
