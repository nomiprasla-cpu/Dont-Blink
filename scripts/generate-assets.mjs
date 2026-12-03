import http from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const wwwDir = path.join(rootDir, 'www');
const assetsDir = path.join(rootDir, 'assets');
const iconsDir = path.join(wwwDir, 'icons');

const BROWSER_CANDIDATES = [
  process.env.CHROME_PATH,
  '/ms-playwright/chrome-headless-shell-linux64/chrome-headless-shell',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
].filter(Boolean);

function findBrowser() {
  return BROWSER_CANDIDATES.find((p) => existsSync(p)) || null;
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png'
};

function createGeneratorHtml() {
  return `<!doctype html>
<html>
<head><meta charset="utf-8"><title>Asset Renderer</title></head>
<body style="margin:0;background:#17122b;color:#f6f2eb;font-family:sans-serif;">
<script type="module">
  import { createEyes } from './eyes.js';

  function renderEye(size, bgHex, scaleFactor = 1) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    if (bgHex) {
      ctx.fillStyle = bgHex;
      ctx.fillRect(0, 0, size, size);
    }

    const eyeCanvas = document.createElement('canvas');
    eyeCanvas.width = Math.round(size * scaleFactor);
    eyeCanvas.height = Math.round(size * scaleFactor);
    const eyes = createEyes(eyeCanvas, { single: true, noVignette: true, staticMode: true });
    eyes.setConfig({ species: 'human', color: 'amber', shape: 'almond' });
    eyes.look(0, 0);
    eyes.strain(0.18);
    eyes.renderNow();

    const offset = Math.round((size - eyeCanvas.width) / 2);
    ctx.drawImage(eyeCanvas, offset, offset);
    return c.toDataURL('image/png');
  }

  function renderSolid(size, color) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, size, size);
    return c.toDataURL('image/png');
  }

  function renderSplash(size, bgColor) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, size, size);

    const eyeSize = Math.round(size * 0.34);
    const eyeCanvas = document.createElement('canvas');
    eyeCanvas.width = eyeSize;
    eyeCanvas.height = eyeSize;
    const eyes = createEyes(eyeCanvas, { single: true, noVignette: true, staticMode: true });
    eyes.setConfig({ species: 'human', color: 'amber', shape: 'almond' });
    eyes.look(0, 0);
    eyes.strain(0.12);
    eyes.renderNow();

    ctx.drawImage(eyeCanvas, Math.round((size - eyeSize) / 2), Math.round((size - eyeSize) / 2));
    return c.toDataURL('image/png');
  }

  const payload = {
    iconOnly: renderEye(1024, '#17122b', 0.92),
    iconForeground: renderEye(1024, null, 0.72),
    iconBackground: renderSolid(1024, '#17122b'),
    splashLight: renderSplash(2732, '#f6f2eb'),
    splashDark: renderSplash(2732, '#17122b'),
    pwa192: renderEye(192, '#17122b', 0.92),
    pwa512: renderEye(512, '#17122b', 0.92),
    pwaMaskable512: renderEye(512, '#17122b', 0.74),
    apple180: renderEye(180, '#17122b', 0.92)
  };

  document.body.innerHTML = '<pre id="out">' + JSON.stringify(payload) + '</pre>';
</script>
</body>
</html>`;
}

function saveDataUrl(dataUrl, dest) {
  const base64 = dataUrl.split(',')[1];
  return writeFile(dest, Buffer.from(base64, 'base64'));
}

async function main() {
  await mkdir(assetsDir, { recursive: true });
  await mkdir(iconsDir, { recursive: true });

  const server = http.createServer(async (req, res) => {
    const reqPath = (req.url || '/').split('?')[0];
    if (reqPath === '/__render_assets.html') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(createGeneratorHtml());
      return;
    }
    const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
    const fullPath = path.join(wwwDir, safePath);
    try {
      const data = await readFile(fullPath);
      const ext = path.extname(fullPath);
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end('Not found');
    }
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const url = `http://127.0.0.1:${port}/__render_assets.html`;

  const browser = findBrowser();
  if (!browser) {
    console.error('No headless Chrome/Chromium binary found. Set CHROME_PATH and re-run.');
    server.close();
    process.exit(1);
  }

  try {
    const { stdout } = await execFileAsync(
      browser,
      [
        '--headless=new',
        '--no-sandbox',
        '--disable-gpu',
        '--virtual-time-budget=4000',
        '--dump-dom',
        url
      ],
      { maxBuffer: 64 * 1024 * 1024 }
    );
    const match = stdout.match(/<pre id="out">([\s\S]*?)<\/pre>/);
    if (!match) {
      throw new Error('Could not extract rendered asset PNGs from headless browser.');
    }
    const assets = JSON.parse(match[1]);

    await Promise.all([
      saveDataUrl(assets.iconOnly, path.join(assetsDir, 'icon-only.png')),
      saveDataUrl(assets.iconForeground, path.join(assetsDir, 'icon-foreground.png')),
      saveDataUrl(assets.iconBackground, path.join(assetsDir, 'icon-background.png')),
      saveDataUrl(assets.splashLight, path.join(assetsDir, 'splash.png')),
      saveDataUrl(assets.splashDark, path.join(assetsDir, 'splash-dark.png')),
      saveDataUrl(assets.pwa192, path.join(iconsDir, 'icon-192.png')),
      saveDataUrl(assets.pwa512, path.join(iconsDir, 'icon-512.png')),
      saveDataUrl(assets.pwaMaskable512, path.join(iconsDir, 'icon-maskable-512.png')),
      saveDataUrl(assets.apple180, path.join(iconsDir, 'apple-touch-icon.png'))
    ]);
    console.log('Generated 1024x1024 icon, 2732x2732 light/dark splashes, and PWA icons.');
  } finally {
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
