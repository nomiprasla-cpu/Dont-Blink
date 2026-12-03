import { mkdir, cp, readFile, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const wwwDir = path.join(rootDir, 'www');

const MEDIAPIPE_SRC = path.join(rootDir, 'node_modules', '@mediapipe', 'tasks-vision');
const MEDIAPIPE_DEST = path.join(wwwDir, 'vendor', 'mediapipe');
const MODELS_DEST = path.join(wwwDir, 'models');
const FONTS_DEST = path.join(wwwDir, 'fonts');

const FACE_LANDMARKER_URL =
  'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';

const GOOGLE_FONTS_CSS_URL =
  'https://fonts.googleapis.com/css2?family=Bungee&family=DM+Sans:wght@400;500;700&family=JetBrains+Mono:wght@500;700&display=swap';

// Modern Chrome UA ensures Google Fonts serves compressed .woff2 files
const CHROME_UA =
  'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Mobile Safari/537.36';

async function downloadFile(url, destPath, headers = {}) {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: ${res.status} ${res.statusText}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(destPath, buf);
  return buf.byteLength;
}

async function vendorMediaPipe() {
  await rm(MEDIAPIPE_DEST, { recursive: true, force: true });
  await mkdir(path.join(MEDIAPIPE_DEST, 'wasm'), { recursive: true });

  const bundleSrc = path.join(MEDIAPIPE_SRC, 'vision_bundle.mjs');
  const bundleDest = path.join(MEDIAPIPE_DEST, 'vision_bundle.mjs');
  let bundleText = await readFile(bundleSrc, 'utf8');

  // Neutralize built-in ODML telemetry logging so zero external requests or failed XHRs occur
  bundleText = bundleText.replace(
    /flush\(t,e\)\{if\(this\.error\)e\?\.\("net-send-failed"\);/,
    'flush(t,e){this.i=[];t?.();return;if(this.error)e?.("net-send-failed");'
  );
  if (bundleText.includes('https://odml.pa.googleapis.com')) {
    bundleText = bundleText.replace(
      /https:\/\/odml\.pa\.googleapis\.com[^"'` ]*/g,
      ''
    );
  }

  await writeFile(bundleDest, bundleText, 'utf8');

  await cp(path.join(MEDIAPIPE_SRC, 'wasm'), path.join(MEDIAPIPE_DEST, 'wasm'), {
    recursive: true
  });
  console.log('Vendored @mediapipe/tasks-vision into www/vendor/mediapipe/');
}

async function vendorModel() {
  await mkdir(MODELS_DEST, { recursive: true });
  const modelPath = path.join(MODELS_DEST, 'face_landmarker.task');
  const bytes = await downloadFile(FACE_LANDMARKER_URL, modelPath);
  console.log(`Downloaded face_landmarker.task (${(bytes / 1024 / 1024).toFixed(2)} MB)`);
}

async function vendorFonts() {
  await rm(FONTS_DEST, { recursive: true, force: true });
  await mkdir(FONTS_DEST, { recursive: true });

  const res = await fetch(GOOGLE_FONTS_CSS_URL, {
    headers: { 'User-Agent': CHROME_UA }
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch Google Fonts CSS: ${res.status}`);
  }
  const css = await res.text();

  const blocks = css.split(/(?=\/\*\s*[^*]+\s*\*\/\s*@font-face)/g);
  const keptBlocks = blocks.filter((block) => {
    const m = block.match(/\/\*\s*([^*]+?)\s*\*\//);
    if (!m) return true;
    const subset = m[1].trim().toLowerCase();
    return subset === 'latin' || subset === 'latin-ext';
  });

  const urlToLocal = new Map();
  let fileIndex = 0;
  let localCss = '';

  for (let block of keptBlocks) {
    const urls = [...block.matchAll(/url\((https:\/\/[^)]+\.woff2)\)/g)];
    for (const match of urls) {
      const remoteUrl = match[1];
      let localName = urlToLocal.get(remoteUrl);
      if (!localName) {
        const familyMatch = block.match(/font-family:\s*['"]?([^;'"]+)['"]?/i);
        const weightMatch = block.match(/font-weight:\s*([^;]+)/i);
        const slug = (familyMatch?.[1] || 'font')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-');
        const weight = (weightMatch?.[1] || '400')
          .trim()
          .replace(/\s+/g, '-');
        fileIndex += 1;
        localName = `${slug}-${weight}-${fileIndex}.woff2`;
        await downloadFile(remoteUrl, path.join(FONTS_DEST, localName));
        urlToLocal.set(remoteUrl, localName);
      }
      block = block.replaceAll(remoteUrl, `./${localName}`);
    }
    localCss += block + '\n';
  }

  await writeFile(path.join(FONTS_DEST, 'fonts.css'), localCss.trim() + '\n', 'utf8');
  console.log(`Downloaded ${urlToLocal.size} local woff2 font files into www/fonts/`);
}

async function main() {
  await vendorMediaPipe();
  await vendorModel();
  await vendorFonts();
  console.log('Offline vendoring complete.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
