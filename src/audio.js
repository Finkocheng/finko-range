// 程序化拟真枪声 & 高优先级受击/碎甲音效引擎（Web Audio API）
// 核心：物理建模预合成多变体枪声波形（N波冲击波+火药宽带爆燃+机械枪机）+ 真实靶场立体声卷积混响 + 碎甲侧链闪避
import { settings } from './settings.js';

let ctx = null, master = null, gunBus = null, gunDuck = null, hitBus = null, reverbSend = null;
let noiseBuf = null, shatterBuf = null;
const gunSamples = {}; // { m4: [buf0, buf1, buf2], s9: [...], ak: [...], v8: [...], g9: [...] }

/** 一阶低通滤波器（用于离屏预合成真实火药宽带噪声） */
function makeLP(cutoff, sr) {
  const rc = 1 / (2 * Math.PI * cutoff);
  const dt = 1 / sr;
  const a = dt / (rc + dt);
  let y = 0;
  return (x) => (y += a * (x - y));
}

/** 一阶高通滤波器 */
function makeHP(cutoff, sr) {
  const rc = 1 / (2 * Math.PI * cutoff);
  const dt = 1 / sr;
  const a = rc / (rc + dt);
  let y = 0, px = 0;
  return (x) => { y = a * (y + x - px); px = x; return y; };
}

/** 物理建模预合成单发拟真枪声 Buffer（无锯齿波，杜绝“拖拉机”突突感） */
function synthesizeGunBuffer(sr, cfg) {
  const len = Math.floor(sr * cfg.dur);
  const buf = ctx.createBuffer(1, len, sr);
  const out = buf.getChannelData(0);

  const lpBody = makeLP(cfg.bodyCut, sr);
  const hpBody = makeHP(cfg.bodyHP, sr);
  const lpCrack = makeLP(cfg.crackCut, sr);
  const hpCrack = makeHP(cfg.crackHP, sr);
  const lpAir = makeLP(cfg.airCut, sr);
  const hpMech = makeHP(cfg.mechHP, sr);

  // 每发变体带微随机相位与共振频偏，连射自然不机械
  const pitchVar = 0.96 + Math.random() * 0.08;
  const subF0 = cfg.subF0 * pitchVar;
  const subF1 = cfg.subF1;
  const mechDelay = cfg.mechDelay + (Math.random() - 0.5) * 0.002;
  const mechF1 = cfg.mechF1 * (0.95 + Math.random() * 0.1);
  const mechF2 = mechF1 * 1.63;
  let subPhase = 0;

  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const raw = Math.random() * 2 - 1;

    // 1. 膛口超音速 N-Wave 冲击波（前 0.6ms 极速正压尖峰 -> 负压回吸，真枪“啪！”的物理来源）
    let nWave = 0;
    if (t < cfg.nDur) {
      const u = t / cfg.nDur;
      // 非对称急升缓降 N 型压力波
      nWave = u < 0.14 ? (u / 0.14) : (1 - 1.55 * ((u - 0.14) / 0.86));
      nWave *= Math.exp(-u * 2.2) * cfg.nGain;
    }

    // 2. 高频超音速裂响（宽带空气撕裂，极速衰减，不拖泥带水）
    const crackEnv = Math.exp(-t * cfg.crackDecay);
    const crackSig = lpCrack(hpCrack(raw)) * crackEnv * cfg.crackGain;

    // 3. 火药燃气膨胀中低频爆响（核心枪体厚重感，纯非周期宽带滤波噪声）
    const bodyEnv = (1 - Math.exp(-t * 1600)) * Math.exp(-t * cfg.bodyDecay);
    const bodySig = lpBody(hpBody(raw)) * bodyEnv * cfg.bodyGain;

    // 4. 枪口余气膨胀（极短低频空气扩散）
    const airEnv = Math.exp(-t * cfg.airDecay);
    const airSig = lpAir(raw) * airEnv * cfg.airGain;

    // 5. 干净的胸腔低频气压重击（极短纯正弦滑频，不进重削波，有拳感绝不嗡鸣）
    const subFreq = subF1 + (subF0 - subF1) * Math.exp(-t * cfg.subSlide);
    subPhase += (2 * Math.PI * subFreq) / sr;
    const subEnv = Math.exp(-t * cfg.subDecay);
    const subSig = Math.sin(subPhase) * subEnv * cfg.subGain;

    // 6. 金属枪机/套筒撞击机械声（在点火后 10~25ms 干脆清脆的金属“咔”）
    let mechSig = 0;
    const mt = t - mechDelay;
    if (mt > 0 && mt < 0.035) {
      const mEnv = Math.exp(-mt * 190);
      const ring = Math.sin(2 * Math.PI * mechF1 * mt) * 0.6 + Math.sin(2 * Math.PI * mechF2 * mt) * 0.4;
      mechSig = (hpMech(raw) * 0.55 + ring * 0.45) * mEnv * cfg.mechGain;
    }

    // 温和模拟磁带/话筒饱和（保留真实膛口尖锐度，不削成方波）
    const mix = nWave + crackSig + bodySig + airSig + subSig + mechSig;
    out[i] = Math.tanh(mix * cfg.sat) / Math.tanh(cfg.sat);
  }
  return buf;
}

/** 预合成立体声靶场卷积混响脉冲（水泥墙早期反射 + 室外开阔靶场自然衰减尾音） */
function buildRangeIR(sr) {
  const dur = 0.78;
  const len = Math.floor(sr * dur);
  const ir = ctx.createBuffer(2, len, sr);
  const L = ir.getChannelData(0);
  const R = ir.getChannelData(1);

  // 早期混凝土挡墙/顶棚反射点（左右耳微小时间差，产生真实空间感）
  const taps = [
    [0.011, 0.42, 0.34],
    [0.019, 0.28, 0.38],
    [0.031, 0.30, 0.22],
    [0.047, 0.20, 0.26],
    [0.068, 0.16, 0.14],
    [0.095, 0.11, 0.13],
    [0.132, 0.08, 0.09],
  ];
  for (const [sec, gl, gr] of taps) {
    const idx = Math.floor(sec * sr);
    if (idx < len) {
      L[idx] += gl;
      R[Math.min(len - 1, idx + Math.floor(0.0018 * sr))] += gr;
    }
  }

  // 扩散室外靶场尾音（随时间高频空气吸收，自然变暗变远）
  const lpL = makeLP(2200, sr), lpR = makeLP(2200, sr);
  const lpDarkL = makeLP(780, sr), lpDarkR = makeLP(780, sr);
  for (let i = 0; i < len; i++) {
    const t = i / sr;
    if (t < 0.012) continue;
    const env = Math.exp(-t * 5.2) * Math.min(1, (t - 0.012) / 0.018);
    const nL = Math.random() * 2 - 1;
    const nR = Math.random() * 2 - 1;
    const darkMix = Math.min(1, t / 0.35);
    const tailL = lpL(nL) * (1 - darkMix) + lpDarkL(nL) * darkMix;
    const tailR = lpR(nR) * (1 - darkMix) + lpDarkR(nR) * darkMix;
    L[i] += tailL * env * 0.28;
    R[i] += tailR * env * 0.28;
  }
  return ir;
}

/** 预合成高辨识度“玻璃/晶体护甲炸碎”音频缓冲（多片高频脆裂 + 晶石四溅） */
function buildShatterBuffer(sr) {
  const dur = 0.48;
  const len = Math.floor(sr * dur);
  const buf = ctx.createBuffer(1, len, sr);
  const out = buf.getChannelData(0);

  const hpBright = makeHP(2600, sr);
  const lpBright = makeLP(11500, sr);
  const hpSpark = makeHP(4200, sr);

  // 14 个独立飞溅晶片的随机起振时间、非谐波高频共振与衰减
  const shards = [];
  const baseFreqs = [2580, 3140, 3690, 4120, 4680, 5240, 5890, 6420, 7150, 2920, 3480, 4410, 5580, 6820];
  for (let k = 0; k < baseFreqs.length; k++) {
    shards.push({
      t0: k < 4 ? k * 0.0045 : 0.020 + (k - 4) * 0.024 + (Math.random() * 0.008),
      f1: baseFreqs[k],
      f2: baseFreqs[k] * (1.27 + (k % 3) * 0.14),
      decay: 26 + (k % 5) * 9,
      amp: k < 4 ? 0.34 : 0.24 * (1 - k * 0.042),
    });
  }

  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const raw = Math.random() * 2 - 1;

    // 0~25ms 猛烈“咔嚓！”主炸裂瞬态（多段断裂微脉冲 + 极亮高频脆响）
    let snap = 0;
    if (t < 0.09) {
      const burst = Math.exp(-t * 48) + (t > 0.009 ? Math.exp(-(t - 0.009) * 65) * 0.85 : 0) + (t > 0.022 ? Math.exp(-(t - 0.022) * 55) * 0.65 : 0);
      snap = lpBright(hpBright(raw)) * burst * 1.15;
    }

    // 20~380ms 细碎玻璃渣哗啦散落沙沙声
    const debrisEnv = t > 0.015 ? Math.exp(-(t - 0.015) * 9.5) * Math.min(1, (t - 0.015) / 0.012) : 0;
    const debris = hpSpark(raw) * debrisEnv * 0.48;

    // 14 片高亮度晶石/护甲片叮当共鸣
    let ring = 0;
    for (let k = 0; k < shards.length; k++) {
      const s = shards[k];
      const dt = t - s.t0;
      if (dt > 0 && dt < 0.18) {
        const e = Math.exp(-dt * s.decay);
        ring += (Math.sin(2 * Math.PI * s.f1 * dt) * 0.65 + Math.sin(2 * Math.PI * s.f2 * dt) * 0.35) * e * s.amp;
      }
    }

    out[i] = Math.tanh((snap + debris + ring) * 1.25);
  }
  return buf;
}

/** 5 把枪的物理声学参数（全部按真实口径特征调校，彻底消除拖拉机感） */
const GUN_PRESETS = {
  // M4-迅影：5.56mm 战术步枪 — 清脆利落超音速“啪！”+ 紧致火药爆音 + 金属枪机声
  m4: {
    dur: 0.16, nDur: 0.0042, nGain: 0.95,
    crackCut: 9500, crackHP: 2200, crackDecay: 62, crackGain: 1.45,
    bodyCut: 2400, bodyHP: 220, bodyDecay: 28, bodyGain: 1.35,
    airCut: 650, airDecay: 20, airGain: 0.55,
    subF0: 145, subF1: 48, subSlide: 55, subDecay: 34, subGain: 0.55,
    mechDelay: 0.014, mechHP: 3400, mechF1: 3650, mechGain: 0.30,
    sat: 1.55, vol: 0.96, rev: 0.44,
  },
  // S9-疾风：9mm 高射速冲锋枪 — 极短极干脆“哒-哒-哒”高速连射清晰分明，绝不发糊变拖拉机
  s9: {
    dur: 0.095, nDur: 0.0028, nGain: 0.82,
    crackCut: 10500, crackHP: 2600, crackDecay: 92, crackGain: 1.35,
    bodyCut: 2900, bodyHP: 320, bodyDecay: 48, bodyGain: 1.12,
    airCut: 780, airDecay: 38, airGain: 0.38,
    subF0: 170, subF1: 62, subSlide: 78, subDecay: 52, subGain: 0.44,
    mechDelay: 0.010, mechHP: 4000, mechF1: 4300, mechGain: 0.32,
    sat: 1.45, vol: 0.88, rev: 0.30,
  },
  // AK-重锤：7.62mm 重型步枪 — 深沉凶狠“咔嘭！”+ 粗犷中低频怒吼 + 厚重铁栓撞击
  ak: {
    dur: 0.21, nDur: 0.0052, nGain: 1.05,
    crackCut: 8200, crackHP: 1800, crackDecay: 48, crackGain: 1.38,
    bodyCut: 1850, bodyHP: 150, bodyDecay: 21, bodyGain: 1.62,
    airCut: 520, airDecay: 15, airGain: 0.72,
    subF0: 122, subF1: 38, subSlide: 42, subDecay: 24, subGain: 0.72,
    mechDelay: 0.018, mechHP: 2400, mechF1: 2350, mechGain: 0.36,
    sat: 1.68, vol: 1.02, rev: 0.52,
  },
  // V8-穿甲左轮：.44/.50 马格南手炮 — 炸耳尖锐重炮爆裂 + 猛烈胸腔冲击 + 金属弹巢清鸣
  v8: {
    dur: 0.26, nDur: 0.0062, nGain: 1.20,
    crackCut: 11000, crackHP: 2000, crackDecay: 38, crackGain: 1.65,
    bodyCut: 2200, bodyHP: 160, bodyDecay: 16, bodyGain: 1.68,
    airCut: 580, airDecay: 13, airGain: 0.80,
    subF0: 132, subF1: 36, subSlide: 36, subDecay: 19, subGain: 0.82,
    mechDelay: 0.012, mechHP: 3200, mechF1: 3180, mechGain: 0.34,
    sat: 1.72, vol: 1.08, rev: 0.64,
  },
  // G9-星爆：12号重型战术霰弹 — 宽频炮轰冲击波 + 持久低频轰鸣 + 厚重膛室机匣声
  g9: {
    dur: 0.34, nDur: 0.0085, nGain: 1.30,
    crackCut: 7800, crackHP: 1350, crackDecay: 28, crackGain: 1.55,
    bodyCut: 1650, bodyHP: 95, bodyDecay: 11.5, bodyGain: 1.92,
    airCut: 420, airDecay: 9.5, airGain: 0.98,
    subF0: 102, subF1: 28, subSlide: 26, subDecay: 13, subGain: 0.96,
    mechDelay: 0.024, mechHP: 2100, mechF1: 1920, mechGain: 0.32,
    sat: 1.75, vol: 1.12, rev: 0.72,
  },
};

export function initAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = settings.volume;

    // 透明末级限幅器（防止极端叠加爆音，同时保持高动态不压死碎甲和枪声瞬态）
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -1.5;
    limiter.knee.value = 4;
    limiter.ratio.value = 10;
    limiter.attack.value = 0.0015;
    limiter.release.value = 0.055;
    master.connect(limiter);
    limiter.connect(ctx.destination);

    // 枪声主总线 + 侧链闪避节点（碎甲触发时自动把枪声短暂压低，让碎甲声 100% 穿透出来）
    gunBus = ctx.createGain();
    gunBus.gain.value = 0.92;
    gunDuck = ctx.createGain();
    gunDuck.gain.value = 1.0;

    // 轻度频段雕琢：保留低频扎实感与 3.2kHz 真枪空气裂响
    const gunAir = ctx.createBiquadFilter();
    gunAir.type = 'peaking'; gunAir.frequency.value = 3200; gunAir.Q.value = 0.85; gunAir.gain.value = 2.5;
    const gunLow = ctx.createBiquadFilter();
    gunLow.type = 'lowshelf'; gunLow.frequency.value = 135; gunLow.gain.value = 2.8;

    gunBus.connect(gunDuck);
    gunDuck.connect(gunLow);
    gunLow.connect(gunAir);
    gunAir.connect(master);

    // 真实立体声靶场卷积混响总线（让枪声拥有真实室外水泥靶场的空间尾音）
    reverbSend = ctx.createGain();
    reverbSend.gain.value = 1.0;
    const conv = ctx.createConvolver();
    conv.buffer = buildRangeIR(ctx.sampleRate);
    const revOut = ctx.createGain();
    revOut.gain.value = 0.58;
    reverbSend.connect(conv);
    conv.connect(revOut);
    revOut.connect(gunDuck); // 同样跟随侧链闪避

    // 受击 & 碎甲独立高优先级总线（绝不进枪声闪避和混响，永远最清晰靠前）
    hitBus = ctx.createGain();
    hitBus.gain.value = 1.48;
    hitBus.connect(master);

    // 通用白噪缓冲
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 1.2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

    // 预合成 5 把枪 × 3 个微变体真实枪声波形 + 碎甲波形
    for (const [k, cfg] of Object.entries(GUN_PRESETS)) {
      gunSamples[k] = [
        synthesizeGunBuffer(ctx.sampleRate, cfg),
        synthesizeGunBuffer(ctx.sampleRate, cfg),
        synthesizeGunBuffer(ctx.sampleRate, cfg),
      ];
    }
    shatterBuf = buildShatterBuffer(ctx.sampleRate);
  } catch (e) { ctx = null; }
}
export function setVolume(v) { if (master) master.gain.value = v; }

/** 触发枪声侧链闪避（碎甲/爆头击杀时短暂让出声场空间） */
function duckGuns(depth = 0.36, holdSec = 0.16, relSec = 0.16) {
  if (!ctx || !gunDuck) return;
  const t = ctx.currentTime;
  gunDuck.gain.cancelScheduledValues(t);
  gunDuck.gain.setValueAtTime(gunDuck.gain.value, t);
  gunDuck.gain.linearRampToValueAtTime(depth, t + 0.008);
  gunDuck.gain.setValueAtTime(depth, t + 0.008 + holdSec);
  gunDuck.gain.linearRampToValueAtTime(1.0, t + 0.008 + holdSec + relSec);
}

/** 带短保持平台（hold）的冲击噪声 */
function noise(dur, freq, q, gain, type = 'lowpass', sweepTo, delay = 0, dest = null, hold = 0) {
  if (!ctx) return;
  const t = ctx.currentTime + delay;
  const src = ctx.createBufferSource(); src.buffer = noiseBuf;
  const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
  if (sweepTo) f.frequency.exponentialRampToValueAtTime(Math.max(20, sweepTo), t + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(Math.max(0.0001, gain), t);
  if (hold > 0) g.gain.setValueAtTime(Math.max(0.0001, gain), t + Math.min(hold, dur * 0.4));
  g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  src.connect(f); f.connect(g); g.connect(dest || master);
  src.start(t, Math.random() * 0.5); src.stop(t + dur + 0.025);
}

/** 带短保持平台（hold）的冲击振荡器 */
function tone(freq, dur, type, gain, slideTo, delay = 0, dest = null, hold = 0) {
  if (!ctx) return;
  const t = ctx.currentTime + delay;
  const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(Math.max(0.0001, gain), t);
  if (hold > 0) g.gain.setValueAtTime(Math.max(0.0001, gain), t + Math.min(hold, dur * 0.4));
  g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  o.connect(g); g.connect(dest || master);
  o.start(t); o.stop(t + dur + 0.025);
}

export const sfx = {
  /** 拟真枪声回放：多变体预合成实枪波形 + 实时微音高抖动 + 立体声靶场卷积尾音 */
  shoot(kind, id = '', lowAmmoRatio = 0) {
    if (!ctx) return;
    let key = id || kind;
    if (!GUN_PRESETS[key]) {
      if (kind === 'shotgun') key = 'g9';
      else if (kind === 'pistol') key = 'v8';
      else if (kind === 'smg') key = 's9';
      else key = 'm4';
    }
    const cfg = GUN_PRESETS[key];
    const bank = gunSamples[key];
    if (!bank || !bank.length) return;

    const t = ctx.currentTime;
    const buf = bank[(Math.random() * bank.length) | 0];
    const src = ctx.createBufferSource();
    src.buffer = buf;
    // 每发极细微的火药装药量音色起伏，彻底避免连射机械感
    src.playbackRate.setValueAtTime(0.97 + Math.random() * 0.06, t);

    const dryG = ctx.createGain();
    dryG.gain.setValueAtTime(cfg.vol, t);
    src.connect(dryG);
    dryG.connect(gunBus || master);

    // 送入靶场立体声卷积混响，产生真实室外水泥靶场回响
    if (reverbSend) {
      const wetG = ctx.createGain();
      wetG.gain.setValueAtTime(cfg.vol * cfg.rev, t);
      src.connect(wetG);
      wetG.connect(reverbSend);
    }
    src.start(t);

    // 最后 5 发低弹药清脆金属空膛回音预警
    if (lowAmmoRatio > 0) {
      const f = 1580 + lowAmmoRatio * 1020;
      tone(f, 0.045, 'triangle', 0.16 + lowAmmoRatio * 0.14, f * 0.88, 0.012, hitBus);
    }
  },

  /** 四态高辨识度受击音效：护甲脆裂敲击 / 肉体闷实穿肉声 / 爆头金属头盔叮当 */
  hit(headshot, shielded = false) {
    if (!ctx) return;
    const hb = hitBus || master;
    const j = 0.96 + Math.random() * 0.08;
    if (shielded) {
      // 打在护甲上：清脆高频装甲/晶甲敲击（明显区别于打肉）
      tone(2150 * j, 0.055, 'triangle', 0.56, 1520, 0, hb);
      tone(3280 * j, 0.048, 'sine', 0.42, 2540, 0.003, hb);
      noise(0.036, 5600, 2.0, 0.44, 'bandpass', 2800, 0, hb);
      tone(340, 0.042, 'sine', 0.34, 145, 0, hb);
    } else {
      // 直接打到肉体：扎实湿润的“噗嗤/咚”穿肉闷响
      tone(210 * j, 0.075, 'sine', 0.78, 52, 0, hb, 0.012);
      tone(138 * j, 0.058, 'triangle', 0.46, 44, 0.004, hb);
      noise(0.050, 1280 * j, 1.35, 0.72, 'bandpass', 360, 0, hb, 0.008);
      noise(0.026, 2800, 1.8, 0.36, 'bandpass', 880, 0.005, hb);
    }
    if (headshot) {
      // 爆头：极具穿透力的清亮金属头盔“叮！”双泛音
      tone(2620 * j, 0.125, 'triangle', 0.72, 2400, 0, hb);
      tone(3930 * j, 0.145, 'sine', 0.52, 3620, 0.006, hb);
      tone(5240 * j, 0.090, 'sine', 0.30, 4880, 0.010, hb);
      noise(0.032, 6000, 2.2, 0.42, 'highpass', 3400, 0, hb);
    }
  },

  /** 碎甲高光音效：自动压低枪声侧链 + 玻璃/陶瓷晶甲猛烈炸碎 + 能量泄压下坠 + 胸口确认重击 */
  shieldBreak() {
    if (!ctx) return;
    const hb = hitBus || master;
    const t = ctx.currentTime;

    // 1. 瞬间把枪声压低 65%（持续 170ms），让碎甲声在满射速连发中也能炸耳穿透！
    duckGuns(0.32, 0.17, 0.16);

    // 2. 播放预合成高亮度玻璃/晶甲炸碎主采样（双层微错开，立体炸裂感）
    if (shatterBuf) {
      const s1 = ctx.createBufferSource();
      s1.buffer = shatterBuf;
      s1.playbackRate.setValueAtTime(1.0 + (Math.random() - 0.5) * 0.06, t);
      const g1 = ctx.createGain();
      g1.gain.setValueAtTime(1.45, t);
      s1.connect(g1); g1.connect(hb);
      s1.start(t);

      // 延迟 16ms 叠加高音碎屑层，拉长碎甲“咔嚓——哗啦啦”的爽感
      const s2 = ctx.createBufferSource();
      s2.buffer = shatterBuf;
      s2.playbackRate.setValueAtTime(1.26, t + 0.016);
      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(0.82, t + 0.016);
      s2.connect(g2); g2.connect(hb);
      s2.start(t + 0.016);
    }

    // 3. 护甲失能能量泄压下坠滑音（高辨识度“咔嚓-嗡呜——”标志音）
    tone(1480, 0.28, 'triangle', 0.62, 165, 0.008, hb);
    tone(2220, 0.20, 'sine', 0.42, 420, 0.014, hb);

    // 4. 胸口破甲确认重击低音
    tone(145, 0.24, 'sine', 0.92, 36, 0, hb, 0.018);
  },

  /** 击杀：重锤低频确认 + 干脆终结爆音 + 连杀递增和弦 */
  kill(streak = 1) {
    if (!ctx) return;
    const hb = hitBus || master;
    duckGuns(0.55, 0.09, 0.12);
    const f = 580 + Math.min(streak, 5) * 68;
    tone(112, 0.20, 'sine', 0.72, 36, 0, hb, 0.016);
    noise(0.06, 3100, 1.6, 0.42, 'bandpass', 1100, 0, hb);
    tone(f, 0.085, 'triangle', 0.40, null, 0, hb);
    tone(f * 1.25, 0.095, 'triangle', 0.40, null, 0.048, hb);
    tone(f * 1.5, 0.19, 'sine', 0.46, null, 0.098, hb);
  },

  chokeReady() {
    tone(1120, 0.05, 'sine', 0.26, 1480, 0, hitBus);
    tone(1680, 0.08, 'triangle', 0.22, 1760, 0.045, hitBus);
  },

  crouch(down = true) {
    noise(0.06, down ? 720 : 980, 1.2, 0.14, 'bandpass', down ? 420 : 1250);
  },

  enemyShoot() { noise(0.09, 1700, 1.1, 0.36, 'bandpass', 540); tone(180, 0.075, 'triangle', 0.14, 85); },

  reload(tactical = false) {
    if (tactical) {
      noise(0.045, 2500, 3, 0.42, 'bandpass');
      tone(540, 0.048, 'triangle', 0.32, 760, 0.22);
      noise(0.055, 2000, 3, 0.50, 'bandpass', null, 0.52);
    } else {
      noise(0.055, 2100, 3, 0.46, 'bandpass');
      tone(310, 0.055, 'square', 0.34, 210, 0.68);
      noise(0.065, 1600, 3, 0.52, 'bandpass', null, 1.05);
      tone(700, 0.05, 'triangle', 0.30, 880, 1.25);
    }
  },

  pickup(tier = 1) {
    const base = 460 + tier * 110;
    tone(base, 0.06, 'triangle', 0.28);
    tone(base * 1.35, 0.09, 'sine', 0.30, null, 0.055);
    noise(0.04, 2600, 2, 0.20, 'bandpass');
  },

  startGong() {
    tone(220, 0.25, 'triangle', 0.42, 330);
    tone(440, 0.22, 'triangle', 0.38, 660, 0.08);
    tone(880, 0.3, 'sine', 0.38, null, 0.16);
    noise(0.14, 2200, 1.5, 0.32, 'bandpass');
  },

  bossSpawn() {
    tone(110, 0.35, 'sawtooth', 0.42, 85);
    tone(82, 0.45, 'sawtooth', 0.46, 58, 0.18);
  },

  goldKill() {
    tone(1046, 0.08, 'sine', 0.40, null, 0, hitBus);
    tone(1318, 0.09, 'sine', 0.40, null, 0.06, hitBus);
    tone(1568, 0.18, 'triangle', 0.42, null, 0.12, hitBus);
  },

  fever() {
    tone(523, 0.08, 'triangle', 0.34);
    tone(659, 0.08, 'triangle', 0.34, null, 0.075);
    tone(784, 0.08, 'triangle', 0.36, null, 0.15);
    tone(1046, 0.22, 'sine', 0.40, null, 0.225);
  },

  empty() { tone(1250, 0.035, 'square', 0.24); },
  jump() { noise(0.1, 650, 1, 0.22, 'lowpass'); tone(150, 0.07, 'sine', 0.12, 240); },
  land(strength = 1) {
    const k = Math.min(1.4, Math.max(0.5, strength));
    noise(0.12, 320, 1, 0.48 * k, 'lowpass');
    tone(75, 0.12, 'sine', 0.42 * k, 38);
  },
  slide() { noise(0.55, 1300, 1, 0.24, 'bandpass', 480); },
  pad() { tone(240, 0.4, 'sine', 0.52, 1180); noise(0.22, 1800, 1.2, 0.28, 'bandpass', 3600); },
  melee() { noise(0.12, 2500, 1, 0.52, 'bandpass', 500); },
  meleeSwing(kind) {
    if (kind === 'blade') { noise(0.16, 3600, 1.4, 0.48, 'bandpass', 850); tone(1600, 0.14, 'sine', 0.24, 480); }
    else if (kind === 'neon') {
      noise(0.14, 4200, 1.8, 0.42, 'bandpass', 1200);
      tone(2200, 0.03, 'triangle', 0.26); tone(2600, 0.03, 'triangle', 0.26, null, 0.055);
    } else {
      noise(0.18, 1200, 0.8, 0.58, 'lowpass', 300); tone(180, 0.14, 'triangle', 0.28, 70);
    }
  },
  meleeHit(kind) {
    tone(105, 0.24, 'triangle', 0.65, 36, 0, hitBus);
    tone(72, 0.22, 'sine', 0.72, 30, 0, hitBus);
    noise(0.20, 1800, 0.7, 0.82, 'lowpass', 240, 0, hitBus);
    if (kind === 'blade') tone(950, 0.15, 'triangle', 0.40, 320, 0, hitBus);
    else if (kind === 'neon') tone(1450, 0.12, 'triangle', 0.35, 620, 0, hitBus);
  },
  hurt() { tone(120, 0.2, 'sawtooth', 0.44, 60); noise(0.15, 500, 1, 0.44); },
  swap() { tone(420, 0.045, 'triangle', 0.22); tone(640, 0.05, 'triangle', 0.22, null, 0.048); },
  ui() { tone(800, 0.05, 'triangle', 0.2); },
  uiOk() { tone(600, 0.06, 'triangle', 0.25); tone(900, 0.08, 'triangle', 0.25, null, 0.06); },
  flip() { tone(1400, 0.12, 'triangle', 0.34, 700, 0, hitBus); noise(0.1, 3000, 2, 0.28, 'bandpass', null, 0, hitBus); },
  end() { tone(500, 0.2, 'square', 0.25); tone(400, 0.2, 'square', 0.25, null, 0.2); tone(300, 0.4, 'square', 0.25, null, 0.4); },
};
