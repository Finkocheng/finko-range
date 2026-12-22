// 设置与持久化：标准 1~8 档灵敏度 + 5 大响应曲线 + 9 套预设 + 完整 ALC + 展会积分档位
const KEY = 'mojhon.pad.settings.v2';
const KEY_V1 = 'mojhon.pad.settings.v1';
const BEST = 'mojhon.pad.best.v1';

// 标准灵敏度 -> ALC 等效物理角速度表：[yaw, pitch, extraYaw, extraPitch, rampTime, rampDelay]
export const LOOK_SENS_TABLE = {
  1: [50,  50,  60,  0,   0.30, 0.05],
  2: [80,  50,  150, 120, 0.30, 0.00],
  3: [160, 120, 220, 0,   0.33, 0.00],
  4: [240, 200, 220, 0,   0.30, 0.00],
  5: [380, 240, 0,   0,   0.00, 0.00],
  6: [450, 300, 0,   0,   0.00, 0.00],
  7: [500, 360, 0,   0,   0.00, 0.00],
  8: [560, 420, 0,   0,   0.00, 0.00],
};

export const ADS_SENS_TABLE = {
  1: [35,  35,  20, 0,  0.50, 0.05],
  2: [60,  50,  35, 35, 0.50, 0.00],
  3: [110, 75,  30, 30, 1.00, 0.25],
  4: [150, 80,  0,  0,  0.00, 0.00],
  5: [200, 90,  0,  0,  0.00, 0.00],
  6: [250, 120, 0,  0,  0.00, 0.00],
  7: [310, 160, 0,  0,  0.00, 0.00],
  8: [380, 210, 0,  0,  0.00, 0.00],
};

export const CURVE_TYPES = {
  classic:  { label: '经典',     alcCurve: 10 },
  linear:   { label: '线性',     alcCurve: 0  },
  steady:   { label: '稳定',     alcCurve: 15 },
  fine:     { label: '精准瞄准', alcCurve: 12 },
  highVel:  { label: '高速响应', alcCurve: 5  },
};

export const DEADZONE_PRESETS = {
  none:  { label: '无 (0%)',  val: 0.00 },
  small: { label: '小 (5%)',  val: 0.05 },
  large: { label: '大 (12%)', val: 0.12 },
};

export const FEEL_PRESETS = {
  '43_classic':      { t: '4-3 经典（推荐）',   lookSens: 4, adsSens: 3, curve: 'classic', lookDzPreset: 'small', alcEnabled: false },
  '43_linear_none':  { t: '4-3 线性（无死区）', lookSens: 4, adsSens: 3, curve: 'linear',  lookDzPreset: 'none',  alcEnabled: false },
  '43_linear_small': { t: '4-3 线性（小死区）', lookSens: 4, adsSens: 3, curve: 'linear',  lookDzPreset: 'small', alcEnabled: false },
  '44_classic':      { t: '4-4 经典',           lookSens: 4, adsSens: 4, curve: 'classic', lookDzPreset: 'small', alcEnabled: false },
  '33_classic':      { t: '3-3 经典（稳健）',   lookSens: 3, adsSens: 3, curve: 'classic', lookDzPreset: 'small', alcEnabled: false },
  '54_linear':       { t: '5-4 线性（高速）',   lookSens: 5, adsSens: 4, curve: 'linear',  lookDzPreset: 'small', alcEnabled: false },
  '43_steady':       { t: '4-3 稳定',           lookSens: 4, adsSens: 3, curve: 'steady',  lookDzPreset: 'small', alcEnabled: false },
  '43_fine':         { t: '4-3 精准瞄准',       lookSens: 4, adsSens: 3, curve: 'fine',    lookDzPreset: 'small', alcEnabled: false },
  '43_highvel':      { t: '4-3 高速响应',       lookSens: 4, adsSens: 3, curve: 'highVel', lookDzPreset: 'small', alcEnabled: false },
};

export const DEFAULTS = {
  // 快捷预设与标准 1~8 档
  feelPreset: '43_classic',
  lookSens: 4,
  adsSens: 3,
  curve: 'classic',          // classic | linear | steady | fine | highVel
  lookDzPreset: 'small',     // none | small | large
  moveDzPreset: 'small',     // none | small | large

  // 完整 ALC 高级视角调校
  alcEnabled: false,
  dzLook: 0.05,
  dzMove: 0.08,
  outerThreshold: 0.02,
  alcCurve: 10,
  yawSpeed: 240,
  pitchSpeed: 200,
  extraYaw: 220,
  extraPitch: 0,
  rampTime: 0.30,
  rampDelay: 0.00,
  adsYaw: 110,
  adsPitch: 75,
  adsExtraYaw: 30,
  adsExtraPitch: 30,
  adsRampTime: 1.00,
  adsRampDelay: 0.25,

  // 兼容字段与通用设定
  sensHip: 240,
  sensAds: 110,
  assist: 'console',     // off | pc | console
  autoSprint: true,
  fov: 100,
  invertY: false,
  rumble: 0.8,
  telemetry: true,
  stackDamage: true,
  crouchMode: 'toggle',  // toggle | hold
  meleeStyle: 'blade',   // blade | neon | fist
  combatLevel: 'normal', // normal | hard | insane（用于对枪训练）
  volume: 0.6,
};

export const COMBAT_LEVELS = {
  normal: {
    label: '标准',
    menuLabel: '标准（常规）',
    duelBase: 2, duelCap: 5,
    waveBase: 2, waveCap: 7,
    armorBonus: 0,
    speedMul: 1.0,
    coverTimeMul: 1.0,
    burstCount: 3,
    burstInterval: 0.24,
    waveFireMul: 1.0,
    projSpeed: 38,
    spreadMul: 1.0,
    dmgBonus: 0,
  },
  hard: {
    label: '高强度',
    menuLabel: '高强度（多敌）',
    duelBase: 4, duelCap: 8,
    waveBase: 4, waveCap: 10,
    armorBonus: 1,
    speedMul: 1.15,
    coverTimeMul: 0.78,
    burstCount: 4,
    burstInterval: 0.20,
    waveFireMul: 0.80,
    projSpeed: 42,
    spreadMul: 0.85,
    dmgBonus: 2,
  },
  insane: {
    label: '狂暴',
    menuLabel: '狂暴（满编）',
    duelBase: 6, duelCap: 10,
    waveBase: 6, waveCap: 14,
    armorBonus: 1,
    speedMul: 1.28,
    coverTimeMul: 0.60,
    burstCount: 5,
    burstInterval: 0.17,
    waveFireMul: 0.65,
    projSpeed: 46,
    spreadMul: 0.72,
    dmgBonus: 3,
  },
};

// 100 秒打靶展会发奖档位常量（方便活动调线）
export const EXPO_TIERS = [
  { min: 18000, grade: 'S', title: '墨将枪王', color: '#f59e0b' },
  { min: 12000, grade: 'A', title: '神枪大师', color: '#a855f7' },
  { min: 6000,  grade: 'B', title: '靶场好手', color: '#3b82f6' },
  { min: 0,     grade: 'C', title: '新兵报到', color: '#64748b' },
];

export function getExpoTier(score) {
  return EXPO_TIERS.find(t => score >= t.min) || EXPO_TIERS[EXPO_TIERS.length - 1];
}

export function getCombatLevel() {
  return COMBAT_LEVELS[settings.combatLevel] || COMBAT_LEVELS.normal;
}

export const settings = { ...DEFAULTS };

export function syncAlcFromStandard() {
  const lk = LOOK_SENS_TABLE[settings.lookSens] || LOOK_SENS_TABLE[4];
  const ad = ADS_SENS_TABLE[settings.adsSens] || ADS_SENS_TABLE[3];
  const cv = CURVE_TYPES[settings.curve] || CURVE_TYPES.classic;
  const dzL = DEADZONE_PRESETS[settings.lookDzPreset] || DEADZONE_PRESETS.small;
  const dzM = DEADZONE_PRESETS[settings.moveDzPreset] || DEADZONE_PRESETS.small;
  settings.dzLook = dzL.val;
  settings.dzMove = Math.max(0.05, dzM.val || 0.05);
  settings.outerThreshold = 0.02;
  settings.alcCurve = cv.alcCurve;
  [settings.yawSpeed, settings.pitchSpeed, settings.extraYaw, settings.extraPitch, settings.rampTime, settings.rampDelay] = lk;
  [settings.adsYaw, settings.adsPitch, settings.adsExtraYaw, settings.adsExtraPitch, settings.adsRampTime, settings.adsRampDelay] = ad;
  settings.sensHip = lk[0];
  settings.sensAds = ad[0];
}

export function applyFeelPreset(id) {
  if (id === 'custom') {
    settings.feelPreset = 'custom';
    settings.alcEnabled = true;
    saveSettings();
    return;
  }
  const p = FEEL_PRESETS[id];
  if (!p) return;
  settings.feelPreset = id;
  settings.lookSens = p.lookSens;
  settings.adsSens = p.adsSens;
  settings.curve = p.curve;
  settings.lookDzPreset = p.lookDzPreset;
  settings.alcEnabled = false;
  syncAlcFromStandard();
  saveSettings();
}

export function applyPreset(name) {
  if (name === 'linear') applyFeelPreset('43_linear_small');
  else if (name === 'steady') applyFeelPreset('43_steady');
  else applyFeelPreset('43_classic');
}

export function getAimProfile() {
  if (settings.alcEnabled) {
    return {
      dzLook: settings.dzLook,
      dzMove: settings.dzMove,
      outerThreshold: settings.outerThreshold,
      curveType: null,
      alcCurve: settings.alcCurve,
      yaw: settings.yawSpeed,
      pitch: settings.pitchSpeed,
      extraYaw: settings.extraYaw,
      extraPitch: settings.extraPitch,
      rampTime: settings.rampTime,
      rampDelay: settings.rampDelay,
      adsYaw: settings.adsYaw,
      adsPitch: settings.adsPitch,
      adsExtraYaw: settings.adsExtraYaw,
      adsExtraPitch: settings.adsExtraPitch,
      adsRampTime: settings.adsRampTime,
      adsRampDelay: settings.adsRampDelay,
    };
  }
  const lk = LOOK_SENS_TABLE[settings.lookSens] || LOOK_SENS_TABLE[4];
  const ad = ADS_SENS_TABLE[settings.adsSens] || ADS_SENS_TABLE[3];
  const dzL = DEADZONE_PRESETS[settings.lookDzPreset] || DEADZONE_PRESETS.small;
  const dzM = DEADZONE_PRESETS[settings.moveDzPreset] || DEADZONE_PRESETS.small;
  return {
    dzLook: dzL.val,
    dzMove: dzM.val,
    outerThreshold: 0.02,
    curveType: settings.curve,
    alcCurve: null,
    yaw: lk[0], pitch: lk[1], extraYaw: lk[2], extraPitch: lk[3], rampTime: lk[4], rampDelay: lk[5],
    adsYaw: ad[0], adsPitch: ad[1], adsExtraYaw: ad[2], adsExtraPitch: ad[3], adsRampTime: ad[4], adsRampDelay: ad[5],
  };
}

export function loadSettings() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      Object.assign(settings, JSON.parse(raw));
      return;
    }
    const oldRaw = localStorage.getItem(KEY_V1);
    if (oldRaw) {
      const old = JSON.parse(oldRaw);
      for (const k of ['assist', 'autoSprint', 'fov', 'invertY', 'rumble', 'telemetry', 'stackDamage', 'crouchMode', 'meleeStyle', 'combatLevel', 'volume']) {
        if (old[k] !== undefined) settings[k] = old[k];
      }
      saveSettings();
    }
  } catch (e) { /* 忽略 */ }
}
export function saveSettings() {
  try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch (e) { /* 忽略 */ }
}
export function loadBest() {
  try { return JSON.parse(localStorage.getItem(BEST)) || {}; } catch (e) { return {}; }
}
export function saveBest(mode, score) {
  const b = loadBest();
  if (!b[mode] || score > b[mode]) { b[mode] = score; try { localStorage.setItem(BEST, JSON.stringify(b)); } catch (e) {} return true; }
  return false;
}
