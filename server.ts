import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const wwwDir = path.join(__dirname, 'www');

const app = express();
const PORT = 3000;

app.use(
  express.static(wwwDir, {
    setHeaders(res, filePath) {
      if (filePath.endsWith('.mjs')) {
        res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      } else if (filePath.endsWith('.wasm')) {
        res.setHeader('Content-Type', 'application/wasm');
      } else if (filePath.endsWith('.task')) {
        res.setHeader('Content-Type', 'application/octet-stream');
      } else if (filePath.endsWith('.woff2')) {
        res.setHeader('Content-Type', 'font/woff2');
      }
    }
  })
);

app.get('*', (_req, res) => {
  res.sendFile(path.join(wwwDir, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Don't Blink serving www/ on http://0.0.0.0:${PORT}`);
});
