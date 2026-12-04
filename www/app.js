import { FaceLandmarker, FilesetResolver } from './vendor/mediapipe/vision_bundle.mjs';
import {
  createEyes,
  HUMAN_COLORS,
  HUMAN_SHAPES,
  SPECIES_LIST,
  VIEW_LIST
} from './eyes.js';
import { createDistractions } from './distractions.js';

const STORAGE_LOOK = 'dontblink.look';
const STORAGE_DISTRACT = 'dontblink.distract';
const STORAGE_SOUND = 'dontblink.sound';
const STORAGE_SCORES_PREFIX = 'dontblink.scores.';
const LEVELS = ['easy', 'normal', 'hard'];

const LEVEL_LABELS = {
  easy: 'Easy',
  normal: 'Normal',
  hard: 'Hard'
};

// DOM references
const appEl = document.getElementById('app');
const eyesCanvas = document.getElementById('eyes-canvas');
const camFrame = document.getElementById('cam-frame');
const camVideo = document.getElementById('cam-video');
const timerEl = document.getElementById('timer');
const statusLine = document.getElementById('status-line');
const hintLine = document.getElementById('hint-line');
const bestBtn = document.getElementById('best-btn');
const soundBtn = document.getElementById('sound-btn');
const startBtn = document.getElementById('start-btn');
const levelPicker = document.getElementById('level-picker');
const distractToggle = document.getElementById('distract-toggle');
const eyesBtn = document.getElementById('eyes-btn');

const countdownOverlay = document.getElementById('countdown-overlay');
const countdownNum = document.getElementById('countdown-num');
const resultOverlay = document.getElementById('result-overlay');
const resultReason = document.getElementById('result-reason');
const resultTime = document.getElementById('result-time');
const resultRank = document.getElementById('result-rank');
const againBtn = document.getElementById('again-btn');
const cameraError = document.getElementById('camera-error');
const cameraErrorMsg = document.getElementById('camera-error-msg');
const retryCamBtn = document.getElementById('retry-cam-btn');

const eyesSheet = document.getElementById('eyes-sheet');
const eyesCloseBtn = document.getElementById('eyes-close-btn');
const viewSwatches = document.getElementById('view-swatches');
const speciesSwatches = document.getElementById('species-swatches');
const colorSwatches = document.getElementById('color-swatches');
const shapeSwatches = document.getElementById('shape-swatches');
const humanOptions = document.getElementById('human-options');

const scoresSheet = document.getElementById('scores-sheet');
const scoresSheetTitle = document.getElementById('scores-sheet-title');
const scoresCloseBtn = document.getElementById('scores-close-btn');
const scoresList = document.getElementById('scores-list');
const installAppBtn = document.getElementById('install-app-btn');

// App state: idle -> loading -> waiting -> countdown -> staring -> result
let state = 'idle';
let currentLevel = 'normal';
let distractionsOn = loadBool(STORAGE_DISTRACT, true);
let soundOn = loadBool(STORAGE_SOUND, true);
let lookConfig = loadLookConfig();
let newestScoreStamp = null;

// Optional PWA install prompt handling
let deferredInstallPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  installAppBtn?.classList.remove('hidden');
});
window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  installAppBtn?.classList.add('hidden');
});
installAppBtn?.addEventListener('click', async () => {
  if (!deferredInstallPrompt) return;
  await deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installAppBtn.classList.add('hidden');
});

// Web Audio
let audioCtx = null;
function getAudio() {
  if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    audioCtx = new Ctor();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, dur = 0.09, type = 'sine', vol = 0.08) {
  if (!soundOn) return;
  const ctx = getAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(vol, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + dur + 0.02);
}

function vibrate(pattern) {
  if (typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Ignore if blocked
    }
  }
}

// Rival eyes & distractions
const eyes = createEyes(eyesCanvas);
eyes.setConfig(lookConfig);

const distractions = createDistractions({
  layer: document.getElementById('distraction-layer'),
  shakeEl: appEl,
  getAudio,
  soundOn: () => soundOn,
  eyes
});

// Storage helpers
function loadBool(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return raw === '1' || raw === 'true';
  } catch {
    return fallback;
  }
}

function loadLookConfig() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_LOOK) || '{}');
    return {
      species: SPECIES_LIST.includes(parsed.species) ? parsed.species : 'human',
      color: HUMAN_COLORS.includes(parsed.color) ? parsed.color : 'amber',
      shape: HUMAN_SHAPES.includes(parsed.shape) ? parsed.shape : 'almond',
      view: VIEW_LIST.includes(parsed.view) ? parsed.view : 'character'
    };
  } catch {
    return { species: 'human', color: 'amber', shape: 'almond', view: 'character' };
  }
}

function saveLookConfig() {
  try {
    localStorage.setItem(STORAGE_LOOK, JSON.stringify(lookConfig));
  } catch {
    // Ignore storage quota errors
  }
}

function loadScores(level) {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_SCORES_PREFIX + level) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveScore(level, seconds) {
  const entry = { t: Number(seconds.toFixed(2)), d: new Date().toISOString() };
  const list = loadScores(level);
  list.push(entry);
  list.sort((a, b) => b.t - a.t);
  const trimmed = list.slice(0, 10);
  try {
    localStorage.setItem(STORAGE_SCORES_PREFIX + level, JSON.stringify(trimmed));
  } catch {
    // Ignore storage quota errors
  }

  const rankIndex = trimmed.findIndex((item) => item.d === entry.d && item.t === entry.t);
  newestScoreStamp = entry.d;
  return { rank: rankIndex >= 0 ? rankIndex + 1 : null, best: trimmed[0]?.t ?? entry.t };
}

// Tracking & Calibration state
let faceLandmarker = null;
let lastVideoTime = -1;
let lastDetectMs = 0;

let baselineEar = 0.28;
let baselineBlinkLeft = 0.06;
let baselineBlinkRight = 0.06;
let calibrationFrames = 0;
let lockedOn = false;

// Blink & Look-away filters
let consecutiveWeakBlinks = 0;
let lookAwayStartMs = 0;
const LOOK_AWAY_MS = 280; // 2 x 140ms grace period

// Round timing
let roundStartMs = 0;
let countdownTimerId = null;

function dist2D(a, b, aspect) {
  const dx = (a.x - b.x) * aspect;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

function computeEAR(lm, aspect) {
  const leftV1 = dist2D(lm[159], lm[145], aspect);
  const leftV2 = dist2D(lm[158], lm[153], aspect);
  const leftV3 = dist2D(lm[160], lm[144], aspect);
  const leftH = Math.max(0.0001, dist2D(lm[33], lm[133], aspect));
  const earL = (leftV1 + leftV2 + leftV3) / (3 * leftH);

  const rightV1 = dist2D(lm[386], lm[374], aspect);
  const rightV2 = dist2D(lm[385], lm[380], aspect);
  const rightV3 = dist2D(lm[387], lm[373], aspect);
  const rightH = Math.max(0.0001, dist2D(lm[362], lm[263], aspect));
  const earR = (rightV1 + rightV2 + rightV3) / (3 * rightH);

  return (earL + earR) / 2;
}

function getBlendshapeMap(result) {
  const map = Object.create(null);
  const categories = result?.faceBlendshapes?.[0]?.categories;
  if (!categories) return map;
  for (const c of categories) {
    map[c.categoryName] = c.score;
  }
  return map;
}

function setState(next) {
  state = next;
  const lockedDuringRound = state === 'countdown' || state === 'staring';

  for (const btn of levelPicker.querySelectorAll('.seg-btn')) {
    btn.disabled = lockedDuringRound;
  }
  eyesBtn.disabled = lockedDuringRound;

  if (state === 'waiting') {
    countdownOverlay.classList.add('hidden');
    resultOverlay.classList.add('hidden');
    cameraError.classList.add('hidden');
    timerEl.textContent = '00.00s';
    startBtn.textContent = 'Start';
    eyes.strain(0);
    updateStartButton();
  } else if (state === 'countdown') {
    resultOverlay.classList.add('hidden');
    countdownOverlay.classList.remove('hidden');
    startBtn.textContent = 'Start';
    startBtn.disabled = true;
    hintLine.textContent = '';
  } else if (state === 'staring') {
    countdownOverlay.classList.add('hidden');
    startBtn.textContent = 'Staring…';
    startBtn.disabled = true;
    statusLine.textContent = "DON'T BLINK!";
    hintLine.textContent = '';
  } else if (state === 'result') {
    countdownOverlay.classList.add('hidden');
    resultOverlay.classList.remove('hidden');
    startBtn.textContent = 'Ready Again';
    startBtn.disabled = false;
  }
}

function updateBestHeader() {
  const scores = loadScores(currentLevel);
  const bestStr = scores.length ? `${scores[0].t.toFixed(2)}s` : '--.--s';
  bestBtn.textContent = `${LEVEL_LABELS[currentLevel]} best · ${bestStr}`;
}

function updateStartButton() {
  startBtn.disabled = !(state === 'waiting' && lockedOn);
}

function updateDistractUI() {
  distractToggle.classList.toggle('active', distractionsOn);
  distractToggle.setAttribute('aria-pressed', String(distractionsOn));
  distractToggle.querySelector('.toggle-pill').textContent = distractionsOn ? 'ON' : 'OFF';
}

function updateSoundUI() {
  soundBtn.setAttribute('aria-pressed', String(soundOn));
}

function cancelCountdown(hint) {
  if (countdownTimerId) {
    clearTimeout(countdownTimerId);
    countdownTimerId = null;
  }
  playTone(220, 0.14, 'triangle', 0.08);
  setState('waiting');
  hintLine.textContent = hint;
}

function beginCountdown() {
  if (state === 'result') {
    setState('waiting');
    return;
  }
  if (state !== 'waiting' || !lockedOn) return;
  getAudio();
  consecutiveWeakBlinks = 0;
  lookAwayStartMs = 0;
  setState('countdown');
  statusLine.textContent = 'Hold steady…';

  const steps = ['3', '2', '1', 'GO!'];
  let idx = 0;

  function step() {
    if (state !== 'countdown') return;
    const label = steps[idx];
    countdownNum.textContent = label;
    countdownNum.style.animation = 'none';
    void countdownNum.offsetWidth;
    countdownNum.style.animation = '';

    if (idx < 3) {
      playTone(540, 0.08, 'sine', 0.07);
      vibrate(15);
      idx += 1;
      countdownTimerId = setTimeout(step, 750);
    } else {
      playTone(880, 0.14, 'triangle', 0.09);
      vibrate(30);
      countdownTimerId = setTimeout(() => {
        if (state === 'countdown') startRound();
      }, 360);
    }
  }
  step();
}

function startRound() {
  roundStartMs = performance.now();
  consecutiveWeakBlinks = 0;
  lookAwayStartMs = 0;
  setState('staring');
  if (distractionsOn) {
    distractions.start(currentLevel);
  }
}

function endRound(reason) {
  if (state !== 'staring') return;
  const elapsed = Math.max(0, (performance.now() - roundStartMs) / 1000);
  distractions.stop();
  eyes.strain(0);
  eyes.look(0, 0);

  playTone(190, 0.18, 'sawtooth', 0.08);
  vibrate([40, 30, 80]);

  const { rank, best } = saveScore(currentLevel, elapsed);
  updateBestHeader();

  resultReason.textContent = reason;
  resultTime.textContent = `${elapsed.toFixed(2)}s`;

  if (rank === 1) {
    resultRank.textContent = 'New high score!';
  } else if (rank && rank <= 10) {
    resultRank.textContent = `That's #${rank} on your ${LEVEL_LABELS[currentLevel]} list`;
  } else {
    resultRank.textContent = `Current ${LEVEL_LABELS[currentLevel]} best: ${best.toFixed(2)}s`;
  }

  statusLine.textContent = reason;
  setState('result');
}

function analyzeFrame(result, now) {
  const hasFace = Boolean(result?.faceLandmarks?.length);
  if (!hasFace) {
    lockedOn = false;
    calibrationFrames = 0;
    camFrame.classList.remove('locked');
    camFrame.classList.add('alert');

    if (state === 'waiting') {
      statusLine.textContent = 'Center your face in the camera';
      updateStartButton();
    } else if (state === 'countdown' || state === 'staring') {
      if (!lookAwayStartMs) lookAwayStartMs = now;
      if (now - lookAwayStartMs >= LOOK_AWAY_MS) {
        if (state === 'countdown') {
          cancelCountdown('Face lost during countdown — look straight ahead');
        } else {
          endRound('You looked away');
        }
      }
    }
    return;
  }

  const lm = result.faceLandmarks[0];
  const bs = getBlendshapeMap(result);
  const aspect = (camVideo.videoWidth || 640) / (camVideo.videoHeight || 480);
  const ear = computeEAR(lm, aspect);

  const blinkL = bs.eyeBlinkLeft ?? 0;
  const blinkR = bs.eyeBlinkRight ?? 0;
  const blinkScore = Math.max(blinkL, blinkR);

  const lookMax = Math.max(
    bs.eyeLookInLeft ?? 0,
    bs.eyeLookOutLeft ?? 0,
    bs.eyeLookUpLeft ?? 0,
    bs.eyeLookDownLeft ?? 0,
    bs.eyeLookInRight ?? 0,
    bs.eyeLookOutRight ?? 0,
    bs.eyeLookUpRight ?? 0,
    bs.eyeLookDownRight ?? 0
  );

  const isLookingAway = lookMax > 0.62;

  const gx =
    ((bs.eyeLookOutRight ?? 0) + (bs.eyeLookInLeft ?? 0)) -
    ((bs.eyeLookInRight ?? 0) + (bs.eyeLookOutLeft ?? 0));
  const gy =
    ((bs.eyeLookDownLeft ?? 0) + (bs.eyeLookDownRight ?? 0)) -
    ((bs.eyeLookUpLeft ?? 0) + (bs.eyeLookUpRight ?? 0));

  if (state === 'waiting') {
    const eyesClearlyOpen = blinkScore < 0.35 && ear > 0.14 && (calibrationFrames < 5 || ear >= baselineEar * 0.78);
    if (!isLookingAway && eyesClearlyOpen) {
      const alpha = calibrationFrames < 15 ? 0.2 : 0.04;
      baselineEar = calibrationFrames === 0 ? ear : baselineEar * (1 - alpha) + ear * alpha;
      baselineBlinkLeft =
        calibrationFrames === 0 ? blinkL : baselineBlinkLeft * (1 - alpha) + blinkL * alpha;
      baselineBlinkRight =
        calibrationFrames === 0 ? blinkR : baselineBlinkRight * (1 - alpha) + blinkR * alpha;
      calibrationFrames += 1;
    } else {
      calibrationFrames = Math.max(0, calibrationFrames - 2);
    }

    lockedOn = calibrationFrames >= 14;
    camFrame.classList.toggle('locked', lockedOn);
    camFrame.classList.toggle('alert', isLookingAway);
    statusLine.textContent = lockedOn
      ? 'Locked on'
      : isLookingAway
        ? 'Look straight ahead'
        : 'Open eyes & hold steady…';
    eyes.look(gx * 0.6, gy * 0.6);
    updateStartButton();
    return;
  }

  if (state === 'countdown' || state === 'staring') {
    const blinkDelta = Math.max(blinkL - baselineBlinkLeft, blinkR - baselineBlinkRight);

    const weakBlink =
      blinkScore > 0.45 ||
      ear < baselineEar * 0.74 ||
      blinkDelta > 0.2;

    const strongBlink =
      ear < baselineEar * 0.58 ||
      blinkDelta > 0.4 ||
      blinkScore > 0.6;

    if (strongBlink) {
      consecutiveWeakBlinks = 2;
    } else if (weakBlink) {
      consecutiveWeakBlinks += 1;
    } else {
      consecutiveWeakBlinks = 0;
    }

    if (isLookingAway) {
      if (!lookAwayStartMs) lookAwayStartMs = now;
    } else {
      lookAwayStartMs = 0;
    }

    const lookedAwayTooLong = lookAwayStartMs > 0 && now - lookAwayStartMs >= LOOK_AWAY_MS;

    camFrame.classList.toggle('locked', !isLookingAway);
    camFrame.classList.toggle('alert', isLookingAway || weakBlink);

    if (state === 'countdown') {
      if (consecutiveWeakBlinks >= 2) {
        cancelCountdown('You blinked during countdown — try again');
      } else if (lookedAwayTooLong) {
        cancelCountdown('You looked away — keep eyes on the screen');
      }
      return;
    }

    const elapsed = (now - roundStartMs) / 1000;
    timerEl.textContent = `${elapsed.toFixed(2)}s`;
    eyes.look(gx * 0.85, gy * 0.85);
    eyes.strain(Math.min(1, elapsed / 60));
    if (distractionsOn) {
      distractions.tick(elapsed);
    }

    if (consecutiveWeakBlinks >= 2) {
      endRound('You blinked');
    } else if (lookedAwayTooLong) {
      endRound('You looked away');
    }
  }
}

function detectionLoop() {
  if (faceLandmarker && camVideo.readyState >= 2) {
    const now = performance.now();
    if (camVideo.currentTime !== lastVideoTime) {
      lastVideoTime = camVideo.currentTime;
      const ts = Math.max(lastDetectMs + 1, Math.floor(now));
      lastDetectMs = ts;
      const result = faceLandmarker.detectForVideo(camVideo, ts);
      analyzeFrame(result, now);
    }
  }
  requestAnimationFrame(detectionLoop);
}

async function initTrackerAndCamera() {
  setState('loading');
  cameraError.classList.add('hidden');
  statusLine.textContent = 'Loading eye tracker…';
  hintLine.textContent = '';

  if (!navigator.mediaDevices?.getUserMedia) {
    cameraError.classList.remove('hidden');
    cameraErrorMsg.textContent =
      'Camera API is unavailable. Serve over HTTPS or localhost on a device with a front camera.';
    statusLine.textContent = 'Camera unavailable';
    return;
  }

  try {
    if (!faceLandmarker) {
      const vision = await FilesetResolver.forVisionTasks('./vendor/mediapipe/wasm');
      try {
        faceLandmarker = await FaceLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: './models/face_landmarker.task',
            delegate: 'GPU'
          },
          runningMode: 'VIDEO',
          outputFaceBlendshapes: true,
          numFaces: 1
        });
      } catch {
        faceLandmarker = await FaceLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: './models/face_landmarker.task',
            delegate: 'CPU'
          },
          runningMode: 'VIDEO',
          outputFaceBlendshapes: true,
          numFaces: 1
        });
      }
    }

    statusLine.textContent = 'Starting front camera…';
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: { ideal: 'user' },
          width: { ideal: 640 },
          height: { ideal: 480 },
          frameRate: { ideal: 30 }
        }
      });
    } catch (camErr) {
      if (camErr?.name === 'OverconstrainedError' || camErr?.name === 'ConstraintNotSatisfiedError') {
        stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: true });
      } else {
        throw camErr;
      }
    }

    camVideo.srcObject = stream;
    await camVideo.play();
    setState('waiting');
    statusLine.textContent = 'Look at the camera…';
  } catch (err) {
    cameraError.classList.remove('hidden');
    if (err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError') {
      cameraErrorMsg.textContent =
        'Camera permission was denied. Enable front camera access in Settings and tap Enable Camera.';
    } else if (err?.name === 'NotFoundError' || err?.name === 'DevicesNotFoundError') {
      cameraErrorMsg.textContent = 'No front-facing camera was detected on this device.';
    } else {
      cameraErrorMsg.textContent = `Could not start camera (${err?.message || err?.name || String(err) || 'unknown error'}).`;
    }
    statusLine.textContent = 'Camera error';
  }
}

// Live Eye Swatch Picker
const swatchInstances = [];

function buildEyeSwatches() {
  for (const inst of swatchInstances) inst.destroy();
  swatchInstances.length = 0;

  const VIEW_LABELS = { character: 'Character', eyes: 'Close-up' };
  viewSwatches.innerHTML = '';
  for (const v of VIEW_LIST) {
    const card = makeSwatchCard(
      VIEW_LABELS[v] || v,
      { ...lookConfig, view: v },
      () => {
        if (lookConfig.view === v) return;
        lookConfig.view = v;
        saveLookConfig();
        eyes.setConfig(lookConfig);
        buildEyeSwatches();
      },
      { character: v === 'character', tall: true }
    );
    card.dataset.view = v;
    viewSwatches.appendChild(card);
  }

  const characterView = lookConfig.view === 'character';
  speciesSwatches.innerHTML = '';
  for (const sp of SPECIES_LIST) {
    const card = makeSwatchCard(
      sp,
      { species: sp, color: lookConfig.color, shape: lookConfig.shape },
      () => {
        lookConfig.species = sp;
        saveLookConfig();
        eyes.setConfig(lookConfig);
        syncEyePickerState();
      },
      { character: characterView, tall: characterView }
    );
    card.dataset.species = sp;
    speciesSwatches.appendChild(card);
  }

  colorSwatches.innerHTML = '';
  for (const col of HUMAN_COLORS) {
    const card = makeSwatchCard(col, { species: 'human', color: col, shape: lookConfig.shape }, () => {
      lookConfig.species = 'human';
      lookConfig.color = col;
      saveLookConfig();
      eyes.setConfig(lookConfig);
      syncEyePickerState();
    });
    card.dataset.color = col;
    colorSwatches.appendChild(card);
  }

  shapeSwatches.innerHTML = '';
  for (const sh of HUMAN_SHAPES) {
    const card = makeSwatchCard(sh, { species: 'human', color: lookConfig.color, shape: sh }, () => {
      lookConfig.species = 'human';
      lookConfig.shape = sh;
      saveLookConfig();
      eyes.setConfig(lookConfig);
      syncEyePickerState();
    });
    card.dataset.shape = sh;
    shapeSwatches.appendChild(card);
  }

  syncEyePickerState();
}

function makeSwatchCard(label, cfg, onClick, opts = {}) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'swatch-card';
  const c = document.createElement('canvas');
  c.className = opts.tall ? 'swatch-canvas tall' : 'swatch-canvas';
  c.width = 120;
  c.height = opts.tall ? 132 : 88;
  const span = document.createElement('span');
  span.textContent = label;
  btn.appendChild(c);
  btn.appendChild(span);
  btn.addEventListener('click', onClick);

  const preview = createEyes(c, {
    single: true,
    noVignette: true,
    staticMode: true,
    character: Boolean(opts.character)
  });
  preview.setConfig(cfg);
  preview.renderNow();
  swatchInstances.push(preview);

  return btn;
}

function syncEyePickerState() {
  for (const el of viewSwatches.children) {
    el.classList.toggle('active', el.dataset.view === lookConfig.view);
  }
  for (const el of speciesSwatches.children) {
    el.classList.toggle('active', el.dataset.species === lookConfig.species);
  }
  for (const el of colorSwatches.children) {
    el.classList.toggle('active', lookConfig.species === 'human' && el.dataset.color === lookConfig.color);
  }
  for (const el of shapeSwatches.children) {
    el.classList.toggle('active', lookConfig.species === 'human' && el.dataset.shape === lookConfig.shape);
  }
  humanOptions.style.opacity = lookConfig.species === 'human' ? '1' : '0.45';
}

function openScoresSheet() {
  scoresSheetTitle.textContent = `Top 10 · ${LEVEL_LABELS[currentLevel]}`;
  const list = loadScores(currentLevel);
  scoresList.innerHTML = '';

  if (!list.length) {
    const empty = document.createElement('li');
    empty.className = 'scores-empty';
    empty.textContent = `No ${LEVEL_LABELS[currentLevel]} runs yet. Tap Start to set a record!`;
    scoresList.appendChild(empty);
  } else {
    list.forEach((item, i) => {
      const li = document.createElement('li');
      li.className = 'score-row';
      if (newestScoreStamp && item.d === newestScoreStamp) {
        li.classList.add('newest');
      }
      const dateStr = new Date(item.d).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric'
      });

      const rankSpan = document.createElement('span');
      rankSpan.className = 'score-rank';
      rankSpan.textContent = `#${i + 1}`;

      const valSpan = document.createElement('span');
      valSpan.className = 'score-val';
      valSpan.textContent = `${item.t.toFixed(2)}s`;

      const dateSpan = document.createElement('span');
      dateSpan.className = 'score-date';
      dateSpan.textContent = dateStr;

      li.append(rankSpan, valSpan, dateSpan);
      scoresList.appendChild(li);
    });
  }
  scoresSheet.classList.remove('hidden');
}

// Event Listeners
levelPicker.addEventListener('click', (e) => {
  const btn = e.target.closest('.seg-btn');
  if (!btn || btn.disabled) return;
  const lvl = btn.dataset.level;
  if (!LEVELS.includes(lvl)) return;
  currentLevel = lvl;
  for (const b of levelPicker.querySelectorAll('.seg-btn')) {
    const active = b.dataset.level === lvl;
    b.classList.toggle('active', active);
    b.setAttribute('aria-checked', String(active));
  }
  updateBestHeader();
  playTone(620, 0.04, 'sine', 0.04);
});

distractToggle.addEventListener('click', () => {
  distractionsOn = !distractionsOn;
  try {
    localStorage.setItem(STORAGE_DISTRACT, distractionsOn ? '1' : '0');
  } catch {
    // Ignore storage errors
  }
  updateDistractUI();
  playTone(distractionsOn ? 680 : 420, 0.05, 'sine', 0.05);
});

soundBtn.addEventListener('click', () => {
  soundOn = !soundOn;
  try {
    localStorage.setItem(STORAGE_SOUND, soundOn ? '1' : '0');
  } catch {
    // Ignore storage errors
  }
  updateSoundUI();
  if (soundOn) playTone(740, 0.05, 'sine', 0.06);
});

startBtn.addEventListener('click', beginCountdown);
againBtn.addEventListener('click', () => {
  setState('waiting');
});
retryCamBtn.addEventListener('click', initTrackerAndCamera);

eyesBtn.addEventListener('click', () => {
  if (state === 'countdown' || state === 'staring') return;
  buildEyeSwatches();
  eyesSheet.classList.remove('hidden');
});
eyesCloseBtn.addEventListener('click', () => eyesSheet.classList.add('hidden'));
eyesSheet.addEventListener('click', (e) => {
  if (e.target === eyesSheet) eyesSheet.classList.add('hidden');
});

bestBtn.addEventListener('click', openScoresSheet);
scoresCloseBtn.addEventListener('click', () => scoresSheet.classList.add('hidden'));
scoresSheet.addEventListener('click', (e) => {
  if (e.target === scoresSheet) scoresSheet.classList.add('hidden');
});

// Boot
updateBestHeader();
updateDistractUI();
updateSoundUI();
requestAnimationFrame(detectionLoop);
initTrackerAndCamera();
