// 程序化音效（Web Audio），5 枪独立声学配方 + 四态命中/破甲/击杀/低弹药提示，无外部文件
import { settings } from './settings.js';

let ctx = null, master = null, noiseBuf = null;

export function initAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = settings.volume;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -10;
    comp.knee.value = 12;
    comp.ratio.value = 6;
    comp.attack.value = 0.003;
    comp.release.value = 0.08;
    master.connect(comp); comp.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 1, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  } catch (e) { ctx = null; }
}
export function setVolume(v) { if (master) master.gain.value = v; }

function noise(dur, freq, q, gain, type = 'lowpass', sweepTo, delay = 0) {
  if (!ctx) return;
  const t = ctx.currentTime + delay;
  const src = ctx.createBufferSource(); src.buffer = noiseBuf;
  const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
  if (sweepTo) f.frequency.exponentialRampToValueAtTime(Math.max(20, sweepTo), t + dur);
  const g = ctx.createGain(); g.gain.setValueAtTime(Math.max(0.0001, gain), t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  src.connect(f); f.connect(g); g.connect(master);
  src.start(t, Math.random() * 0.45); src.stop(t + dur + 0.02);
}

function tone(freq, dur, type, gain, slideTo, delay = 0) {
  if (!ctx) return;
  const t = ctx.currentTime + delay;
  const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
  const g = ctx.createGain(); g.gain.setValueAtTime(Math.max(0.0001, gain), t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
}

export const sfx = {
  /** 5 把枪独立声学配方 + 最后 5 发低弹药清脆金属回音预警 */
  shoot(kind, id = '', lowAmmoRatio = 0) {
    const key = id || kind;
    const jitter = 0.96 + Math.random() * 0.08;
    if (key === 'g9' || kind === 'shotgun') {
      // G9-星爆：低频胸腔重轰 + 撕裂散射噪声 + 能量泄压清鸣
      noise(0.28, 2200 * jitter, 0.65, 0.92, 'lowpass', 180);
      noise(0.09, 4200, 1.4, 0.42, 'bandpass', 1200);
      tone(88 * jitter, 0.24, 'sawtooth', 0.56, 28);
      tone(62, 0.22, 'sine', 0.55, 26);
      tone(520, 0.08, 'triangle', 0.16, 180, 0.02);
    } else if (key === 'v8' || kind === 'pistol') {
      // V8-穿甲左轮：炸耳手炮爆鸣 + 扎实低频冲击 + 转轮金属脆响
      noise(0.18, 4400 * jitter, 0.9, 0.80, 'lowpass', 320);
      noise(0.035, 3000, 2.2, 0.45, 'bandpass', 1400);
      tone(185 * jitter, 0.14, 'sawtooth', 0.42, 48);
      tone(95, 0.14, 'sine', 0.40, 38);
      tone(2400, 0.04, 'triangle', 0.14, 1500, 0.01);
    } else if (key === 's9' || kind === 'smg') {
      // S9-疾风：极速高频哒哒声，收尾极干脆绝不糊耳
      noise(0.055, 5200 * jitter, 1.15, 0.44, 'bandpass', 1500);
      noise(0.022, 2600, 2.5, 0.30, 'bandpass', 1800);
      tone(265 * jitter, 0.045, 'triangle', 0.24, 115);
      tone(130, 0.04, 'sine', 0.20, 75);
    } else if (key === 'ak') {
      // AK-重锤：低沉厚重金属锤击感 + 强中低频吼声
      noise(0.13, 2900 * jitter, 0.85, 0.66, 'lowpass', 360);
      noise(0.028, 1900, 2.4, 0.40, 'bandpass', 900);
      tone(118 * jitter, 0.11, 'sawtooth', 0.36, 44);
      tone(78, 0.10, 'sine', 0.38, 38);
    } else {
      // M4-迅影：清脆紧凑战术步枪（脆机械瞬态 + 紧致中频 + 轻尾音）
      noise(0.095, 3800 * jitter, 1.0, 0.56, 'lowpass', 520);
      noise(0.025, 2400, 2.6, 0.34, 'bandpass', 1300);
      tone(150 * jitter, 0.075, 'triangle', 0.28, 62);
      tone(96, 0.07, 'sine', 0.24, 52);
    }
    // 低弹药金属回音预警（最后 5 发越打越亮）
    if (lowAmmoRatio > 0) {
      const f = 1350 + lowAmmoRatio * 950;
      tone(f, 0.045, 'triangle', 0.12 + lowAmmoRatio * 0.12, f * 0.88, 0.012);
    }
  },

  /** 四态命中音：护甲清脆敲击 / 肉体扎实闷响 / 爆头清脆叮当 */
  hit(headshot, shielded = false) {
    if (shielded) {
      // 打护甲：能量玻璃清脆敲击
      tone(1420, 0.05, 'triangle', 0.32, 1180);
      noise(0.032, 4600, 2.2, 0.24, 'bandpass', 2400);
    } else {
      // 打肉：扎实闷响 + 轻脆确认
      tone(175, 0.055, 'sine', 0.36, 82);
      tone(980, 0.045, 'triangle', 0.28, 760);
    }
    if (headshot) {
      // 爆头：双谐波清脆叮当
      tone(2250, 0.09, 'triangle', 0.44, 2100);
      tone(3380, 0.11, 'sine', 0.28, 3150, 0.01);
      noise(0.025, 5800, 3.0, 0.18, 'highpass');
    }
  },

  /** 破甲：玻璃爆裂 + 能量泄压 + 低频重锤 */
  shieldBreak() {
    noise(0.32, 5400, 1.4, 0.68, 'highpass', 1800);
    noise(0.14, 3400, 2.0, 0.45, 'bandpass', 950, 0.02);
    tone(740, 0.26, 'sawtooth', 0.32, 115);
    tone(110, 0.22, 'sine', 0.52, 42);
  },

  /** 击杀：重锤确认 + 连杀递增清脆和弦 */
  kill(streak = 1) {
    const f = 560 + Math.min(streak, 5) * 65;
    tone(125, 0.16, 'sine', 0.48, 48);
    noise(0.05, 3200, 1.8, 0.26, 'bandpass', 1200);
    tone(f, 0.08, 'triangle', 0.32);
    tone(f * 1.25, 0.09, 'triangle', 0.32, null, 0.05);
    tone(f * 1.5, 0.17, 'sine', 0.36, null, 0.105);
  },

  chokeReady() {
    tone(1120, 0.05, 'sine', 0.22, 1480);
    tone(1680, 0.08, 'triangle', 0.18, 1760, 0.045);
  },

  crouch(down = true) {
    noise(0.06, down ? 720 : 980, 1.2, 0.12, 'bandpass', down ? 420 : 1250);
  },

  enemyShoot() { noise(0.08, 1600, 1.2, 0.32, 'bandpass', 600); tone(190, 0.07, 'sawtooth', 0.15, 95); },

  reload(tactical = false) {
    if (tactical) {
      noise(0.04, 2400, 3, 0.35, 'bandpass');
      tone(520, 0.045, 'triangle', 0.28, 720, 0.22);
      noise(0.05, 1900, 3, 0.42, 'bandpass', null, 0.52);
    } else {
      noise(0.05, 2000, 3, 0.4, 'bandpass');
      tone(300, 0.05, 'square', 0.3, 200, 0.68);
      noise(0.06, 1500, 3, 0.45, 'bandpass', null, 1.05);
      tone(680, 0.045, 'triangle', 0.25, 860, 1.25);
    }
  },

  pickup(tier = 1) {
    const base = 460 + tier * 110;
    tone(base, 0.06, 'triangle', 0.26);
    tone(base * 1.35, 0.09, 'sine', 0.28, null, 0.055);
    noise(0.04, 2600, 2, 0.18, 'bandpass');
  },

  startGong() {
    tone(220, 0.25, 'triangle', 0.4, 330);
    tone(440, 0.22, 'triangle', 0.35, 660, 0.08);
    tone(880, 0.3, 'sine', 0.35, null, 0.16);
    noise(0.14, 2200, 1.5, 0.3, 'bandpass');
  },

  bossSpawn() {
    tone(110, 0.35, 'sawtooth', 0.38, 85);
    tone(82, 0.45, 'sawtooth', 0.42, 58, 0.18);
  },

  goldKill() {
    tone(1046, 0.08, 'sine', 0.36);
    tone(1318, 0.09, 'sine', 0.36, null, 0.06);
    tone(1568, 0.18, 'triangle', 0.38, null, 0.12);
  },

  fever() {
    tone(523, 0.08, 'triangle', 0.32);
    tone(659, 0.08, 'triangle', 0.32, null, 0.075);
    tone(784, 0.08, 'triangle', 0.34, null, 0.15);
    tone(1046, 0.22, 'sine', 0.38, null, 0.225);
  },

  empty() { tone(1200, 0.03, 'square', 0.2); },
  jump() { noise(0.1, 650, 1, 0.22, 'lowpass'); tone(150, 0.07, 'sine', 0.12, 240); },
  land(strength = 1) {
    const k = Math.min(1.4, Math.max(0.5, strength));
    noise(0.12, 320, 1, 0.45 * k, 'lowpass');
    tone(75, 0.12, 'sine', 0.38 * k, 38);
  },
  slide() { noise(0.55, 1300, 1, 0.22, 'bandpass', 480); },
  pad() { tone(240, 0.4, 'sine', 0.5, 1180); noise(0.22, 1800, 1.2, 0.25, 'bandpass', 3600); },
  melee() { noise(0.12, 2500, 1, 0.5, 'bandpass', 500); },
  meleeSwing(kind) {
    if (kind === 'blade') { noise(0.16, 3600, 1.4, 0.45, 'bandpass', 850); tone(1600, 0.14, 'sine', 0.22, 480); }
    else if (kind === 'neon') {
      noise(0.14, 4200, 1.8, 0.4, 'bandpass', 1200);
      tone(2200, 0.03, 'triangle', 0.25); tone(2600, 0.03, 'triangle', 0.25, null, 0.055);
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
  swap() { tone(420, 0.045, 'triangle', 0.2); tone(640, 0.05, 'triangle', 0.2, null, 0.048); },
  ui() { tone(800, 0.05, 'triangle', 0.2); },
  uiOk() { tone(600, 0.06, 'triangle', 0.25); tone(900, 0.08, 'triangle', 0.25, null, 0.06); },
  flip() { tone(1400, 0.12, 'triangle', 0.3, 700); noise(0.1, 3000, 2, 0.25, 'bandpass'); },
  end() { tone(500, 0.2, 'square', 0.25); tone(400, 0.2, 'square', 0.25, null, 0.2); tone(300, 0.4, 'square', 0.25, null, 0.4); },
};
