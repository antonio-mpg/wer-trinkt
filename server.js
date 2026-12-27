// Wer trinkt? Spielserver. Braucht nur Node, keine weiteren Pakete.
// Handys schicken Aktionen per POST /api/do und bekommen den Spielstand live über /api/events.
const http = require('http'), fs = require('fs'), path = require('path');
const G = require('./spiel.js');
const PORT = process.env.PORT || 3000;
setInterval(G.tick, 200);
setInterval(() => { for (const r of G.rooms.values()) for (const p of r.players) for (const c of p.conns) c.write(': da\n\n'); }, 15000);

/* ---------- Webserver ---------- */
const PUB = path.join(__dirname, 'public'), files = new Map();
const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
for (const f of fs.readdirSync(PUB)) if (TYPE[path.extname(f)]) files.set('/' + f, { body: fs.readFileSync(path.join(PUB, f)), type: TYPE[path.extname(f)] });
const json = (res, code, o) => { res.writeHead(code, { 'content-type': 'application/json', 'cache-control': 'no-store' }); res.end(JSON.stringify(o)); };
function body(req) {
  return new Promise((ok, no) => { let s = ''; req.on('data', d => { s += d; if (s.length > 12000) { no(new Error('zu groß')); req.destroy(); } }); req.on('end', () => { try { ok(JSON.parse(s || '{}') || {}); } catch (e) { no(e); } }); req.on('error', no); });
}

http.createServer(async (req, res) => {
  try {
    const u = new URL(req.url, 'http://x');
    if (req.method === 'GET' && u.pathname === '/api/events') {
      const r = G.getRoom(u.searchParams.get('code')); if (!r) return json(res, 404, { error: 'Diese Runde gibt es nicht mehr.' });
      const t = u.searchParams.get('token'), p = r.players.find(x => x.token === t);
      if (!p) return json(res, 404, { error: 'Du bist nicht mehr in dieser Runde.' });
      res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache, no-transform', 'x-accel-buffering': 'no' });
      res.on('error', () => {}); req.on('close', () => G.disconnect(p, res));
      return G.connect(r, p, res);
    }
    if (req.method === 'POST' && u.pathname.startsWith('/api/')) {
      const b = await body(req);
      const o = u.pathname === '/api/create' ? G.enter(b, true) : u.pathname === '/api/join' ? G.enter(b) : u.pathname === '/api/do' ? G.act(b) : null;
      if (o) return json(res, o.status, o);
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 404, { error: 'Nicht gefunden.' });
    const f = files.get(u.pathname) || (/^\/(r\/)?[a-z]{0,4}\/?$/i.test(u.pathname) ? files.get('/index.html') : null);
    if (!f) { res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }); return res.end('Nicht gefunden'); }
    res.writeHead(200, { 'content-type': f.type, 'cache-control': f.type.startsWith('font') ? 'public, max-age=604800' : 'no-cache', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer' });
    res.end(req.method === 'HEAD' ? undefined : f.body);
  } catch (e) { if (!res.headersSent) json(res, 400, { error: 'Das hat nicht geklappt.' }); else res.end(); }
}).listen(PORT, () => console.log('Wer trinkt? läuft auf Port ' + PORT));
