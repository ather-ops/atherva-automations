import { createHash, createHmac } from 'node:crypto';
import pg from 'pg';

export const ROLES = ['Business Owner', 'Digital Marketer', 'Marketing Agency', 'Developer', 'Startup Founder', 'Student', 'Other'];
export const BUSINESS_TYPES = ['Startup', 'Small Business', 'Digital Marketing Agency', 'E-commerce', 'SaaS', 'Personal Brand', 'Other'];
export const FEATURES = ['AI Marketing Manager', 'Market Research Agent', 'Competitor Analysis', 'AI Marketing Strategy', 'AI Content Generation', 'Social Media Automation', 'Social Media Scheduling', 'Email Marketing Automation', 'Campaign Management', 'Marketing Analytics', 'Custom AI Marketing Agents', 'Other'];
export const USAGES = ['Personal use', 'My business', 'Marketing agency', 'Developer / Open-source contribution', 'Research and experimentation'];
const clean = (value, max) => typeof value === 'string' ? value.trim().replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').slice(0, max) : '';
export function validate(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return { error: 'Invalid request.' };
  const full_name = clean(body.full_name, 100), email = clean(body.email, 254), role = clean(body.role, 60), business_name = clean(body.business_name, 120), website = clean(body.website, 2048), business_type = clean(body.business_type, 60), usage_type = clean(body.usage_type, 80), feature_description = clean(body.feature_description, 4000), additional_suggestions = clean(body.additional_suggestions, 2000), request_id = clean(body.request_id, 36);
  const requested_features = Array.isArray(body.requested_features) ? [...new Set(body.requested_features)] : [];
  if (!full_name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Please enter your name and a valid email address.' };
  if (!ROLES.includes(role) || !BUSINESS_TYPES.includes(business_type) || !USAGES.includes(usage_type)) return { error: 'Please select your role, business type, and intended use.' };
  if (!requested_features.length || requested_features.length > FEATURES.length || requested_features.some(f => !FEATURES.includes(f))) return { error: 'Please select at least one valid feature.' };
  if (!feature_description || body.consent !== true || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(request_id)) return { error: 'Please describe your request and agree to the consent statement.' };
  if (website) { try { const url = new URL(website); if (!['http:', 'https:'].includes(url.protocol)) throw new Error(); } catch { return { error: 'Enter a valid website URL starting with http:// or https://.' }; } }
  return { data: { request_id, full_name, email, role, business_name, website, business_type, requested_features, usage_type, feature_description, additional_suggestions, consent: true } };
}
// Categorize common database errors for easier diagnosis.
export function storageFailureCategory(error) {
  const categories = {
    '42P01': 'missing_table', '42703': 'schema_mismatch', '42P10': 'schema_mismatch',
    '42501': 'permission_denied', '28P01': 'authentication_failed', '28000': 'authentication_failed',
    '3D000': 'database_not_found', 'ECONNREFUSED': 'connection_refused',
    'ENOTFOUND': 'dns_failure', 'EAI_AGAIN': 'dns_failure', 'ETIMEDOUT': 'connection_timeout',
    'ECONNRESET': 'connection_reset', 'CERT_HAS_EXPIRED': 'tls_failure',
    'SELF_SIGNED_CERT_IN_CHAIN': 'tls_failure', 'UNABLE_TO_VERIFY_LEAF_SIGNATURE': 'tls_failure',
  };
  return categories[error?.code] || 'other';
}
let pool;
export async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Method not allowed.' }); }
  const origin = req.headers.origin;
  try { if (origin && new URL(origin).host !== req.headers.host) return res.status(403).json({ error: 'Invalid request origin.' }); } catch { return res.status(403).json({ error: 'Invalid request origin.' }); }
  if (!String(req.headers['content-type'] || '').toLowerCase().startsWith('application/json')) return res.status(415).json({ error: 'Expected JSON.' });
  if (Number(req.headers['content-length'] || 0) > 16000 || JSON.stringify(req.body ?? {}).length > 16000) return res.status(413).json({ error: 'Request is too large.' });
  const { data, error } = validate(req.body);
  if (error) return res.status(400).json({ error });
  if (!process.env.DATABASE_URL || !process.env.RATE_LIMIT_SECRET || process.env.RATE_LIMIT_SECRET.length < 32) return res.status(503).json({ error: 'Feature requests are not configured yet. Please try again later.' });
  const ip = process.env.VERCEL ? String(req.headers['x-vercel-forwarded-for'] || req.headers['x-forwarded-for'] || '').split(',')[0].trim() : req.socket?.remoteAddress;
  if (!ip) return res.status(503).json({ error: 'Unable to process this request. Please try again later.' });
  const key = createHmac('sha256', process.env.RATE_LIMIT_SECRET).update(ip).digest('hex');
  let client;
  let stage = 'connect';
  try {
    pool ||= new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 2, idleTimeoutMillis: 10000, connectionTimeoutMillis: 5000 });
    client = await pool.connect();
    stage = 'begin';
    await client.query('BEGIN');
    stage = 'rate_limit';
    const rate = await client.query(`INSERT INTO feature_request_rate_limits (client_hash, window_start, count) VALUES ($1, now(), 1)
      ON CONFLICT (client_hash) DO UPDATE SET window_start = CASE WHEN feature_request_rate_limits.window_start < now() - interval '15 minutes' THEN now() ELSE feature_request_rate_limits.window_start END,
      count = CASE WHEN feature_request_rate_limits.window_start < now() - interval '15 minutes' THEN 1 ELSE feature_request_rate_limits.count + 1 END RETURNING count`, [key]);
    if (rate.rows[0].count > 5) { await client.query('COMMIT'); return res.status(429).json({ error: 'Too many requests. Please try again in 15 minutes.' }); }
    const fingerprint = createHash('sha256').update(JSON.stringify(data)).digest('hex');
    stage = 'save';
    const saved = await client.query(`INSERT INTO feature_requests (id, full_name, email, role, business_name, website, business_type, requested_features, usage_type, feature_description, additional_suggestions, consent, request_hash)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) ON CONFLICT (id) DO UPDATE SET id = feature_requests.id RETURNING request_hash`, [data.request_id, data.full_name, data.email, data.role, data.business_name, data.website, data.business_type, data.requested_features, data.usage_type, data.feature_description, data.additional_suggestions, data.consent, fingerprint]);
    if (saved.rows[0].request_hash !== fingerprint) { await client.query('ROLLBACK'); return res.status(409).json({ error: 'This request was already saved with different details. Submit again to send a new request.' }); }
    stage = 'commit';
    await client.query('COMMIT');
    return res.status(200).json({ ok: true });
  } catch (err) {
    if (client) await client.query('ROLLBACK').catch(() => {});
    console.error(`Feature request storage failed: stage=${stage} category=${storageFailureCategory(err)}`, err);
    return res.status(503).json({ error: 'We could not save your request. Please try again later.' });
  } finally { client?.release(); }
}
