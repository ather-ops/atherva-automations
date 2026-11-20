import test from 'node:test';
import assert from 'node:assert/strict';
import { validate, handler, storageFailureCategory } from '../server/feature-requests.js';
const valid = { request_id: 'b6d88b53-6154-4b9f-9b4e-4d1f22b9a0a1', full_name: ' Test Name ', email: 'name@example.com', role: 'Developer', business_name: '', website: 'https://example.com', business_type: 'Startup', requested_features: ['AI Content Generation'], feature_description: 'Create useful content', usage_type: 'Personal use', additional_suggestions: '', consent: true };
function response() { return { statusCode: 200, headers: {}, setHeader(k,v) { this.headers[k] = v; }, status(n) { this.statusCode = n; return this; }, json(value) { this.body = value; return this; } }; }
test('validates and cleans a legitimate request', () => { const result = validate(valid); assert.equal(result.data.full_name, 'Test Name'); assert.equal(result.data.email, valid.email); });
test('rejects invalid email, missing consent, malformed URL and invalid features', () => { for (const change of [{email:'invalid'}, {consent:false}, {website:'javascript:alert(1)'}, {requested_features:['invented']}, {requested_features:[]}, {usage_type:'invented'}]) assert.ok(validate({...valid,...change}).error); });
test('never claims success without database configuration', async () => { const oldDb = process.env.DATABASE_URL; const oldSecret = process.env.RATE_LIMIT_SECRET; delete process.env.DATABASE_URL; delete process.env.RATE_LIMIT_SECRET; try { const res = response(); await handler({method:'POST', headers:{'content-type':'application/json',host:'example.com',origin:'https://example.com'}, body:valid},res); assert.equal(res.statusCode,503); assert.equal(res.body.ok,undefined); } finally { if (oldDb !== undefined) process.env.DATABASE_URL = oldDb; if (oldSecret !== undefined) process.env.RATE_LIMIT_SECRET = oldSecret; } });
test('rejects cross-origin and non-POST requests', async () => { let res = response(); await handler({method:'GET',headers:{}},res); assert.equal(res.statusCode,405); res = response(); await handler({method:'POST',headers:{host:'example.com',origin:'https://evil.example','content-type':'application/json'},body:valid},res); assert.equal(res.statusCode,403); });

test('database diagnostics categorize errors without exposing messages or unknown codes', () => {
  assert.equal(storageFailureCategory({code: '42P01', message: 'private data'}), 'missing_table');
  assert.equal(storageFailureCategory({code: '28P01'}), 'authentication_failed');
  assert.equal(storageFailureCategory({code: '42501'}), 'permission_denied');
  assert.equal(storageFailureCategory({code: 'private-secret'}), 'other');
  assert.equal(storageFailureCategory(new Error('secret')), 'other');
});
