const EASY_POOL = ['taunt', 'fly', 'wink', 'whoosh', 'toast'];
const NORMAL_POOL = [...EASY_POOL, 'spider', 'shake', 'winBanner', 'rivalGlance', 'fakeCall'];
const HARD_POOL = [...NORMAL_POOL, 'whiteFlash', 'boo', 'flySwarm'];

const POOLS_BY_TIER = [EASY_POOL, NORMAL_POOL, HARD_POOL];
const LEVEL_INDEX = { easy: 0, normal: 1, hard: 2 };

const RANGES = {
  easy: [6.0, 10.0],
  normal: [3.8, 6.5],
  hard: [2.0, 4.0]
};

const TAUNTS = [
  'YOUR EYELIDS ARE HEAVY',
  'DID YOU JUST TWITCH?',
  'STILL NOT BLINKING?',
  'LOOK CLOSER...',
  "DON'T LOOK AWAY",
  'I CAN OUTSTARE YOU ALL DAY'
];

const TOASTS = [
  { head: 'Message', body: 'Hey, did you see what just happened?!' },
  { head: 'Battery Alert', body: '2% remaining — tap to enable Low Power' },
  { head: 'System', body: 'Screenshot saved to Photos' },
  { head: 'Reminder', body: 'Time to blink! Your eyes are drying out.' }
];

function randRange(min, max) {
  return min + Math.random() * (max - min);
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function createDistractions({ layer, shakeEl, getAudio, soundOn, eyes }) {
  let active = false;
  let baseLevel = 'normal';
  let nextTriggerAt = 0;
  let activeToast = null;
  const timers = new Set();
  const rafs = new Set();
  const activeNodes = new Set();

  function addTimer(fn, ms) {
    const id = setTimeout(() => {
      timers.delete(id);
      if (active) fn();
    }, ms);
    timers.add(id);
    return id;
  }

  function trackNode(node) {
    activeNodes.add(node);
    return node;
  }

  function stopAudioNodes() {
    for (const node of activeNodes) {
      try {
        if (typeof node.stop === 'function') node.stop();
        if (typeof node.disconnect === 'function') node.disconnect();
      } catch {
        // Ignore already-stopped nodes
      }
    }
    activeNodes.clear();
  }

  function isSoundEnabled() {
    return typeof soundOn === 'function' ? soundOn() : Boolean(soundOn);
  }

  function playFlyBuzz(duration = 1.6) {
    if (!isSoundEnabled()) return;
    const ctx = getAudio?.();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = trackNode(ctx.createOscillator());
    const lfo = trackNode(ctx.createOscillator());
    const lfoGain = trackNode(ctx.createGain());
    const gain = trackNode(ctx.createGain());

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(165, now);
    lfo.frequency.setValueAtTime(24, now);
    lfoGain.gain.setValueAtTime(28, now);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.15);
    gain.gain.linearRampToValueAtTime(0.04, now + duration - 0.2);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    lfo.start(now);
    osc.stop(now + duration);
    lfo.stop(now + duration);
  }

  function playWhoosh() {
    if (!isSoundEnabled()) return;
    const ctx = getAudio?.();
    if (!ctx) return;

    const now = ctx.currentTime;
    const dur = 0.65;
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    const src = trackNode(ctx.createBufferSource());
    src.buffer = buf;

    const filter = trackNode(ctx.createBiquadFilter());
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(2.5, now);
    filter.frequency.setValueAtTime(280, now);
    filter.frequency.exponentialRampToValueAtTime(1600, now + dur * 0.45);
    filter.frequency.exponentialRampToValueAtTime(320, now + dur);

    const gain = trackNode(ctx.createGain());
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + dur * 0.35);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + dur);
  }

  function playPhoneRing() {
    if (!isSoundEnabled()) return;
    const ctx = getAudio?.();
    if (!ctx) return;

    const now = ctx.currentTime;
    for (let burst = 0; burst < 2; burst++) {
      const start = now + burst * 0.85;
      for (const freq of [440, 480]) {
        const osc = trackNode(ctx.createOscillator());
        const gain = trackNode(ctx.createGain());
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.075, start + 0.03);
        gain.gain.setValueAtTime(0.075, start + 0.42);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.52);
      }
    }
  }

  function playBooSound() {
    if (!isSoundEnabled()) return;
    const ctx = getAudio?.();
    if (!ctx) return;

    const now = ctx.currentTime;
    for (const freq of [110, 146.8, 207.6, 311]) {
      const osc = trackNode(ctx.createOscillator());
      const gain = trackNode(ctx.createGain());
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.72, now + 0.48);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.52);
    }
  }

  function clearToast() {
    if (activeToast) {
      activeToast.remove();
      activeToast = null;
    }
  }

  function showToast(head, body, duration = 2600) {
    clearToast();
    const el = document.createElement('div');
    el.className = 'd-toast';
    const headEl = document.createElement('div');
    headEl.className = 'd-toast-head';
    headEl.textContent = head;
    const bodyEl = document.createElement('div');
    bodyEl.className = 'd-toast-body';
    bodyEl.textContent = body;
    el.append(headEl, bodyEl);
    layer.appendChild(el);
    activeToast = el;
    addTimer(() => {
      if (activeToast === el) activeToast = null;
      el.remove();
    }, duration);
  }

  function spawnFly(delayMs = 0) {
    addTimer(() => {
      const fly = document.createElement('div');
      fly.className = 'd-fly';
      fly.innerHTML = `<svg viewBox="0 0 36 36" width="34" height="34">
        <ellipse cx="13" cy="14" rx="7" ry="4" fill="rgba(255,255,255,0.65)" transform="rotate(-25 13 14)"/>
        <ellipse cx="23" cy="14" rx="7" ry="4" fill="rgba(255,255,255,0.65)" transform="rotate(25 23 14)"/>
        <ellipse cx="18" cy="19" rx="4.5" ry="7" fill="#1b1824"/>
        <circle cx="18" cy="12" r="3" fill="#2d263d"/>
      </svg>`;
      layer.appendChild(fly);

      const fromLeft = Math.random() < 0.5;
      const startX = fromLeft ? -40 : window.innerWidth + 40;
      const endX = fromLeft ? window.innerWidth + 40 : -40;
      const baseY = randRange(window.innerHeight * 0.14, window.innerHeight * 0.65);
      const dur = randRange(1300, 1900);
      const t0 = performance.now();

      function step(now) {
        if (!active) {
          fly.remove();
          return;
        }
        const p = (now - t0) / dur;
        if (p >= 1) {
          fly.remove();
          return;
        }
        const x = startX + (endX - startX) * p;
        const y = baseY + Math.sin(p * Math.PI * 5) * 42 + Math.cos(p * Math.PI * 9) * 16;
        const rot = Math.sin(p * Math.PI * 16) * 18;
        fly.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg)`;
        const id = requestAnimationFrame(step);
        rafs.add(id);
      }
      const id = requestAnimationFrame(step);
      rafs.add(id);
    }, delayMs);
  }

  function trigger(type) {
    switch (type) {
      case 'taunt': {
        const el = document.createElement('div');
        el.className = 'd-taunt';
        el.textContent = pick(TAUNTS);
        layer.appendChild(el);
        addTimer(() => el.remove(), 2400);
        break;
      }
      case 'fly': {
        playFlyBuzz(1.65);
        spawnFly(0);
        break;
      }
      case 'flySwarm': {
        playFlyBuzz(2.1);
        for (let i = 0; i < 5; i++) spawnFly(i * 150);
        break;
      }
      case 'wink': {
        eyes?.wink(Math.random() < 0.5 ? 'left' : 'right');
        break;
      }
      case 'whoosh': {
        playWhoosh();
        for (let i = 0; i < 4; i++) {
          const w = document.createElement('div');
          w.className = 'd-wind';
          w.style.top = `${randRange(15, 68)}%`;
          w.style.width = `${randRange(90, 200)}px`;
          w.style.animationDelay = `${i * 75}ms`;
          layer.appendChild(w);
          addTimer(() => w.remove(), 900);
        }
        break;
      }
      case 'toast': {
        const t = pick(TOASTS);
        showToast(t.head, t.body);
        break;
      }
      case 'spider': {
        const spider = document.createElement('div');
        spider.className = 'd-spider';
        spider.style.left = `${randRange(18, 76)}%`;
        spider.innerHTML = `<div class="d-spider-thread"></div>
          <svg viewBox="0 0 56 44" width="56" height="44">
            <g stroke="#120d1f" stroke-width="2.6" fill="none" stroke-linecap="round">
              <path d="M22 20 L8 10 L4 20"/><path d="M22 23 L6 22 L3 32"/>
              <path d="M22 26 L10 34 L8 42"/><path d="M34 20 L48 10 L52 20"/>
              <path d="M34 23 L50 22 L53 32"/><path d="M34 26 L46 34 L48 42"/>
            </g>
            <circle cx="28" cy="18" r="8" fill="#17122b" stroke="#ffb547" stroke-width="1.2"/>
            <circle cx="28" cy="28" r="5" fill="#17122b"/>
            <circle cx="26" cy="29" r="1.4" fill="#ff5c77"/><circle cx="30" cy="29" r="1.4" fill="#ff5c77"/>
          </svg>`;
        layer.appendChild(spider);
        addTimer(() => spider.remove(), 3650);
        break;
      }
      case 'shake': {
        shakeEl?.classList.add('shake');
        addTimer(() => shakeEl?.classList.remove('shake'), 950);
        break;
      }
      case 'winBanner': {
        const el = document.createElement('div');
        el.className = 'd-win-banner';
        el.textContent = 'YOU WIN!';
        layer.appendChild(el);
        addTimer(() => el.remove(), 1400);
        break;
      }
      case 'rivalGlance': {
        const gx = Math.random() < 0.5 ? -0.95 : 0.95;
        const gy = randRange(-0.4, 0.4);
        eyes?.look(gx, gy);
        addTimer(() => eyes?.look(0, 0), 650);
        break;
      }
      case 'fakeCall': {
        clearToast();
        playPhoneRing();
        const call = document.createElement('div');
        call.className = 'd-call';
        call.innerHTML = `<div><div class="d-call-tag">Incoming Call</div><div class="d-call-name">Unknown Caller</div></div>
          <div class="d-call-pills"><span class="d-call-btn decline">✕</span><span class="d-call-btn accept">✓</span></div>`;
        layer.appendChild(call);
        activeToast = call;
        addTimer(() => {
          if (activeToast === call) activeToast = null;
          call.remove();
        }, 2500);
        break;
      }
      case 'whiteFlash': {
        const flash = document.createElement('div');
        flash.className = 'd-flash';
        layer.appendChild(flash);
        addTimer(() => flash.remove(), 300);
        break;
      }
      case 'boo': {
        playBooSound();
        const boo = document.createElement('div');
        boo.className = 'd-boo';
        boo.textContent = 'BOO!';
        layer.appendChild(boo);
        addTimer(() => boo.remove(), 700);
        break;
      }
    }
  }

  function scheduleNext(elapsed) {
    const [minS, maxS] = RANGES[baseLevel] || RANGES.normal;
    const shrink = Math.max(0.45, 1 - elapsed / 120);
    nextTriggerAt = elapsed + randRange(minS, maxS) * shrink;
  }

  return {
    start(level) {
      this.stop();
      baseLevel = level in LEVEL_INDEX ? level : 'normal';
      active = true;
      scheduleNext(0);
    },
    tick(elapsed) {
      if (!active || elapsed < nextTriggerAt) return;
      const baseIdx = LEVEL_INDEX[baseLevel] ?? 1;
      const bonus = elapsed >= 70 ? 2 : elapsed >= 35 ? 1 : 0;
      const tier = Math.min(2, baseIdx + bonus);
      const pool = POOLS_BY_TIER[tier];
      trigger(pick(pool));
      scheduleNext(elapsed);
    },
    stop() {
      active = false;
      for (const id of timers) clearTimeout(id);
      timers.clear();
      for (const id of rafs) cancelAnimationFrame(id);
      rafs.clear();
      stopAudioNodes();
      activeToast = null;
      shakeEl?.classList.remove('shake');
      layer.innerHTML = '';
    }
  };
}
