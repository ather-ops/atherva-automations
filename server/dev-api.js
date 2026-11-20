import http from 'node:http';
import { handler } from './feature-requests.js';
const server = http.createServer(async (req, res) => {
  res.status = (code) => { res.statusCode = code; return res; };
  res.json = (data) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(data)); };
  if (req.url?.split('?')[0] !== '/api/feature-requests') return res.status(404).json({ error: 'Not found.' });
  let body = '';
  for await (const chunk of req) { body += chunk; if (body.length > 16000) return res.status(413).json({ error: 'Request too large.' }); }
  try { req.body = body ? JSON.parse(body) : {}; } catch { return res.status(400).json({ error: 'Invalid JSON.' }); }
  await handler(req, res);
});
server.listen(3001, '127.0.0.1', () => console.log('Feature request API listening on port 3001'));
