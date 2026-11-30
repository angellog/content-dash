const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = __dirname;
const types = { '.html': 'text/html', '.js': 'text/javascript' };
const srv = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(req.url.split('?')[0]));
  fs.readFile(p, (e, d) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' }); res.end(d); });
}).listen(0, async () => {
  const port = srv.address().port;
  const [,, out = 'bix3d.png', w = 1080, h = 1350] = process.argv;
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: +w, height: +h } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  await p.goto(`http://127.0.0.1:${port}/${process.env.SCENE || 'scene.html'}?w=${w}&h=${h}${process.env.Q || ''}`);
  await p.waitForFunction('window.__done === true', null, { timeout: 120000 }).catch(e => errs.push('timeout'));
  await p.screenshot({ path: out, omitBackground: (process.env.Q || '').includes('bg=none') });
  if (errs.length) console.log('ERRORS:', errs.join('\n'));
  await b.close(); srv.close();
});
