// Shared MySQL (Aiven) helper. Tables are created automatically on first use.
const mysql = require('mysql2/promise');
let pool, ready;
const cfg = () => {
  const x = new URL(process.env.DATABASE_URL), ca = process.env.DB_CA;
  return { host: x.hostname, port: +x.port || 3306, user: decodeURIComponent(x.username), password: decodeURIComponent(x.password),
    database: x.pathname.slice(1) || 'defaultdb', charset: 'utf8mb4', connectionLimit: 2, connectTimeout: 8000,
    ssl: process.env.DB_SSL === 'off' ? undefined : ca ? { ca: ca.replace(/\\n/g, '\n') } : { rejectUnauthorized: false } };
};
const init = async () => {
  await pool.query(`CREATE TABLE IF NOT EXISTS wishes (id BIGINT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(50) NOT NULL, relation VARCHAR(30) NULL,
    message VARCHAR(500) NOT NULL, approved TINYINT(1) NOT NULL DEFAULT 1, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP) CHARACTER SET utf8mb4`);
  await pool.query(`CREATE TABLE IF NOT EXISTS rsvps (id BIGINT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(60) NOT NULL, guests INT NOT NULL,
    events VARCHAR(200) NOT NULL, note VARCHAR(300) NULL, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP) CHARACTER SET utf8mb4`);
};
exports.configured = () => !!process.env.DATABASE_URL;
exports.q = async (sql, params) => {
  if (!pool) pool = mysql.createPool(cfg());
  if (!ready) ready = init().catch(e => { ready = null; throw e; });
  await ready;
  const [rows] = await pool.query(sql, params);
  return rows;
};
exports.clean = (s, n) => String(s || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, n);
exports.body = req => typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
const hits = new Map(); // small per-instance rate limit: 5 posts / 10 min / IP
exports.limited = req => { const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0] || 'x', now = Date.now(),
  a = (hits.get(ip) || []).filter(t => now - t < 6e5); a.push(now); hits.set(ip, a); return a.length > 5; };
