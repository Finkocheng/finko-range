// 程序化音效（Web Audio），无外部文件
import { settings } from './settings.js';

let ctx = null, master = null, noiseBuf = null;

export function initAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = settings.volume;
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp); comp.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 1, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  } catch (e) { ctx = null; }
}
export function setVolume(v) { if (master) master.gain.value = v; }

function noise(dur, freq, q, gain, type = 'lowpass', sweepTo) {
  if (!ctx) return;
  const t = ctx.currentTime;
  const src = ctx.createBufferSource(); src.buffer = noiseBuf;
  const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
  if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
  const g = ctx.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  src.connect(f); f.connect(g); g.connect(master);
  src.start(t, Math.random() * 0.5); src.stop(t + dur + 0.02);
}
function tone(freq, dur, type, gain, slideTo) {
  if (!ctx) return;
  const t = ctx.currentTime;
  const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  const g = ctx.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
}

export const sfx = {
  shoot(kind) {
    if (kind === 'shotgun') { noise(0.28, 1800, 0.7, 0.9, 'lowpass', 200); tone(90, 0.2, 'sawtooth', 0.5, 40); }
    else if (kind === 'pistol') { noise(0.16, 3200, 1, 0.7, 'lowpass', 400); tone(160, 0.12, 'square', 0.3, 60); }
    else if (kind === 'smg') { noise(0.07, 4500, 1, 0.45, 'bandpass', 1200); tone(220, 0.05, 'square', 0.18, 110); }
    else { noise(0.1, 3800, 1, 0.55, 'lowpass', 500); tone(140, 0.08, 'square', 0.22, 70); }
  },
  hit(headshot) { tone(headshot ? 1900 : 1100, 0.06, 'triangle', headshot ? 0.45 : 0.3); if (headshot) tone(2800, 0.09, 'sine', 0.25); },
  shieldBreak() { noise(0.35, 6000, 2, 0.6, 'highpass'); tone(500, 0.3, 'sawtooth', 0.3, 120); },
  kill(streak = 1) {
    const f = 580 + Math.min(streak, 5) * 65;
    tone(f, 0.08, 'triangle', 0.32);
    setTimeout(() => tone(f * 1.25, 0.09, 'triangle', 0.32), 55);
    setTimeout(() => tone(f * 1.5, 0.16, 'sine', 0.35), 115);
    tone(110, 0.14, 'sine', 0.4, 55);
  },
  enemyShoot() { noise(0.08, 1600, 1.2, 0.32, 'bandpass', 600); tone(190, 0.07, 'sawtooth', 0.15, 95); },
  reload(tactical = false) {
    if (tactical) {
      noise(0.04, 2400, 3, 0.35, 'bandpass');
      setTimeout(() => tone(520, 0.045, 'triangle', 0.28, 720), 220);
      setTimeout(() => noise(0.05, 1900, 3, 0.42, 'bandpass'), 520);
    } else {
      noise(0.05, 2000, 3, 0.4, 'bandpass');
      setTimeout(() => tone(300, 0.05, 'square', 0.3, 200), 700);
      setTimeout(() => noise(0.06, 1500, 3, 0.45, 'bandpass'), 1100);
    }
  },
  pickup(tier = 1) {
    const base = 460 + tier * 110;
    tone(base, 0.06, 'triangle', 0.26);
    setTimeout(() => tone(base * 1.35, 0.09, 'sine', 0.28), 55);
    noise(0.04, 2600, 2, 0.18, 'bandpass');
  },
  startGong() {
    tone(220, 0.25, 'triangle', 0.4, 330);
    setTimeout(() => tone(440, 0.22, 'triangle', 0.35, 660), 80);
    setTimeout(() => tone(880, 0.3, 'sine', 0.35), 160);
    noise(0.14, 2200, 1.5, 0.3, 'bandpass');
  },
  bossSpawn() {
    tone(110, 0.35, 'sawtooth', 0.38, 85);
    setTimeout(() => tone(82, 0.45, 'sawtooth', 0.42, 58), 180);
  },
  goldKill() {
    tone(1046, 0.08, 'sine', 0.36);
    setTimeout(() => tone(1318, 0.09, 'sine', 0.36), 60);
    setTimeout(() => tone(1568, 0.18, 'triangle', 0.38), 120);
  },
  fever() {
    tone(523, 0.08, 'triangle', 0.32);
    setTimeout(() => tone(659, 0.08, 'triangle', 0.32), 75);
    setTimeout(() => tone(784, 0.08, 'triangle', 0.34), 150);
    setTimeout(() => tone(1046, 0.22, 'sine', 0.38), 225);
  },
  empty() { tone(1200, 0.03, 'square', 0.2); },
  jump() { noise(0.1, 600, 1, 0.2, 'lowpass'); },
  land() { noise(0.12, 300, 1, 0.5, 'lowpass'); tone(70, 0.12, 'sine', 0.4, 40); },
  slide() { noise(0.5, 1200, 1, 0.18, 'bandpass', 500); },
  pad() { tone(250, 0.4, 'sine', 0.5, 1100); },
  melee() { noise(0.12, 2500, 1, 0.5, 'bandpass', 500); },
  meleeSwing(kind) {
    if (kind === 'blade') { noise(0.16, 3600, 1.4, 0.45, 'bandpass', 850); tone(1600, 0.14, 'sine', 0.22, 480); }
    else if (kind === 'neon') {
      noise(0.14, 4200, 1.8, 0.4, 'bandpass', 1200);
      tone(2200, 0.03, 'triangle', 0.25); setTimeout(() => tone(2600, 0.03, 'triangle', 0.25), 55);
    } else {
      noise(0.18, 1200, 0.8, 0.55, 'lowpass', 300); tone(180, 0.14, 'triangle', 0.25, 70);
    }
  },
  meleeHit(kind) {
    tone(110, 0.22, 'sawtooth', 0.55, 38); tone(75, 0.2, 'sine', 0.6, 32);
    noise(0.18, 1800, 0.7, 0.75, 'lowpass', 240);
    if (kind === 'blade') tone(950, 0.15, 'triangle', 0.35, 320);
    else if (kind === 'neon') tone(1450, 0.12, 'triangle', 0.3, 620);
  },
  hurt() { tone(120, 0.2, 'sawtooth', 0.4, 60); noise(0.15, 500, 1, 0.4); },
  swap() { tone(400, 0.05, 'square', 0.2); setTimeout(() => tone(600, 0.05, 'square', 0.2), 50); },
  ui() { tone(800, 0.05, 'triangle', 0.2); },
  uiOk() { tone(600, 0.06, 'triangle', 0.25); setTimeout(() => tone(900, 0.08, 'triangle', 0.25), 60); },
  flip() { tone(1400, 0.12, 'triangle', 0.3, 700); noise(0.1, 3000, 2, 0.25, 'bandpass'); },
  end() { tone(500, 0.2, 'square', 0.25); setTimeout(() => tone(400, 0.2, 'square', 0.25), 200); setTimeout(() => tone(300, 0.4, 'square', 0.25), 400); },
};
