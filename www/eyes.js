export const HUMAN_COLORS = ['brown', 'hazel', 'green', 'blue', 'grey', 'amber', 'violet', 'red'];
export const HUMAN_SHAPES = ['almond', 'round', 'hooded', 'upturned', 'downturned', 'monolid'];
export const SPECIES_LIST = ['human', 'cat', 'wolf', 'owl', 'goat', 'snake'];
export const VIEW_LIST = ['character', 'eyes'];

// Chibi character palettes: big heads, tiny bodies
const CHARACTER_STYLES = {
  human: { skin: '#f0c39e', skinShade: '#d39a76', body: '#6b5bd6', bodyShade: '#4b3fa8', limb: '#f0c39e', hair: '#3b2418', feet: '#2a2140' },
  cat:   { skin: '#eea25a', skinShade: '#c97a38', body: '#eea25a', bodyShade: '#c97a38', limb: '#eea25a', muzzle: '#fbe8d2', inner: '#f3a3a8', stripe: '#b8642a', feet: '#fbe8d2' },
  wolf:  { skin: '#8e94a8', skinShade: '#676c80', body: '#8e94a8', bodyShade: '#676c80', limb: '#8e94a8', muzzle: '#e2e4ec', inner: '#c9a3ae', feet: '#4a4d5c' },
  owl:   { skin: '#8b6141', skinShade: '#664430', body: '#8b6141', bodyShade: '#664430', limb: '#6e4c33', disc: '#e2c494', belly: '#efd8ae', beak: '#f2a33a', feet: '#f2a33a' },
  goat:  { skin: '#ece0c8', skinShade: '#c9b89a', body: '#ece0c8', bodyShade: '#c9b89a', limb: '#ece0c8', horn: '#8d8072', hornShade: '#5e5449', inner: '#f0b7b2', feet: '#4b3d33' },
  snake: { skin: '#5fa047', skinShade: '#3f7430', body: '#5fa047', bodyShade: '#3f7430', belly: '#d8e69a', spot: '#2f5a24', tongue: '#e03a4f' }
};

const COLOR_PALETTES = {
  brown:  { outer: '#2a1308', mid: '#5f3216', inner: '#9b5e2e', collarette: '#bd8046', crypt: '#170903' },
  hazel:  { outer: '#2d3719', mid: '#6e732f', inner: '#b38332', collarette: '#cda14b', crypt: '#181c0b' },
  green:  { outer: '#143929', mid: '#2d7955', inner: '#66b17a', collarette: '#a5c26e', crypt: '#092016' },
  blue:   { outer: '#123057', mid: '#2b6aa8', inner: '#72b1e0', collarette: '#bde0f5', crypt: '#081830' },
  grey:   { outer: '#2f3945', mid: '#647586', inner: '#9fb0bf', collarette: '#cbd3da', crypt: '#171d24' },
  amber:  { outer: '#4b2507', mid: '#ae6111', inner: '#e89b24', collarette: '#fac855', crypt: '#281102' },
  violet: { outer: '#2b1650', mid: '#5f369c', inner: '#9b74d6', collarette: '#c6abef', crypt: '#140929' },
  red:    { outer: '#460b14', mid: '#9c1b2c', inner: '#db4656', collarette: '#f28577', crypt: '#220409' }
};

const ANIMAL_PALETTES = {
  cat:   { outer: '#2a4710', mid: '#84b828', inner: '#c8e84e', collarette: '#e2f77e', crypt: '#172906' },
  wolf:  { outer: '#4c2607', mid: '#c46c14', inner: '#f2a82b', collarette: '#ffd466', crypt: '#261002' },
  owl:   { outer: '#571c05', mid: '#d65812', inner: '#f99324', collarette: '#ffc352', crypt: '#2c0c02' },
  goat:  { outer: '#4c3807', mid: '#ba8f1a', inner: '#edd247', collarette: '#fce87e', crypt: '#241902' },
  snake: { outer: '#443b08', mid: '#bfa81b', inner: '#ede24c', collarette: '#fcf58b', crypt: '#241e03' }
};

// Lid outlines in normalized space where eye half-width is 1.0 and height scale is ~0.58.
export const EYE_SHAPE_OUTLINES = {
  almond: {
    inner: [-1.0, 0.04],
    outer: [1.0, -0.04],
    upperCp1: [-0.45, -0.62],
    upperCp2: [0.45, -0.60],
    lowerCp1: [-0.45, 0.50],
    lowerCp2: [0.48, 0.48],
    creaseHeight: 0.72
  },
  round: {
    inner: [-0.94, 0.04],
    outer: [0.94, 0.02],
    upperCp1: [-0.48, -0.82],
    upperCp2: [0.48, -0.82],
    lowerCp1: [-0.48, 0.72],
    lowerCp2: [0.48, 0.72],
    creaseHeight: 0.90
  },
  hooded: {
    inner: [-1.0, 0.06],
    outer: [1.0, 0.02],
    upperCp1: [-0.42, -0.44],
    upperCp2: [0.44, -0.40],
    lowerCp1: [-0.44, 0.46],
    lowerCp2: [0.44, 0.44],
    creaseHeight: 0.36
  },
  upturned: {
    inner: [-1.0, 0.12],
    outer: [1.0, -0.18],
    upperCp1: [-0.42, -0.58],
    upperCp2: [0.48, -0.72],
    lowerCp1: [-0.42, 0.52],
    lowerCp2: [0.54, 0.32],
    creaseHeight: 0.74
  },
  downturned: {
    inner: [-1.0, -0.06],
    outer: [1.0, 0.16],
    upperCp1: [-0.44, -0.66],
    upperCp2: [0.44, -0.46],
    lowerCp1: [-0.44, 0.46],
    lowerCp2: [0.48, 0.56],
    creaseHeight: 0.68
  },
  monolid: {
    inner: [-1.0, 0.06],
    outer: [1.0, -0.02],
    upperCp1: [-0.46, -0.40],
    upperCp2: [0.46, -0.40],
    lowerCp1: [-0.46, 0.44],
    lowerCp2: [0.46, 0.42],
    creaseHeight: 0.0
  }
};

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function seededRand(seed) {
  let s = seed | 0;
  return () => {
    s = (s * 1664525 + 1013904223) | 0;
    return (s >>> 0) / 4294967296;
  };
}

function buildIrisCanvas(palette, isAnimal, seed = 42) {
  const size = 340;
  const half = size / 2;
  const r = half * 0.94;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = seededRand(seed);

  ctx.save();
  ctx.translate(half, half);

  // Base radial iris gradient
  const grad = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r);
  grad.addColorStop(0, palette.inner);
  grad.addColorStop(0.42, palette.mid);
  grad.addColorStop(0.84, palette.outer);
  grad.addColorStop(1, '#08060c');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  // Dark Fuchs' crypts
  const cryptCount = isAnimal ? 20 : 28;
  for (let i = 0; i < cryptCount; i++) {
    const a = (i / cryptCount) * Math.PI * 2 + (rand() - 0.5) * 0.24;
    const dist = r * (0.33 + rand() * 0.37);
    const rx = r * (0.042 + rand() * 0.052);
    const ry = r * (0.088 + rand() * 0.092);
    ctx.save();
    ctx.rotate(a);
    ctx.fillStyle = palette.crypt;
    ctx.globalAlpha = 0.28 + rand() * 0.30;
    ctx.beginPath();
    ctx.ellipse(dist, 0, ry, rx, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Radial stroma fibers
  const fiberCount = 260;
  for (let i = 0; i < fiberCount; i++) {
    const a = (i / fiberCount) * Math.PI * 2 + (rand() - 0.5) * 0.035;
    const r0 = r * (0.15 + rand() * 0.14);
    const r1 = r * (0.76 + rand() * 0.18);
    const bend = (rand() - 0.5) * 0.15;
    ctx.strokeStyle = rand() > 0.42 ? palette.collarette : palette.inner;
    ctx.globalAlpha = 0.08 + rand() * 0.24;
    ctx.lineWidth = 0.75 + rand() * 1.65;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    ctx.quadraticCurveTo(
      Math.cos(a + bend) * ((r0 + r1) * 0.5),
      Math.sin(a + bend) * ((r0 + r1) * 0.5),
      Math.cos(a + bend * 0.4) * r1,
      Math.sin(a + bend * 0.4) * r1
    );
    ctx.stroke();
  }

  // Subtle concentric contraction furrows in outer iris
  ctx.strokeStyle = palette.crypt;
  for (let f = 0; f < 3; f++) {
    ctx.globalAlpha = 0.11;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, 0, r * (0.58 + f * 0.09), rand() * 2, rand() * 2 + Math.PI * 1.4);
    ctx.stroke();
  }

  // Lighter collarette ring
  ctx.globalAlpha = 0.45;
  ctx.strokeStyle = palette.collarette;
  ctx.lineWidth = r * 0.062;
  ctx.beginPath();
  for (let i = 0; i <= 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const rr = r * (0.37 + Math.sin(a * 9 + 1) * 0.025 + Math.cos(a * 15) * 0.015);
    const x = Math.cos(a) * rr;
    const y = Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();

  // Dark limbal ring
  const limb = ctx.createRadialGradient(0, 0, r * 0.77, 0, 0, r);
  limb.addColorStop(0, 'rgba(0,0,0,0)');
  limb.addColorStop(0.62, 'rgba(8,6,14,0.48)');
  limb.addColorStop(1, 'rgba(5,4,10,0.95)');
  ctx.globalAlpha = 1;
  ctx.fillStyle = limb;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
  return canvas;
}

function buildScleraVeins(seed = 107) {
  const rand = seededRand(seed);
  const veins = [];
  for (let side = -1; side <= 1; side += 2) {
    for (let i = 0; i < 11; i++) {
      const yBase = (rand() - 0.5) * 0.68;
      const startX = side * 0.96;
      const len = 0.24 + rand() * 0.48;
      const endX = startX - side * len;
      const cp1x = startX - side * len * 0.34;
      const cp1y = yBase + (rand() - 0.5) * 0.28;
      const cp2x = startX - side * len * 0.70;
      const cp2y = yBase + (rand() - 0.5) * 0.34;
      const endY = yBase + (rand() - 0.5) * 0.26;
      const branch = {
        sx: (cp1x + cp2x) * 0.5,
        sy: (cp1y + cp2y) * 0.5,
        ex: endX - side * 0.08,
        ey: endY + (rand() - 0.5) * 0.22
      };
      veins.push({
        startX, yBase, cp1x, cp1y, cp2x, cp2y, endX, endY, branch,
        threshold: i / 11,
        width: 0.7 + rand() * 0.95
      });
    }
  }
  return veins;
}

export function createEyes(canvas, opts = {}) {
  const single = Boolean(opts.single);
  const noVignette = Boolean(opts.noVignette);
  const staticMode = Boolean(opts.staticMode);
  const ctx = canvas.getContext('2d');

  const forceCharacter = Boolean(opts.character);
  let characterPass = false;

  let config = {
    species: 'human',
    color: 'amber',
    shape: 'almond',
    view: 'character'
  };

  let targetGx = 0;
  let targetGy = 0;
  let curGx = 0;
  let curGy = 0;
  let strainVal = 0;
  let pupilPulse = 0;
  let saccadeX = 0;
  let saccadeY = 0;
  let nextSaccadeAt = 0;
  let nextIdleBlinkAt = performance.now() + 2600;

  const anim = {
    leftClose: 0,
    rightClose: 0,
    leftVel: 0,
    rightVel: 0,
    brilleWave: -1
  };

  let irisCache = buildIrisCanvas(COLOR_PALETTES[config.color], false, 42);
  const veins = buildScleraVeins(107);

  let rafId = null;
  let destroyed = false;
  let lastTime = performance.now();
  let width = 1;
  let height = 1;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round((rect.width || canvas.width || 300) * dpr));
    const h = Math.max(1, Math.round((rect.height || canvas.height || 300) * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    width = canvas.width;
    height = canvas.height;
  }

  let ro = null;
  if (typeof ResizeObserver !== 'undefined' && !staticMode) {
    ro = new ResizeObserver(resize);
    ro.observe(canvas);
  }
  resize();

  function setConfig(next) {
    config = {
      species: SPECIES_LIST.includes(next?.species) ? next.species : config.species,
      color: HUMAN_COLORS.includes(next?.color) ? next.color : config.color,
      shape: HUMAN_SHAPES.includes(next?.shape) ? next.shape : config.shape,
      view: VIEW_LIST.includes(next?.view) ? next.view : config.view
    };
    const isAnimal = config.species !== 'human';
    const palette = isAnimal ? ANIMAL_PALETTES[config.species] : COLOR_PALETTES[config.color];
    const seed =
      config.species.charCodeAt(0) * 131 +
      config.color.charCodeAt(0) * 17 +
      config.shape.charCodeAt(0) * 7;
    irisCache = buildIrisCanvas(palette, isAnimal, seed);
    if (staticMode) renderNow();
  }

  function triggerClose(side) {
    if (config.species === 'snake') {
      anim.brilleWave = 0;
      return;
    }
    if (side === 'left' || side === 'both') anim.leftVel = 1;
    if (side === 'right' || side === 'both') anim.rightVel = 1;
  }

  function getOutline() {
    if (config.species === 'human') {
      return EYE_SHAPE_OUTLINES[config.shape] || EYE_SHAPE_OUTLINES.almond;
    }
    if (config.species === 'owl' || characterPass) {
      return EYE_SHAPE_OUTLINES.round;
    }
    if (config.species === 'goat') {
      return {
        inner: [-1.0, 0.02],
        outer: [1.0, 0.02],
        upperCp1: [-0.48, -0.58],
        upperCp2: [0.48, -0.58],
        lowerCp1: [-0.48, 0.56],
        lowerCp2: [0.48, 0.56],
        creaseHeight: 0.65
      };
    }
    return {
      inner: [-1.0, 0.08],
      outer: [1.0, -0.10],
      upperCp1: [-0.44, -0.68],
      upperCp2: [0.44, -0.68],
      lowerCp1: [-0.44, 0.64],
      lowerCp2: [0.44, 0.64],
      creaseHeight: 0.6
    };
  }

  function drawSurroundTexture(cx, cy, rx, ry, isLeft) {
    const species = config.species;
    const outerR = Math.max(rx, ry) * 1.85;

    // Base skin / fur / feather / scale ambient surround blended with smoothstep falloff
    const bgGrad = ctx.createRadialGradient(cx, cy, rx * 0.45, cx, cy, outerR);
    if (species === 'human') {
      bgGrad.addColorStop(0, 'rgba(66, 48, 72, 0.92)');
      bgGrad.addColorStop(0.50, 'rgba(43, 32, 59, 0.58)');
      bgGrad.addColorStop(0.88, 'rgba(23, 18, 43, 0.08)');
      bgGrad.addColorStop(1, 'rgba(23, 18, 43, 0)');
    } else if (species === 'cat') {
      bgGrad.addColorStop(0, 'rgba(72, 56, 40, 0.94)');
      bgGrad.addColorStop(0.55, 'rgba(46, 36, 31, 0.58)');
      bgGrad.addColorStop(0.90, 'rgba(23, 18, 43, 0.06)');
      bgGrad.addColorStop(1, 'rgba(23, 18, 43, 0)');
    } else if (species === 'wolf') {
      bgGrad.addColorStop(0, 'rgba(74, 73, 82, 0.94)');
      bgGrad.addColorStop(0.55, 'rgba(43, 41, 54, 0.58)');
      bgGrad.addColorStop(0.90, 'rgba(23, 18, 43, 0.06)');
      bgGrad.addColorStop(1, 'rgba(23, 18, 43, 0)');
    } else if (species === 'owl') {
      bgGrad.addColorStop(0, 'rgba(92, 68, 48, 0.94)');
      bgGrad.addColorStop(0.55, 'rgba(53, 38, 32, 0.58)');
      bgGrad.addColorStop(0.90, 'rgba(23, 18, 43, 0.06)');
      bgGrad.addColorStop(1, 'rgba(23, 18, 43, 0)');
    } else if (species === 'goat') {
      bgGrad.addColorStop(0, 'rgba(94, 80, 62, 0.94)');
      bgGrad.addColorStop(0.55, 'rgba(52, 44, 40, 0.58)');
      bgGrad.addColorStop(0.90, 'rgba(23, 18, 43, 0.06)');
      bgGrad.addColorStop(1, 'rgba(23, 18, 43, 0)');
    } else {
      bgGrad.addColorStop(0, 'rgba(41, 66, 36, 0.94)');
      bgGrad.addColorStop(0.55, 'rgba(26, 40, 29, 0.58)');
      bgGrad.addColorStop(0.90, 'rgba(23, 18, 43, 0.06)');
      bgGrad.addColorStop(1, 'rgba(23, 18, 43, 0)');
    }
    ctx.fillStyle = bgGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
    ctx.fill();

    if (species === 'human') return;

    const rand = seededRand(isLeft ? 501 : 709);

    if (species === 'cat' || species === 'wolf' || species === 'goat') {
      const count = species === 'goat' ? 160 : 230;
      const lenScale = species === 'goat' ? 0.14 : 0.25;
      for (let i = 0; i < count; i++) {
        const a = rand() * Math.PI * 2;
        const distNorm = 0.82 + rand() * 0.98;
        const px = cx + Math.cos(a) * rx * distNorm;
        const py = cy + Math.sin(a) * ry * 1.35 * distNorm;
        const blend = smoothstep(0.72, 1.04, distNorm) * (1 - smoothstep(1.32, 1.82, distNorm));
        if (blend <= 0.01) continue;

        const strokeLen = rx * lenScale * (0.68 + rand() * 0.62);
        ctx.strokeStyle =
          species === 'wolf'
            ? (rand() > 0.4 ? '#979bab' : '#3a3b45')
            : species === 'goat'
              ? (rand() > 0.45 ? '#b8a88b' : '#574a38')
              : (rand() > 0.45 ? '#bd8f5d' : '#4a3220');
        ctx.globalAlpha = blend * (0.24 + rand() * 0.26);
        ctx.lineWidth = Math.max(1, rx * 0.018);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + Math.cos(a) * strokeLen, py + Math.sin(a) * strokeLen);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else if (species === 'owl') {
      for (let ring = 0; ring < 4; ring++) {
        const rDist = 1.02 + ring * 0.22;
        const count = 24 + ring * 6;
        for (let i = 0; i < count; i++) {
          const a = (i / count) * Math.PI * 2 + ring * 0.15;
          const blend = smoothstep(0.88, 1.15, rDist) * (1 - smoothstep(1.42, 1.82, rDist));
          const px = cx + Math.cos(a) * rx * rDist;
          const py = cy + Math.sin(a) * ry * 1.25 * rDist;
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(a + Math.PI * 0.5);
          ctx.globalAlpha = blend * 0.38;
          ctx.fillStyle = (i + ring) % 2 === 0 ? '#a17c57' : '#4d3726';
          ctx.beginPath();
          ctx.ellipse(0, 0, rx * 0.11, rx * 0.22, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      ctx.globalAlpha = 1;
    } else if (species === 'snake') {
      const stepX = rx * 0.22;
      const stepY = rx * 0.17;
      for (let row = -6; row <= 6; row++) {
        for (let col = -7; col <= 7; col++) {
          const offset = (row % 2) * stepX * 0.5;
          const sx = cx + col * stepX + offset;
          const sy = cy + row * stepY;
          const dx = (sx - cx) / rx;
          const dy = (sy - cy) / (ry * 1.4);
          const d = Math.hypot(dx, dy);
          const blend = smoothstep(0.82, 1.08, d) * (1 - smoothstep(1.32, 1.82, d));
          if (blend <= 0.01) continue;

          ctx.save();
          ctx.translate(sx, sy);
          ctx.globalAlpha = blend * 0.62;
          const sGrad = ctx.createLinearGradient(0, -stepY * 0.5, 0, stepY * 0.6);
          sGrad.addColorStop(0, '#557840');
          sGrad.addColorStop(1, '#1d2d18');
          ctx.fillStyle = sGrad;
          ctx.beginPath();
          ctx.moveTo(0, -stepY * 0.65);
          ctx.lineTo(stepX * 0.52, 0);
          ctx.lineTo(0, stepY * 0.65);
          ctx.lineTo(-stepX * 0.52, 0);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = 'rgba(182, 219, 134, 0.28)';
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.restore();
        }
      }
      ctx.globalAlpha = 1;
    }
  }

  function drawSingleEye(cx, cy, rx, isLeft, closeAmt, now) {
    const isAnimal = config.species !== 'human';
    const outline = getOutline();
    // Chibi characters get rounder, bigger-looking eyes
    const ry = rx * (characterPass ? 0.78 : 0.58);
    const dir = isLeft ? 1 : -1;
    const pt = ([x, y]) => [cx + x * dir * rx, cy + y * ry];

    const innerPt = pt(outline.inner);
    const outerPt = pt(outline.outer);
    const up1 = pt(outline.upperCp1);
    const up2 = pt(outline.upperCp2);
    const lo1 = pt(outline.lowerCp1);
    const lo2 = pt(outline.lowerCp2);

    const closedYMid = lerp((up1[1] + lo1[1]) * 0.5, lo1[1], 0.55);
    const curUp1 = [up1[0], lerp(up1[1], closedYMid, closeAmt)];
    const curUp2 = [up2[0], lerp(up2[1], closedYMid, closeAmt)];
    const curLo1 = [lo1[0], lerp(lo1[1], closedYMid, closeAmt * 0.22)];
    const curLo2 = [lo2[0], lerp(lo2[1], closedYMid, closeAmt * 0.22)];

    if (!characterPass) drawSurroundTexture(cx, cy, rx, ry, isLeft);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(innerPt[0], innerPt[1]);
    ctx.bezierCurveTo(curUp1[0], curUp1[1], curUp2[0], curUp2[1], outerPt[0], outerPt[1]);
    ctx.bezierCurveTo(curLo2[0], curLo2[1], curLo1[0], curLo1[1], innerPt[0], innerPt[1]);
    ctx.closePath();
    ctx.clip();

    if (!isAnimal) {
      // Human sclera with corner shading and rising redness under strain
      const redShift = Math.round(strainVal * 34);
      const scleraBase = `rgb(245, ${238 - redShift}, ${230 - Math.round(redShift * 1.25)})`;
      const scleraEdge = `rgb(206, ${184 - redShift}, ${178 - Math.round(redShift * 1.25)})`;
      const sGrad = ctx.createRadialGradient(cx, cy, rx * 0.18, cx, cy, rx * 1.06);
      sGrad.addColorStop(0, scleraBase);
      sGrad.addColorStop(0.70, scleraBase);
      sGrad.addColorStop(1, scleraEdge);
      ctx.fillStyle = sGrad;
      ctx.fillRect(cx - rx * 1.2, cy - ry * 1.4, rx * 2.4, ry * 2.8);

      // Scleral veins
      const baseVeinAlpha = 0.08 + strainVal * 0.58;
      for (const v of veins) {
        if (v.threshold > 0.25 + strainVal * 0.85) continue;
        const vis = smoothstep(v.threshold - 0.15, v.threshold + 0.15, 0.25 + strainVal * 0.85);
        ctx.strokeStyle = `rgba(196, 36, 48, ${baseVeinAlpha * vis})`;
        ctx.lineWidth = Math.max(0.8, v.width * (rx / 120));
        ctx.beginPath();
        ctx.moveTo(cx + v.startX * rx, cy + v.yBase * ry);
        ctx.bezierCurveTo(
          cx + v.cp1x * rx, cy + v.cp1y * ry,
          cx + v.cp2x * rx, cy + v.cp2y * ry,
          cx + v.endX * rx, cy + v.endY * ry
        );
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx + v.branch.sx * rx, cy + v.branch.sy * ry);
        ctx.lineTo(cx + v.branch.ex * rx, cy + v.branch.ey * ry);
        ctx.stroke();
      }

      // Caruncle at inner corner
      const carX = innerPt[0] + dir * rx * 0.05;
      const carY = innerPt[1];
      const carGrad = ctx.createRadialGradient(carX, carY, 0, carX, carY, rx * 0.14);
      carGrad.addColorStop(0, '#e3898c');
      carGrad.addColorStop(0.62, '#ba575d');
      carGrad.addColorStop(1, 'rgba(186, 87, 93, 0)');
      ctx.fillStyle = carGrad;
      ctx.beginPath();
      ctx.arc(carX, carY, rx * 0.14, 0, Math.PI * 2);
      ctx.fill();
    }

    // Gaze offset + micro-saccades + strain micro-twitches
    const twitchX = strainVal > 0.25 ? Math.sin(now * 0.067) * strainVal * 0.015 : 0;
    const twitchY = strainVal > 0.25 ? Math.cos(now * 0.083) * strainVal * 0.011 : 0;
    const gx = clamp(curGx + saccadeX + twitchX, -1, 1);
    const gy = clamp(curGy + saccadeY + twitchY, -1, 1);

    const maxOffsetX = isAnimal ? rx * 0.12 : rx * 0.34;
    const maxOffsetY = isAnimal ? ry * 0.12 : ry * 0.24;
    const irisCx = cx + gx * maxOffsetX;
    const irisCy = cy + gy * maxOffsetY;

    // Animal eyes fill edge-to-edge with zero visible white sclera
    const irisRadius = isAnimal ? rx * 1.18 : rx * 0.48;

    ctx.drawImage(
      irisCache,
      irisCx - irisRadius,
      irisCy - irisRadius,
      irisRadius * 2,
      irisRadius * 2
    );

    const pulse = 1 + Math.sin(pupilPulse) * 0.035 - strainVal * 0.06;
    drawPupil(irisCx, irisCy, irisRadius, pulse);

    // Primary wet catchlight
    const specX = irisCx - irisRadius * 0.28;
    const specY = irisCy - irisRadius * 0.28;
    const specR = irisRadius * (0.145 + strainVal * 0.045);
    const specGrad = ctx.createRadialGradient(specX, specY, specR * 0.1, specX, specY, specR);
    specGrad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
    specGrad.addColorStop(0.55, 'rgba(255, 255, 255, 0.72)');
    specGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = specGrad;
    ctx.beginPath();
    ctx.ellipse(specX, specY, specR * 1.15, specR * 0.85, -0.35, 0, Math.PI * 2);
    ctx.fill();

    // Secondary rim catchlight
    ctx.fillStyle = `rgba(255, 255, 255, ${0.30 + strainVal * 0.24})`;
    ctx.beginPath();
    ctx.arc(irisCx + irisRadius * 0.32, irisCy + irisRadius * 0.26, irisRadius * 0.065, 0, Math.PI * 2);
    ctx.fill();

    // Wet tear-film shine along lower lid as strain rises
    if (strainVal > 0.04) {
      ctx.strokeStyle = `rgba(255, 255, 255, ${strainVal * 0.38})`;
      ctx.lineWidth = Math.max(1.2, rx * 0.025);
      ctx.beginPath();
      ctx.moveTo(innerPt[0], innerPt[1]);
      ctx.bezierCurveTo(
        curLo1[0], curLo1[1] - ry * 0.04,
        curLo2[0], curLo2[1] - ry * 0.04,
        outerPt[0], outerPt[1]
      );
      ctx.stroke();
    }

    // Snake brille sheen sweep (replaces blinking lids)
    if (config.species === 'snake' && anim.brilleWave >= 0) {
      const waveX = lerp(cx - rx * 1.3, cx + rx * 1.3, anim.brilleWave);
      const bGrad = ctx.createLinearGradient(waveX - rx * 0.35, cy, waveX + rx * 0.35, cy);
      bGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      bGrad.addColorStop(0.5, 'rgba(225, 245, 255, 0.48)');
      bGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = bGrad;
      ctx.fillRect(cx - rx * 1.2, cy - ry * 1.2, rx * 2.4, ry * 2.4);
    }

    // Upper lid cast shadow across eyeball
    const lidShadow = ctx.createLinearGradient(cx, cy - ry * 0.9, cx, cy + ry * 0.35);
    lidShadow.addColorStop(0, 'rgba(10, 6, 18, 0.58)');
    lidShadow.addColorStop(0.35, 'rgba(10, 6, 18, 0.14)');
    lidShadow.addColorStop(1, 'rgba(10, 6, 18, 0)');
    ctx.fillStyle = lidShadow;
    ctx.fillRect(cx - rx * 1.2, cy - ry * 1.2, rx * 2.4, ry * 2.4);

    ctx.restore();

    drawLidsAndLashes(
      cx, cy, rx, ry, dir, outline,
      innerPt, outerPt, curUp1, curUp2, curLo1, curLo2,
      closeAmt
    );
  }

  function drawPupil(ix, iy, ir, pulse) {
    const species = config.species;
    ctx.save();
    ctx.translate(ix, iy);

    if (species === 'cat' || species === 'snake') {
      const h = ir * (species === 'snake' ? 0.80 : 0.72);
      const w = ir * (species === 'snake' ? 0.085 : 0.16) * pulse;
      ctx.shadowColor = 'rgba(0,0,0,0.85)';
      ctx.shadowBlur = ir * 0.05;
      ctx.fillStyle = '#050408';
      ctx.beginPath();
      ctx.moveTo(0, -h);
      ctx.quadraticCurveTo(w * 1.45, 0, 0, h);
      ctx.quadraticCurveTo(-w * 1.45, 0, 0, -h);
      ctx.closePath();
      ctx.fill();
    } else if (species === 'goat') {
      const pw = ir * 0.56;
      const ph = ir * 0.21 * pulse;
      const r = ph * 0.85;
      ctx.shadowColor = 'rgba(0,0,0,0.8)';
      ctx.shadowBlur = ir * 0.06;
      ctx.fillStyle = '#07060b';
      ctx.beginPath();
      ctx.roundRect(-pw * 0.5, -ph * 0.5, pw, ph, r);
      ctx.fill();
    } else {
      const pr =
        species === 'owl'
          ? ir * 0.54 * pulse
          : species === 'wolf'
            ? ir * 0.34 * pulse
            : ir * 0.31 * pulse;
      const pGrad = ctx.createRadialGradient(0, 0, pr * 0.72, 0, 0, pr * 1.08);
      pGrad.addColorStop(0, '#040307');
      pGrad.addColorStop(0.82, '#07050c');
      pGrad.addColorStop(1, 'rgba(7, 5, 12, 0)');
      ctx.fillStyle = pGrad;
      ctx.beginPath();
      ctx.arc(0, 0, pr * 1.08, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function cubicPt(p0, p1, p2, p3, t) {
    const u = 1 - t;
    const tt = t * t;
    const uu = u * u;
    const uuu = uu * u;
    const ttt = tt * t;
    return [
      uuu * p0[0] + 3 * uu * t * p1[0] + 3 * u * tt * p2[0] + ttt * p3[0],
      uuu * p0[1] + 3 * uu * t * p1[1] + 3 * u * tt * p2[1] + ttt * p3[1]
    ];
  }

  function drawLidsAndLashes(
    cx, cy, rx, ry, dir, outline,
    innerPt, outerPt, up1, up2, lo1, lo2,
    closeAmt
  ) {
    const species = config.species;

    ctx.strokeStyle = species === 'snake' ? '#172315' : '#181024';
    ctx.lineWidth = Math.max(1.5, rx * 0.036);
    ctx.lineCap = 'round';

    // Upper rim
    ctx.beginPath();
    ctx.moveTo(innerPt[0], innerPt[1]);
    ctx.bezierCurveTo(up1[0], up1[1], up2[0], up2[1], outerPt[0], outerPt[1]);
    ctx.stroke();

    // Lower rim
    ctx.strokeStyle = species === 'human' ? 'rgba(186, 118, 126, 0.58)' : 'rgba(60, 48, 42, 0.65)';
    ctx.lineWidth = Math.max(1.2, rx * 0.025);
    ctx.beginPath();
    ctx.moveTo(innerPt[0], innerPt[1]);
    ctx.bezierCurveTo(lo1[0], lo1[1], lo2[0], lo2[1], outerPt[0], outerPt[1]);
    ctx.stroke();

    // Crease shadow above upper lid (positioned naturally above the lash line)
    if (outline.creaseHeight > 0.05 && species !== 'snake') {
      const ch = outline.creaseHeight * ry;
      ctx.save();
      ctx.strokeStyle = 'rgba(10, 6, 20, 0.42)';
      ctx.lineWidth = Math.max(1.4, rx * 0.024);
      ctx.shadowColor = 'rgba(8, 4, 16, 0.55)';
      ctx.shadowBlur = rx * 0.055;
      ctx.beginPath();
      ctx.moveTo(innerPt[0] + dir * rx * 0.14, innerPt[1] - ch * 0.46);
      ctx.bezierCurveTo(
        up1[0], up1[1] - ch * 0.76,
        up2[0], up2[1] - ch * 0.80,
        outerPt[0] - dir * rx * 0.05, outerPt[1] - ch * 0.42
      );
      ctx.stroke();
      ctx.restore();
    }

    // Tapered curved eyelashes (human & goat; snake has no blinking lids/lashes)
    if (species === 'human' || species === 'goat') {
      const upperCount = species === 'goat' ? 30 : 54;
      const lowerCount = species === 'goat' ? 14 : 26;
      const rand = seededRand(dir > 0 ? 313 : 617);

      ctx.fillStyle = '#0d0817';
      for (let i = 1; i < upperCount; i++) {
        const t = clamp((i + (rand() - 0.5) * 0.55) / upperCount, 0.04, 0.97);
        const base = cubicPt(innerPt, up1, up2, outerPt, t);
        const taper = Math.pow(Math.sin(t * Math.PI), 0.7);
        const len = rx * (0.065 + 0.135 * taper) * (0.8 + rand() * 0.4) * (1 - closeAmt * 0.4);
        const sweep = dir * ((t - 0.25) * 0.88 + (rand() - 0.5) * 0.28);
        const curl = (1 - closeAmt * 1.45);
        const tipX = base[0] + Math.sin(sweep) * len * 1.18;
        const tipY = base[1] - Math.cos(sweep) * len * curl;
        const ctrlX = base[0] + Math.sin(sweep * 0.35) * len * 0.42;
        const ctrlY = base[1] - len * 0.34 * (1 - closeAmt);
        const rootHalfW = Math.max(0.75, rx * (0.012 * (0.55 + taper * 0.65)));

        ctx.beginPath();
        ctx.moveTo(base[0] - rootHalfW, base[1]);
        ctx.quadraticCurveTo(ctrlX - rootHalfW * 0.25, ctrlY, tipX, tipY);
        ctx.quadraticCurveTo(ctrlX + rootHalfW * 0.25, ctrlY, base[0] + rootHalfW, base[1]);
        ctx.closePath();
        ctx.fill();
      }

      ctx.fillStyle = 'rgba(18, 12, 28, 0.78)';
      for (let i = 2; i < lowerCount - 1; i++) {
        const t = clamp((i + (rand() - 0.5) * 0.45) / lowerCount, 0.08, 0.94);
        const base = cubicPt(innerPt, lo1, lo2, outerPt, t);
        const taper = Math.sin(t * Math.PI);
        const len = rx * (0.032 + 0.052 * taper) * (0.8 + rand() * 0.4);
        const sweep = dir * ((t - 0.30) * 0.65 + (rand() - 0.5) * 0.22);
        const tipX = base[0] + Math.sin(sweep) * len;
        const tipY = base[1] + Math.cos(sweep) * len;
        const ctrlX = base[0] + Math.sin(sweep * 0.4) * len * 0.45;
        const ctrlY = base[1] + len * 0.42;
        const rootHalfW = Math.max(0.55, rx * 0.0085);

        ctx.beginPath();
        ctx.moveTo(base[0] - rootHalfW, base[1]);
        ctx.quadraticCurveTo(ctrlX - rootHalfW * 0.2, ctrlY, tipX, tipY);
        ctx.quadraticCurveTo(ctrlX + rootHalfW * 0.2, ctrlY, base[0] + rootHalfW, base[1]);
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  // ---------- Chibi character mode: big face, tiny body ----------
  function ell(x, y, erx, ery, rot, fill) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(0.1, erx), Math.max(0.1, ery), rot, 0, Math.PI * 2);
    ctx.fill();
  }

  function tri(a, b, c, fill) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.lineTo(c[0], c[1]);
    ctx.closePath();
    ctx.fill();
  }

  function roundedTri(a, b, c, fill, r) {
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineWidth = r;
    ctx.strokeStyle = fill;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.lineTo(c[0], c[1]);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  const HEAD_DIMS = {
    human: [1.0, 0.95], cat: [1.08, 0.92], wolf: [1.03, 0.95],
    owl: [1.1, 1.0], goat: [0.96, 1.0], snake: [1.12, 0.8]
  };
  const EYE_SCALE = { human: 0.34, cat: 0.36, wolf: 0.34, owl: 0.38, goat: 0.33, snake: 0.32 };

  function drawCharacter(now) {
    const sp = config.species;
    const st = CHARACTER_STYLES[sp] || CHARACTER_STYLES.human;
    const H = Math.min(width / 2.7, height / 3.75) * 0.95;
    const t = staticMode ? 0 : now * 0.001;
    const bob = staticMode ? 0 : Math.sin(t * 2.2) * H * 0.02;
    const shake = !staticMode && strainVal > 0.4 ? Math.sin(now * 0.09) * strainVal * H * 0.014 : 0;

    const baseX = width * 0.5;
    const headCy = height * 0.5 - H * 0.26 + bob;
    const hx = baseX + curGx * H * 0.06 + shake;
    const hy = headCy + curGy * H * 0.04;
    const X = (v) => hx + v * H;
    const Y = (v) => hy + v * H;
    const [hrx, hry] = HEAD_DIMS[sp];

    // Ground shadow
    const groundY = headCy + H * 2.02 - bob;
    ell(baseX, groundY, H * 0.62, H * 0.09, 0, 'rgba(5, 3, 12, 0.35)');

    drawCharacterBody(sp, st, H, baseX, headCy, t);

    // ----- Behind-head features -----
    if (sp === 'human') {
      ell(X(-0.98), Y(0.08), H * 0.14, H * 0.2, 0, st.skinShade);
      ell(X(0.98), Y(0.08), H * 0.14, H * 0.2, 0, st.skinShade);
      ell(X(-0.98), Y(0.08), H * 0.08, H * 0.13, 0, '#e3a787');
      ell(X(0.98), Y(0.08), H * 0.08, H * 0.13, 0, '#e3a787');
    } else if (sp === 'cat') {
      for (const s of [-1, 1]) {
        roundedTri([X(s * 0.3), Y(-0.75)], [X(s * 0.95), Y(-0.35)], [X(s * 0.86), Y(-1.22)], st.skin, H * 0.08);
        tri([X(s * 0.45), Y(-0.7)], [X(s * 0.84), Y(-0.45)], [X(s * 0.8), Y(-1.02)], st.inner);
      }
    } else if (sp === 'wolf') {
      for (const s of [-1, 1]) {
        roundedTri([X(s * 0.22), Y(-0.8)], [X(s * 0.92), Y(-0.42)], [X(s * 0.78), Y(-1.45)], st.skinShade, H * 0.06);
        tri([X(s * 0.36), Y(-0.75)], [X(s * 0.8), Y(-0.52)], [X(s * 0.72), Y(-1.2)], st.inner);
      }
    } else if (sp === 'owl') {
      for (const s of [-1, 1]) {
        roundedTri([X(s * 0.3), Y(-0.86)], [X(s * 0.98), Y(-0.5)], [X(s * 0.9), Y(-1.28)], st.skinShade, H * 0.05);
      }
    } else if (sp === 'goat') {
      for (const s of [-1, 1]) {
        // Floppy ears
        ell(X(s * 1.04), Y(-0.12), H * 0.36, H * 0.13, s * 0.35, st.skinShade);
        ell(X(s * 1.06), Y(-0.11), H * 0.24, H * 0.07, s * 0.35, st.inner);
        // Curved horns
        ctx.save();
        ctx.lineCap = 'round';
        ctx.strokeStyle = st.horn;
        ctx.lineWidth = H * 0.17;
        ctx.beginPath();
        ctx.moveTo(X(s * 0.32), Y(-0.78));
        ctx.quadraticCurveTo(X(s * 0.4), Y(-1.42), X(s * 0.86), Y(-1.3));
        ctx.stroke();
        ctx.strokeStyle = st.hornShade;
        ctx.lineWidth = Math.max(1, H * 0.02);
        for (let k = 1; k <= 4; k++) {
          const u = k / 5;
          const px = lerp(lerp(0.32, 0.4, u), lerp(0.4, 0.86, u), u);
          const py = lerp(lerp(-0.78, -1.42, u), lerp(-1.42, -1.3, u), u);
          ctx.beginPath();
          ctx.moveTo(X(s * (px - 0.07)), Y(py - 0.02));
          ctx.lineTo(X(s * (px + 0.06)), Y(py + 0.04));
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    // ----- Head -----
    const headGrad = ctx.createRadialGradient(X(-0.3), Y(-0.35), H * 0.1, hx, hy, H * 1.15);
    headGrad.addColorStop(0, sp === 'goat' ? '#fbf3e4' : st.skin);
    headGrad.addColorStop(0.7, st.skin);
    headGrad.addColorStop(1, st.skinShade);
    ell(hx, hy, H * hrx, H * hry, 0, headGrad);

    const eyeRx = H * EYE_SCALE[sp];
    const sep = eyeRx * (sp === 'owl' ? 2.28 : 2.42);
    const eyeCy = Y(sp === 'snake' ? -0.06 : 0.04);

    // ----- Face base features (under eyes) -----
    if (sp === 'cat') {
      ctx.save();
      ctx.strokeStyle = st.stripe;
      ctx.lineCap = 'round';
      ctx.lineWidth = H * 0.06;
      for (const dx of [-0.16, 0, 0.16]) {
        ctx.beginPath();
        ctx.moveTo(X(dx), Y(-0.9));
        ctx.lineTo(X(dx * 0.7), Y(-0.62));
        ctx.stroke();
      }
      ctx.restore();
    } else if (sp === 'wolf') {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(hx, hy, H * hrx, H * hry, 0, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = st.muzzle;
      ctx.beginPath();
      ctx.moveTo(X(-0.12), Y(-0.75));
      ctx.quadraticCurveTo(X(0), Y(-0.95), X(0.12), Y(-0.75));
      ctx.quadraticCurveTo(X(0.2), Y(0.1), X(0.75), Y(0.55));
      ctx.quadraticCurveTo(X(0), Y(1.2), X(-0.75), Y(0.55));
      ctx.quadraticCurveTo(X(-0.2), Y(0.1), X(-0.12), Y(-0.75));
      ctx.fill();
      ctx.restore();
    } else if (sp === 'owl') {
      ell(X(-sep / H / 2), eyeCy, eyeRx * 1.42, eyeRx * 1.32, 0, st.disc);
      ell(X(sep / H / 2), eyeCy, eyeRx * 1.42, eyeRx * 1.32, 0, st.disc);
      ell(X(0), Y(0.55), H * 0.42, H * 0.3, 0, st.disc);
    } else if (sp === 'snake') {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(hx, hy, H * hrx, H * hry, 0, 0, Math.PI * 2);
      ctx.clip();
      for (let i = 0; i < 9; i++) {
        const a = i * 2.4;
        ell(X(Math.cos(a) * 0.65), Y(-0.45 + Math.sin(a * 1.3) * 0.18), H * 0.07, H * 0.05, a, st.spot);
      }
      ctx.restore();
    }

    // Blush
    const blushA = 0.28 + strainVal * 0.35;
    ell(X(-0.62), eyeCy + H * 0.42, H * 0.16, H * 0.09, 0, `rgba(255, 112, 130, ${blushA})`);
    ell(X(0.62), eyeCy + H * 0.42, H * 0.16, H * 0.09, 0, `rgba(255, 112, 130, ${blushA})`);

    // ----- Eyes -----
    characterPass = true;
    drawSingleEye(hx - sep * 0.5, eyeCy, eyeRx, true, anim.leftClose, now);
    drawSingleEye(hx + sep * 0.5, eyeCy, eyeRx, false, anim.rightClose, now);
    characterPass = false;

    // ----- Front features -----
    const line = '#2a1a24';
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = line;
    ctx.lineWidth = Math.max(1.2, H * 0.035);
    const grimace = smoothstep(0.35, 0.9, strainVal);

    if (sp === 'human') {
      // Hair cap with bangs
      ctx.fillStyle = st.hair;
      ctx.beginPath();
      ctx.ellipse(hx, Y(-0.05), H * 1.05, H * 0.98, 0, Math.PI, Math.PI * 2);
      ctx.lineTo(X(1.04), Y(-0.02));
      ctx.quadraticCurveTo(X(0.9), Y(-0.38), X(0.62), Y(-0.42));
      ctx.quadraticCurveTo(X(0.48), Y(-0.3), X(0.26), Y(-0.44));
      ctx.quadraticCurveTo(X(0.08), Y(-0.32), X(-0.12), Y(-0.46));
      ctx.quadraticCurveTo(X(-0.36), Y(-0.3), X(-0.56), Y(-0.44));
      ctx.quadraticCurveTo(X(-0.9), Y(-0.38), X(-1.04), Y(-0.02));
      ctx.closePath();
      ctx.fill();
      // Hair shine
      ctx.strokeStyle = 'rgba(255, 220, 190, 0.22)';
      ctx.lineWidth = H * 0.05;
      ctx.beginPath();
      ctx.arc(hx, Y(-0.05), H * 0.78, Math.PI * 1.22, Math.PI * 1.45);
      ctx.stroke();
      // Cowlick
      ctx.strokeStyle = st.hair;
      ctx.lineWidth = H * 0.05;
      ctx.beginPath();
      ctx.moveTo(X(0.05), Y(-1.0));
      ctx.quadraticCurveTo(X(0.2), Y(-1.28), X(0.32), Y(-1.12));
      ctx.stroke();
      // Nose
      ctx.strokeStyle = st.skinShade;
      ctx.lineWidth = Math.max(1.2, H * 0.03);
      ctx.beginPath();
      ctx.moveTo(X(-0.03), Y(0.36));
      ctx.quadraticCurveTo(X(0.05), Y(0.42), X(-0.04), Y(0.45));
      ctx.stroke();
      drawMouth(X(0), Y(0.62), H * 0.16, grimace, line);
    } else if (sp === 'cat') {
      ell(X(-0.13), Y(0.5), H * 0.17, H * 0.13, 0, st.muzzle);
      ell(X(0.13), Y(0.5), H * 0.17, H * 0.13, 0, st.muzzle);
      roundedTri([X(-0.08), Y(0.36)], [X(0.08), Y(0.36)], [X(0), Y(0.45)], '#e4707f', H * 0.03);
      ctx.beginPath();
      ctx.moveTo(X(0), Y(0.46));
      ctx.lineTo(X(0), Y(0.52));
      ctx.moveTo(X(-0.14), Y(0.52 + grimace * 0.04));
      ctx.quadraticCurveTo(X(-0.07), Y(0.6 - grimace * 0.08), X(0), Y(0.52));
      ctx.quadraticCurveTo(X(0.07), Y(0.6 - grimace * 0.08), X(0.14), Y(0.52 + grimace * 0.04));
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255, 250, 240, 0.85)';
      ctx.lineWidth = Math.max(1, H * 0.014);
      for (const s of [-1, 1]) {
        for (let k = -1; k <= 1; k++) {
          ctx.beginPath();
          ctx.moveTo(X(s * 0.28), Y(0.5 + k * 0.05));
          ctx.lineTo(X(s * 0.82), Y(0.46 + k * 0.12));
          ctx.stroke();
        }
      }
    } else if (sp === 'wolf') {
      ell(X(0), Y(0.4), H * 0.13, H * 0.09, 0, '#1b1820');
      ell(X(-0.04), Y(0.37), H * 0.04, H * 0.02, 0, 'rgba(255,255,255,0.45)');
      ctx.beginPath();
      ctx.moveTo(X(0), Y(0.49));
      ctx.lineTo(X(0), Y(0.58));
      ctx.moveTo(X(-0.18), Y(0.6 + grimace * 0.03));
      ctx.quadraticCurveTo(X(-0.09), Y(0.66 - grimace * 0.08), X(0), Y(0.58));
      ctx.quadraticCurveTo(X(0.09), Y(0.66 - grimace * 0.08), X(0.18), Y(0.6 + grimace * 0.03));
      ctx.stroke();
      // Little fangs
      tri([X(-0.1), Y(0.62)], [X(-0.05), Y(0.62)], [X(-0.075), Y(0.7)], '#fbfbff');
      tri([X(0.05), Y(0.62)], [X(0.1), Y(0.62)], [X(0.075), Y(0.7)], '#fbfbff');
    } else if (sp === 'owl') {
      roundedTri([X(-0.12), Y(0.3)], [X(0.12), Y(0.3)], [X(0), Y(0.58 - grimace * 0.05)], st.beak, H * 0.04);
      ell(X(-0.03), Y(0.35), H * 0.04, H * 0.025, 0, 'rgba(255,255,255,0.5)');
      // Brow feathers
      ctx.strokeStyle = st.skinShade;
      ctx.lineWidth = H * 0.05;
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(X(s * 0.08), Y(-0.32 - grimace * 0.04));
        ctx.quadraticCurveTo(X(s * 0.3), Y(-0.5), X(s * 0.62), Y(-0.48 + grimace * 0.04));
        ctx.stroke();
      }
    } else if (sp === 'goat') {
      ell(X(0), Y(0.6), H * 0.32, H * 0.26, 0, '#f6d9cd');
      ell(X(-0.1), Y(0.54), H * 0.05, H * 0.035, -0.4, '#8e5a55');
      ell(X(0.1), Y(0.54), H * 0.05, H * 0.035, 0.4, '#8e5a55');
      drawMouth(X(0), Y(0.72), H * 0.12, grimace, line);
      // Beard tuft
      ctx.fillStyle = st.skinShade;
      ctx.beginPath();
      ctx.moveTo(X(-0.14), Y(0.9));
      ctx.quadraticCurveTo(X(0), Y(1.0), X(0.14), Y(0.9));
      ctx.quadraticCurveTo(X(0.06), Y(1.12), X(0), Y(1.26));
      ctx.quadraticCurveTo(X(-0.06), Y(1.12), X(-0.14), Y(0.9));
      ctx.fill();
      // Forelock tuft
      ctx.fillStyle = '#fbf3e4';
      ctx.beginPath();
      ctx.moveTo(X(-0.22), Y(-0.88));
      ctx.quadraticCurveTo(X(-0.12), Y(-1.12), X(0.02), Y(-0.94));
      ctx.quadraticCurveTo(X(0.14), Y(-1.12), X(0.24), Y(-0.86));
      ctx.quadraticCurveTo(X(0), Y(-0.7), X(-0.22), Y(-0.88));
      ctx.fill();
    } else if (sp === 'snake') {
      ell(X(-0.1), Y(0.3), H * 0.03, H * 0.02, 0, '#1e3a17');
      ell(X(0.1), Y(0.3), H * 0.03, H * 0.02, 0, '#1e3a17');
      ctx.strokeStyle = '#1e3a17';
      ctx.beginPath();
      ctx.moveTo(X(-0.55), Y(0.4));
      ctx.quadraticCurveTo(X(0), Y(0.62 - grimace * 0.18), X(0.55), Y(0.4));
      ctx.stroke();
      // Tongue flick
      const cyc = staticMode ? 0.09 : (now % 2600) / 2600;
      if (cyc < 0.18) {
        const len = Math.sin((cyc / 0.18) * Math.PI) * H * 0.38;
        const mx = X(0);
        const my = Y(0.52 - grimace * 0.09);
        ctx.strokeStyle = st.tongue;
        ctx.lineWidth = Math.max(1.2, H * 0.03);
        ctx.beginPath();
        ctx.moveTo(mx, my);
        ctx.lineTo(mx, my + len);
        ctx.lineTo(mx - len * 0.22, my + len * 1.25);
        ctx.moveTo(mx, my + len);
        ctx.lineTo(mx + len * 0.22, my + len * 1.25);
        ctx.stroke();
      }
    }
    ctx.restore();

    // Sweat drop under strain
    if (strainVal > 0.22) {
      const a = smoothstep(0.22, 0.45, strainVal);
      const slide = staticMode ? 0 : ((now * 0.00018) % 1) * H * 0.3;
      const dx = X(hrx * 0.82);
      const dy = Y(-0.55) + slide;
      const r = H * 0.075;
      ctx.save();
      ctx.globalAlpha = a * 0.9;
      ctx.fillStyle = '#9fd8ff';
      ctx.beginPath();
      ctx.moveTo(dx, dy - r * 2.1);
      ctx.quadraticCurveTo(dx + r * 1.2, dy - r * 0.2, dx, dy + r);
      ctx.quadraticCurveTo(dx - r * 1.2, dy - r * 0.2, dx, dy - r * 2.1);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      ctx.beginPath();
      ctx.arc(dx - r * 0.3, dy - r * 0.2, r * 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawMouth(mx, my, w, grimace, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    ctx.lineWidth = Math.max(1.2, w * 0.2);
    ctx.beginPath();
    if (grimace < 0.05) {
      ctx.moveTo(mx - w, my);
      ctx.quadraticCurveTo(mx, my + w * 0.75, mx + w, my);
    } else {
      // Wobbly strained mouth
      const amp = w * 0.18 * grimace;
      ctx.moveTo(mx - w, my + w * 0.2 * (1 - grimace));
      for (let i = 1; i <= 8; i++) {
        const u = i / 8;
        const x = mx - w + u * 2 * w;
        const smile = Math.sin(u * Math.PI) * w * 0.55 * (1 - grimace);
        ctx.lineTo(x, my + smile + (i % 2 ? amp : -amp));
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawCharacterBody(sp, st, H, bx, headCy, tSec) {
    const bodyCy = headCy + H * 1.42;
    const breathe = staticMode ? 1 : 1 + Math.sin(tSec * 2.2) * 0.02;
    const brx = H * 0.46;
    const bry = H * 0.5 * breathe;
    const armLift = smoothstep(0.3, 0.9, strainVal);
    const wave = staticMode ? 0 : Math.sin(tSec * 1.6) * 0.12;

    ctx.save();
    ctx.lineCap = 'round';

    if (sp === 'snake') {
      // Coiled body instead of legs
      const coils = [
        [0, 0.42, 0.72, 0.2],
        [0.04, 0.2, 0.6, 0.18],
        [-0.02, 0.0, 0.46, 0.16]
      ];
      // Tail tip
      ctx.strokeStyle = st.bodyShade;
      ctx.lineWidth = H * 0.12;
      ctx.beginPath();
      ctx.moveTo(bx + H * 0.6, bodyCy + H * 0.48);
      ctx.quadraticCurveTo(bx + H * 1.0, bodyCy + H * 0.5, bx + H * (0.95 + wave * 0.3), bodyCy + H * 0.2);
      ctx.stroke();
      for (const [ox, oy, crx, cry] of coils) {
        const cx = bx + ox * H;
        const cy = bodyCy + oy * H;
        const g = ctx.createLinearGradient(cx, cy - cry * H, cx, cy + cry * H);
        g.addColorStop(0, st.body);
        g.addColorStop(1, st.bodyShade);
        ell(cx, cy, crx * H, cry * H, 0, g);
        ctx.strokeStyle = 'rgba(20, 40, 15, 0.35)';
        ctx.lineWidth = Math.max(1, H * 0.02);
        ctx.beginPath();
        ctx.ellipse(cx, cy, crx * H, cry * H, 0, 0, Math.PI);
        ctx.stroke();
        for (let k = -2; k <= 2; k++) {
          ell(cx + k * crx * H * 0.36, cy - cry * H * 0.35, H * 0.05, H * 0.03, 0, st.spot);
        }
      }
      // Neck to head
      ctx.fillStyle = st.body;
      ctx.beginPath();
      ctx.moveTo(bx - H * 0.26, bodyCy - H * 0.05);
      ctx.quadraticCurveTo(bx - H * 0.3, headCy + H * 0.6, bx - H * 0.2, headCy + H * 0.4);
      ctx.lineTo(bx + H * 0.22, headCy + H * 0.4);
      ctx.quadraticCurveTo(bx + H * 0.3, headCy + H * 0.6, bx + H * 0.24, bodyCy - H * 0.05);
      ctx.closePath();
      ctx.fill();
      ell(bx, headCy + H * 0.95, H * 0.13, H * 0.3, 0, st.belly);
      ctx.restore();
      return;
    }

    // Tail (behind body)
    if (sp === 'cat') {
      ctx.strokeStyle = st.skinShade;
      ctx.lineWidth = H * 0.12;
      ctx.beginPath();
      ctx.moveTo(bx + H * 0.3, bodyCy + H * 0.3);
      ctx.bezierCurveTo(bx + H * 0.95, bodyCy + H * 0.4, bx + H * 0.9, bodyCy - H * 0.3, bx + H * (0.7 + wave), bodyCy - H * 0.5);
      ctx.stroke();
    } else if (sp === 'wolf') {
      ctx.save();
      ctx.translate(bx + H * 0.42, bodyCy + H * 0.15);
      ctx.rotate(-0.7 + wave);
      ell(H * 0.32, 0, H * 0.4, H * 0.15, 0, st.bodyShade);
      ell(H * 0.6, 0, H * 0.12, H * 0.1, 0, st.muzzle);
      ctx.restore();
    } else if (sp === 'goat') {
      ell(bx + H * 0.44, bodyCy - H * 0.05, H * 0.1, H * 0.06, -0.8 + wave, st.bodyShade);
    }

    // Legs / feet
    const legY = bodyCy + bry * 0.88;
    if (sp === 'owl') {
      for (const s of [-1, 1]) {
        for (let k = -1; k <= 1; k++) {
          ell(bx + s * H * 0.17 + k * H * 0.06, legY + H * 0.06, H * 0.035, H * 0.08, k * 0.4, st.feet);
        }
      }
    } else {
      const legColor = sp === 'human' ? '#2f2a4a' : st.limb;
      for (const s of [-1, 1]) {
        ctx.fillStyle = legColor;
        ctx.beginPath();
        ctx.roundRect(bx + s * H * 0.2 - H * 0.1, legY - H * 0.12, H * 0.2, H * 0.24, H * 0.06);
        ctx.fill();
        ell(bx + s * H * 0.21, legY + H * 0.11, H * 0.14, H * 0.075, 0, st.feet);
      }
    }

    // Torso
    const g = ctx.createLinearGradient(bx - brx, bodyCy, bx + brx, bodyCy);
    g.addColorStop(0, st.body);
    g.addColorStop(1, st.bodyShade);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(bx - brx * 0.62, bodyCy - bry);
    ctx.quadraticCurveTo(bx - brx * 1.15, bodyCy + bry * 0.2, bx - brx * 0.9, bodyCy + bry * 0.9);
    ctx.quadraticCurveTo(bx, bodyCy + bry * 1.12, bx + brx * 0.9, bodyCy + bry * 0.9);
    ctx.quadraticCurveTo(bx + brx * 1.15, bodyCy + bry * 0.2, bx + brx * 0.62, bodyCy - bry);
    ctx.closePath();
    ctx.fill();

    // Belly / shirt details
    if (sp === 'human') {
      ctx.fillStyle = '#f6e27a';
      ctx.beginPath();
      ctx.arc(bx, bodyCy + bry * 0.1, H * 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#4b3fa8';
      ctx.font = `700 ${Math.round(H * 0.12)}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('!', bx, bodyCy + bry * 0.12);
    } else if (sp === 'owl') {
      ell(bx, bodyCy + bry * 0.18, brx * 0.62, bry * 0.72, 0, st.belly);
      ctx.strokeStyle = st.skinShade;
      ctx.lineWidth = Math.max(1, H * 0.022);
      for (let r = 0; r < 3; r++) {
        for (let c = -1; c <= 1; c++) {
          const px = bx + c * brx * 0.3 + (r % 2) * brx * 0.15;
          const py = bodyCy - bry * 0.1 + r * bry * 0.32;
          ctx.beginPath();
          ctx.moveTo(px - H * 0.05, py);
          ctx.lineTo(px, py + H * 0.04);
          ctx.lineTo(px + H * 0.05, py);
          ctx.stroke();
        }
      }
    } else {
      ell(bx, bodyCy + bry * 0.25, brx * 0.5, bry * 0.6, 0, sp === 'goat' ? '#fbf3e4' : st.muzzle);
    }

    // Arms / wings / paws (lift into clenched fists as strain rises)
    for (const s of [-1, 1]) {
      const ax = bx + s * brx * 0.92;
      const ay = bodyCy - bry * 0.25;
      const rot = -s * (0.4 + armLift * 1.5) + (s > 0 ? -wave * 0.4 : 0);
      ctx.save();
      ctx.translate(ax, ay);
      ctx.rotate(rot);
      if (sp === 'owl') {
        ell(0, H * 0.24, H * 0.13, H * 0.3, 0, st.limb);
        ctx.strokeStyle = 'rgba(40, 24, 14, 0.5)';
        ctx.lineWidth = Math.max(1, H * 0.02);
        for (let k = 0; k < 3; k++) {
          ctx.beginPath();
          ctx.moveTo(-H * 0.08, H * (0.2 + k * 0.1));
          ctx.lineTo(H * 0.08, H * (0.26 + k * 0.1));
          ctx.stroke();
        }
      } else {
        ctx.fillStyle = sp === 'human' ? st.body : st.limb;
        ctx.beginPath();
        ctx.roundRect(-H * 0.075, 0, H * 0.15, H * 0.3, H * 0.075);
        ctx.fill();
        ell(0, H * 0.32, H * 0.1, H * 0.09, 0, sp === 'human' ? st.limb : (sp === 'goat' ? st.feet : st.muzzle));
      }
      ctx.restore();
    }
    ctx.restore();
  }

  function stepAnimations(dt, now) {
    const smooth = 1 - Math.exp(-dt * 12);
    curGx = lerp(curGx, targetGx, smooth);
    curGy = lerp(curGy, targetGy, smooth);
    pupilPulse += dt * 1.8;

    if (now >= nextSaccadeAt) {
      saccadeX = (Math.random() - 0.5) * 0.045;
      saccadeY = (Math.random() - 0.5) * 0.032;
      nextSaccadeAt = now + 450 + Math.random() * 1400;
    }

    if (!staticMode && strainVal < 0.05 && now >= nextIdleBlinkAt) {
      triggerClose('both');
      nextIdleBlinkAt = now + 3800 + Math.random() * 4500;
    }

    const blinkSpeed = dt * 8.5;
    if (anim.leftVel > 0) {
      anim.leftClose += blinkSpeed;
      if (anim.leftClose >= 1) {
        anim.leftClose = 1;
        anim.leftVel = -1;
      }
    } else if (anim.leftVel < 0) {
      anim.leftClose -= blinkSpeed;
      if (anim.leftClose <= 0) {
        anim.leftClose = 0;
        anim.leftVel = 0;
      }
    }

    if (anim.rightVel > 0) {
      anim.rightClose += blinkSpeed;
      if (anim.rightClose >= 1) {
        anim.rightClose = 1;
        anim.rightVel = -1;
      }
    } else if (anim.rightVel < 0) {
      anim.rightClose -= blinkSpeed;
      if (anim.rightClose <= 0) {
        anim.rightClose = 0;
        anim.rightVel = 0;
      }
    }

    if (anim.brilleWave >= 0) {
      anim.brilleWave += dt * 2.6;
      if (anim.brilleWave > 1) anim.brilleWave = -1;
    }
  }

  function renderNow(now = performance.now()) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    if (!staticMode) stepAnimations(dt, now);

    ctx.clearRect(0, 0, width, height);

    if (forceCharacter || (!single && config.view === 'character')) {
      drawCharacter(now);
    } else if (single) {
      const rx = Math.min(width, height) * 0.39;
      drawSingleEye(width * 0.5, height * 0.5, rx, true, anim.leftClose, now);
    } else {
      const rx = Math.min(width * 0.215, height * 0.30);
      const separation = rx * 2.42;
      const cy = height * 0.49;
      drawSingleEye(width * 0.5 - separation * 0.5, cy, rx, true, anim.leftClose, now);
      drawSingleEye(width * 0.5 + separation * 0.5, cy, rx, false, anim.rightClose, now);
    }

    if (!noVignette) {
      const vGrad = ctx.createRadialGradient(
        width * 0.5, height * 0.5, Math.min(width, height) * 0.28,
        width * 0.5, height * 0.5, Math.max(width, height) * 0.72
      );
      vGrad.addColorStop(0, 'rgba(12, 8, 24, 0)');
      vGrad.addColorStop(1, 'rgba(10, 7, 20, 0.72)');
      ctx.fillStyle = vGrad;
      ctx.fillRect(0, 0, width, height);
    }
  }

  function loop(now) {
    if (destroyed) return;
    renderNow(now);
    rafId = requestAnimationFrame(loop);
  }

  if (!staticMode) {
    rafId = requestAnimationFrame(loop);
  } else {
    renderNow();
  }

  return {
    setConfig,
    look(gx, gy) {
      targetGx = clamp(gx, -1, 1);
      targetGy = clamp(gy, -1, 1);
    },
    strain(val) {
      strainVal = clamp(val, 0, 1);
    },
    blink() {
      triggerClose('both');
    },
    wink(side = 'left') {
      triggerClose(side === 'right' ? 'right' : 'left');
    },
    renderNow,
    destroy() {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
    }
  };
}
