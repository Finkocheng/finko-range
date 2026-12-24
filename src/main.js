// 主程序：渲染循环、状态机、模式与菜单
import * as THREE from 'three';
import {
  settings, loadSettings, saveSettings, applyFeelPreset, syncAlcFromStandard,
  loadBest, saveBest, COMBAT_LEVELS, getCombatLevel, FEEL_PRESETS,
  CURVE_TYPES, DEADZONE_PRESETS, EXPO_TIERS, getExpoTier,
} from './settings.js';
import { pad, BTN } from './gamepad.js';
import { initAudio, setVolume, sfx } from './audio.js';
import { WEAPONS, GunView, SCOPES, ATTACH_TIERS } from './weapons.js';
import { createWorld } from './world.js';
import { Enemies, Particles, POSE_NAMES } from './enemies.js';
import { Player, kb } from './player.js';
import { Crosshair, DamageNumbers, Menu, drawTelemetry } from './hud.js';

loadSettings();
const $ = (id) => document.getElementById(id);

// ———— 渲染器 / 场景 ————
const glCanvas = $('gl');
const renderer = new THREE.WebGLRenderer({ canvas: glCanvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.autoClear = false;
const worldScene = new THREE.Scene();
const weaponScene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, 1, 0.05, 700);
camera.rotation.order = 'YXZ';
const wcam = new THREE.PerspectiveCamera(64, 1, 0.01, 10);
weaponScene.add(new THREE.HemisphereLight(0xd8e6f5, 0x3b4048, 1.35));
const wl = new THREE.DirectionalLight(0xfff1dc, 2.45); wl.position.set(0.6, 1.1, 0.8); weaponScene.add(wl);
const wrim = new THREE.DirectionalLight(0x7ca6d8, 1.15); wrim.position.set(-0.9, 0.5, -0.7); weaponScene.add(wrim);

const world = createWorld(worldScene);
const fx = new Particles(worldScene);
const enemies = new Enemies(worldScene, world, fx);
const gun = new GunView(weaponScene);
const player = new Player(world, enemies, fx, gun);
const xhair = new Crosshair($('xhair'));
const dmgNums = new DamageNumbers($('dmg-layer'));

// ———— 游戏状态 ————
export const MODES = [
  { v: 'free', t: '自由靶场', dur: 0 },
  { v: 'wave', t: '闯关模式', dur: 0 },
  { v: 'expo100', t: '100秒打靶', dur: 100 },
  { v: 'duel', t: '对枪训练', dur: 0 },
  { v: 'track', t: '移动跟枪 60 秒', dur: 60 },
  { v: 'flick', t: '急速拉枪 60 秒', dur: 60 },
];
export const DM_MODE = { v: 'dm', t: '个人竞技', dur: 300 };
const G = {
  state: 'lobby', mode: 'free', modeSel: 'free', time: 0, left: 0, score: 0,
  menu: null, menuKind: '', resultT: 0, hintT: 0, t: 0, campaignStartTime: 0,
  expo: { score: 0, combo: 0, maxCombo: 0, comboT: 0, goldKills: 0, fever: false },
  dm: { startWeapon: 0, respawnT: 0, killer: '' },
};
const menu = new Menu($('menu-list'));

function modeDef(v) { return v === 'dm' ? DM_MODE : MODES.find(m => m.v === v); }

function toast(text, ms = 1400) {
  const el = $('toast'); el.textContent = text; el.classList.add('on');
  clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove('on'), ms);
}

function calcVerifyCode(codeChar, cleared, stopStage, kills, dmgInt, accInt, dur10, score) {
  const kA = 0x5D3F19A7, kB = 0xA8C4E271, kC = 0x397B4D55;
  const nums = [codeChar.charCodeAt(0) ^ 0x5A, cleared, stopStage, kills, dmgInt, accInt, dur10, score];
  let h1 = (0x811C9DC5 ^ kA) >>> 0;
  let h2 = (0x9E3779B9 ^ kB) >>> 0;
  for (let i = 0; i < nums.length; i++) {
    const v = ((nums[i] | 0) ^ (kC + i * 0x1F3D5B79)) >>> 0;
    h1 = Math.imul(h1 ^ v, 0x01000193) >>> 0;
    h2 = Math.imul((h2 << 7 | h2 >>> 25) ^ v, 0x85EBCA6B) >>> 0;
  }
  h1 ^= h1 >>> 16; h1 = Math.imul(h1, 0x85EBCA6B) >>> 0;
  h1 ^= h1 >>> 13; h1 = Math.imul(h1, 0xC2B2AE35) >>> 0;
  h1 ^= h1 >>> 16;
  h2 ^= h2 >>> 15; h2 = Math.imul(h2, 0x27D4EB2D) >>> 0;
  h2 ^= h2 >>> 13;
  const mix = ((h1 ^ h2) >>> 0) & 0xFFFFFF;
  return `MJ-${codeChar}-${mix.toString(16).toUpperCase().padStart(6, '0')}`;
}

function computeScore() {
  const s = player.stats;
  if (G.mode === 'dm') return s.kills;
  if (G.mode === 'expo100') return Math.round(G.expo.score);
  if (G.mode === 'wave') {
    const cleared = enemies.prep ? 0 : Math.max(0, enemies.wave - 1);
    const dmgInt = Math.round(s.damage);
    return cleared * 1000 + s.kills * 120 + Math.round(dmgInt * 0.4);
  }
  if (G.mode === 'duel') return Math.max(0, enemies.wave - 1) * 1000 + s.kills * 100;
  if (G.mode === 'flick') return s.kills * 100 + Math.round(s.damage / 2);
  return Math.round(s.damage) + s.kills * 50;
}

function pushKillfeed(info) {
  const kf = $('killfeed');
  const el = document.createElement('div');
  el.className = 'kf';
  const e = info.enemy;
  const name = (e && e.dmName) ? e.dmName : (e && e.gold) ? '金运奶娃' : (e && e.boss) ? '奶娃Boss' : (POSE_NAMES[info.pose] || '奶娃');
  const tag = info.isMelee ? '近战' : info.head ? '爆头' : '';
  el.innerHTML = `${info.killerName ? `${info.killerName} ` : ''}淘汰 ${name}${tag ? `<em>${tag}</em>` : ''}`;
  kf.prepend(el);
  while (kf.children.length > 4) kf.lastElementChild.remove();
  setTimeout(() => el.remove(), 2800);
}

// ———— 事件 ————
player.ev.onHit = (info) => {
  xhair.onHit(info);
  dmgNums.add(info, camera);
  const e = info.enemy;

  if (G.mode === 'expo100') {
    const fMul = G.expo.fever ? 1.5 : 1;
    G.expo.score += info.dealt * fMul;
    if (info.killed) {
      pushKillfeed(info);
      G.expo.combo = G.expo.comboT > 0 ? G.expo.combo + 1 : 1;
      G.expo.comboT = 4.0;
      G.expo.maxCombo = Math.max(G.expo.maxCombo, G.expo.combo);
      const comboMul = G.expo.combo >= 8 ? 1.3 : G.expo.combo >= 5 ? 1.2 : G.expo.combo >= 3 ? 1.1 : 1.0;
      const basePts = (e && e.expoPts) || 200;
      const isOneClip = !!(e && !e.multi && !info.isMelee);
      const bonus = (info.head ? 80 : 0) + (isOneClip ? 60 : 0);
      const gain = Math.round((basePts + bonus) * comboMul * fMul);
      G.expo.score += gain;
      if (e && e.gold) {
        G.expo.goldKills++;
        toast(`金运奶娃 +${gain} 分！`, 1500);
      } else if (info.streak >= 2) {
        const stNames = ['', '', '双连击！', '三连淘汰！', '四连狂潮！', '五连主宰！'];
        toast(`${stNames[Math.min(5, info.streak)]} +${gain}`, 1100);
      }
    }
    return;
  }

  if (info.killed) {
    pushKillfeed(info);
    if (G.mode === 'wave') {
      if (e && e.boss) {
        player.shield = 100; player.hp = Math.min(100, player.hp + 50);
        toast('击败 Boss！+100 甲 +50 血', 1800);
      } else {
        player.shield = Math.min(100, player.shield + 35);
      }
    } else if (G.mode === 'duel') {
      player.shield = Math.min(100, player.shield + 50);
      player.hp = Math.min(100, player.hp + 25);
    } else if (G.mode === 'dm') {
      player.shield = Math.min(100, player.shield + 45);
      player.hp = Math.min(100, player.hp + 30);
    }
    const stNames = ['', '', '双杀！', '三连淘汰！', '四连超神！', '五连主宰！'];
    if (info.streak >= 2 && !(e && e.boss)) toast(stNames[Math.min(5, info.streak)]);
    else if (G.mode === 'duel') toast('击倒 +50甲 +25血');
  }
};
player.ev.onShoot = (d) => { xhair.onShoot(d); };
player.ev.onHurt = (dmg, from) => { xhair.onHurt(from); const el = $('fx-hurt'); el.classList.add('on'); setTimeout(() => el.classList.remove('on'), 60); };
player.ev.onMelee = (info) => { xhair.onMelee(info); if (info && info.hit && info.kind === 'kick') toast('飞踢命中'); };
player.ev.onPickup = (pick) => { toast(`已装备：${pick.label}`, 1200); };
player.ev.onStartCampaign = () => {
  if (G.state !== 'play' || G.mode !== 'wave' || !enemies.prep) return;
  const wasPurePad = player.getInputAudit().status === 'pure_pad';
  const prevPadName = player.stats.padName;
  world.setLootTables(false);
  G.campaignStartTime = G.time;
  setTimeout(() => {
    if (G.state === 'play' && G.mode === 'wave' && enemies.prep) {
      player.stats = player.newStats();
      if (wasPurePad && pad.connected) {
        player.stats.padActiveT = 0.3;
        player.stats.padName = prevPadName;
      }
      world.setStartSign(false);
      enemies.startCampaign();
    }
  }, 260);
};
player.ev.onDeath = (attackerName = '') => {
  if (G.mode === 'dm') {
    player.stats.deaths = (player.stats.deaths || 0) + 1;
    G.dm.respawnT = 3.0;
    G.dm.killer = attackerName || '对手奶娃';
    pushKillfeed({ killerName: G.dm.killer, enemy: { dmName: '你' }, head: false, isMelee: false });
    $('rs-title').textContent = `被 ${G.dm.killer} 淘汰`;
    $('rs-count').textContent = '3';
    $('respawn-overlay').classList.remove('hidden');
    return;
  }
  setTimeout(() => { if (G.state === 'play') endGame('阵亡'); }, 900);
};
enemies.onDmKill = (killerName, victimName, head) => {
  if (G.state === 'play' && G.mode === 'dm') {
    pushKillfeed({ killerName, enemy: { dmName: victimName }, head, isMelee: false });
  }
};

enemies.onWave = (w, count, info) => {
  if (G.state !== 'play') return;
  if (G.mode === 'wave') {
    if (w > 1) {
      const bossClear = (w - 1) % 5 === 0;
      if (bossClear) {
        player.hp = 100; player.shield = 100;
      } else {
        player.hp = Math.min(100, player.hp + 40);
        player.shield = Math.min(100, player.shield + 50);
      }
    }
    const nm = (info && info.name) || `第 ${w} 关`;
    toast(`第 ${w} 关 · ${nm}（${count} 敌）`, info && info.isBoss ? 2400 : 1800);
    return;
  }
  const lv = getCombatLevel();
  toast(`第 ${w} 回合 · 掩体对枪（${lv.label} · ${count} 名奶娃）`, 1800);
};
enemies.onFever = () => {
  if (G.state === 'play' && G.mode === 'expo100') {
    G.expo.fever = true;
    toast('最后 25 秒 · 全场得分 ×1.5 倍！', 2200);
  }
};
enemies.onStageTimeout = () => {
  if (G.state === 'play' && G.mode === 'wave') endGame('超时');
};

// ———— 菜单构建 ————
function feelPresetItem() {
  const opts = Object.entries(FEEL_PRESETS).map(([v, p]) => ({ v, t: p.t }));
  opts.push({ v: 'custom', t: '自定义 (ALC)' });
  return {
    type: 'choice', label: '手感预设', options: opts,
    get: () => settings.alcEnabled ? 'custom' : (FEEL_PRESETS[settings.feelPreset] ? settings.feelPreset : '43_classic'),
    set: (v) => applyFeelPreset(v),
  };
}
function assistItem() {
  return { type: 'choice', label: '辅助瞄准', options: [{ v: 'console', t: '主机档' }, { v: 'pc', t: 'PC 档' }, { v: 'off', t: '关闭' }], get: () => settings.assist, set: (v) => { settings.assist = v; saveSettings(); } };
}
function combatLevelItem() {
  return {
    type: 'choice', label: '对枪强度',
    options: [
      { v: 'normal', t: COMBAT_LEVELS.normal.menuLabel },
      { v: 'hard', t: COMBAT_LEVELS.hard.menuLabel },
      { v: 'insane', t: COMBAT_LEVELS.insane.menuLabel },
    ],
    get: () => settings.combatLevel,
    set: (v) => { settings.combatLevel = v; saveSettings(); },
  };
}
function meleeStyleItem() {
  return { type: 'choice', label: '近战兵器', options: [{ v: 'blade', t: '碳纤短刃' }, { v: 'neon', t: '脉冲折刀' }, { v: 'fist', t: '战术重拳' }], get: () => settings.meleeStyle, set: (v) => { settings.meleeStyle = v; saveSettings(); } };
}
const slider = (label, key, min, max, step, fmt) => ({ type: 'slider', label, min, max, step, fmt: fmt || (v => String(v)), get: () => settings[key], set: (v) => { settings[key] = v; saveSettings(); if (key === 'volume') setVolume(v); } });
const toggle = (label, key) => ({ type: 'toggle', label, get: () => settings[key], set: (v) => { settings[key] = v; saveSettings(); } });
const pct = (v) => Math.round(v * 100) + '%';

function dmWeaponItem() {
  const opts = WEAPONS.map((w, i) => ({ v: i, t: `${i + 1} ${w.name}` }));
  return {
    type: 'choice', label: '个人竞技初始武器', options: opts,
    get: () => G.dm.startWeapon,
    set: (v) => { G.dm.startWeapon = v; },
  };
}

function lobbyItems() {
  const best = loadBest();
  return [
    { type: 'choice', label: '训练模式', options: MODES.map(m => ({ v: m.v, t: m.t })), get: () => G.modeSel, set: (v) => { G.modeSel = v; updateFoot(); } },
    feelPresetItem(),
    combatLevelItem(),
    assistItem(),
    meleeStyleItem(),
    { type: 'action', label: '开始训练', run: () => startGame(G.modeSel) },
    dmWeaponItem(),
    { type: 'action', label: '进入个人竞技（15人混战死斗 · 独立大地图）', run: () => startGame('dm') },
    { type: 'action', label: '详细调校（完整手柄 & ALC）', run: () => openMenu('settings', 'lobby') },
    { type: 'sep', label: best[G.modeSel] ? '当前训练模式最高分：' + best[G.modeSel] : '' },
  ];
}

function reopenSettingsKeepFocus(back) {
  const prev = menu.focus;
  openMenu('settings', back);
  menu.focus = Math.min(prev, menu.items.length - 1);
  menu.render();
}

function settingsItems(back) {
  const stdChoice = (label, key, options) => ({
    type: 'choice', label, options,
    get: () => settings[key],
    set: (v) => { settings[key] = v; settings.alcEnabled = false; syncAlcFromStandard(); saveSettings(); },
  });
  const items = [
    {
      type: 'choice', label: '手感预设',
      options: [...Object.entries(FEEL_PRESETS).map(([v, p]) => ({ v, t: p.t })), { v: 'custom', t: '自定义 (ALC)' }],
      get: () => settings.alcEnabled ? 'custom' : (FEEL_PRESETS[settings.feelPreset] ? settings.feelPreset : '43_classic'),
      set: (v) => { applyFeelPreset(v); reopenSettingsKeepFocus(back); },
    },
    {
      type: 'toggle', label: '高级视角调校（ALC）',
      get: () => settings.alcEnabled,
      set: (v) => {
        if (v && !settings.alcEnabled) syncAlcFromStandard();
        settings.alcEnabled = v;
        if (v) settings.feelPreset = 'custom';
        saveSettings();
        reopenSettingsKeepFocus(back);
      },
    },
  ];
  if (!settings.alcEnabled) {
    const sensOpts = Array.from({ length: 8 }, (_, i) => ({ v: i + 1, t: `${i + 1} 档` }));
    const curveOpts = Object.entries(CURVE_TYPES).map(([v, c]) => ({ v, t: c.label }));
    const dzOpts = Object.entries(DEADZONE_PRESETS).map(([v, d]) => ({ v, t: d.label }));
    items.push(
      stdChoice('腰射灵敏度', 'lookSens', sensOpts),
      stdChoice('开镜灵敏度', 'adsSens', sensOpts),
      stdChoice('响应曲线', 'curve', curveOpts),
      stdChoice('视角死区', 'lookDzPreset', dzOpts),
      stdChoice('移动死区', 'moveDzPreset', dzOpts),
    );
  } else {
    items.push(
      slider('ALC · 视角死区', 'dzLook', 0, 0.30, 0.01, pct),
      slider('ALC · 移动死区', 'dzMove', 0, 0.35, 0.01, pct),
      slider('ALC · 外圈阈值', 'outerThreshold', 0.01, 0.30, 0.01, pct),
      slider('ALC · 响应曲线', 'alcCurve', 0, 30, 1, v => v === 0 ? '0 (纯线性)' : String(v)),
      slider('ALC · 左右转向速度', 'yawSpeed', 40, 560, 10, v => v + '°/秒'),
      slider('ALC · 上下俯仰速度', 'pitchSpeed', 40, 500, 10, v => v + '°/秒'),
      slider('ALC · 额外左右加速', 'extraYaw', 0, 260, 10, v => v + '°/秒'),
      slider('ALC · 额外上下加速', 'extraPitch', 0, 260, 10, v => v + '°/秒'),
      slider('ALC · 加速提速时间', 'rampTime', 0, 1.0, 0.05, pct),
      slider('ALC · 开镜左右速度', 'adsYaw', 20, 380, 10, v => v + '°/秒'),
      slider('ALC · 开镜上下速度', 'adsPitch', 20, 300, 10, v => v + '°/秒'),
      slider('ALC · 开镜额外左右', 'adsExtraYaw', 0, 150, 10, v => v + '°/秒'),
      slider('ALC · 开镜额外上下', 'adsExtraPitch', 0, 150, 10, v => v + '°/秒'),
    );
  }
  items.push(
    assistItem(),
    combatLevelItem(),
    toggle('自动冲刺', 'autoSprint'),
    slider('视野（水平）', 'fov', 80, 120, 2, v => v + '°'),
    toggle('反转 Y 轴', 'invertY'),
    slider('震动强度', 'rumble', 0, 1, 0.1, pct),
    meleeStyleItem(),
    { type: 'choice', label: '蹲下方式', options: [{ v: 'toggle', t: '切换' }, { v: 'hold', t: '长按' }], get: () => settings.crouchMode, set: (v) => { settings.crouchMode = v; saveSettings(); } },
    slider('音量', 'volume', 0, 1, 0.1, pct),
    toggle('伤害飘字累加', 'stackDamage'),
    toggle('右上角手柄遥测', 'telemetry'),
    { type: 'action', label: '返回', run: () => openMenu(back, null) },
  );
  return items;
}

function pauseItems() {
  return [
    { type: 'action', label: '继续', run: resume },
    { type: 'action', label: '重开本轮', run: () => startGame(G.mode) },
    { type: 'action', label: '调校与设置', run: () => openMenu('settings', 'pause') },
    { type: 'action', label: '返回大厅', run: toLobby },
  ];
}
const FOOT = {
  lobby: '十字键/左摇杆：选择　A：确认　左右：修改',
  pause: '十字键/左摇杆：选择　A：确认　Start：继续',
  settings: '左右：修改数值　B：返回',
};
function updateFoot() { /* 预留 */ }

function openMenu(kind, back) {
  G.menuKind = kind;
  const titles = { lobby: ['墨将靶场', 'MOJHON XInput 手柄射击体验场 · v2.9.1'], pause: ['已暂停', modeDef(G.mode).t], settings: ['调校与设置', '所有改动即时生效并自动保存'] };
  $('scr-title').textContent = titles[kind][0]; $('scr-sub').textContent = titles[kind][1];
  $('scr-foot').textContent = FOOT[kind];
  if (kind === 'lobby') { menu.setItems(lobbyItems()); menu.onBack = null; }
  else if (kind === 'pause') { menu.setItems(pauseItems()); menu.onBack = resume; }
  else { menu.setItems(settingsItems(back || 'lobby')); menu.onBack = () => openMenu(back || 'lobby', null); }
  $('screen').classList.remove('hidden');
  $('result').classList.add('hidden');
  if (kind === 'settings') G._settingsFrom = back || 'lobby';
  $('side-text').innerHTML = legendHtml();
}
function legendHtml() {
  return '<div class="key-grid"><kbd>RT</kbd><span>射击 / 打牌开战</span><kbd>LT</kbd><span>开镜（星爆蓄能）</span><kbd>A</kbd><span>跳跃 / 空中飞踢</span><kbd>B</kbd><span>蹲下 / 滑铲</span><kbd>X</kbd><span>换弹（余弹-0.6s）/拾取</span><kbd>Y</kbd><span>切回上一把</span><kbd>LB / RB</kbd><span>上 / 下一把枪</span><kbd>L3 / R3</kbd><span>冲刺 / 近战</span><kbd>十字键↑</kbd><span>切换瞄具</span><kbd>十字键←→</kbd><span>换枪</span><kbd>十字键↓</kbd><span>刷新靶子</span><kbd>View</kbd><span>重开本轮</span><kbd>Start</kbd><span>暂停 / 调校</span></div>';
}

function startGame(mode) {
  initAudio();
  G.mode = mode; G.state = 'play'; G.time = 0; G.left = modeDef(mode).dur; G.score = 0; G.hintT = 8;
  G.campaignStartTime = 0;
  G.expo = { score: 0, combo: 0, maxCombo: 0, comboT: 0, goldKills: 0, fever: false };
  G.dm.respawnT = 0; G.dm.killer = '';
  $('respawn-overlay').classList.add('hidden');
  world.setDuelLayout(mode === 'duel');
  world.setStageCovers(false);
  world.setCampaignArena(mode === 'wave');
  world.setDeathmatchArena(mode === 'dm');
  world.setLootTables(mode === 'free' || mode === 'wave');
  world.setStartSign(mode === 'wave');
  enemies.setMode(mode);
  player.reset();
  player.allowDeadSwap = (mode === 'dm');
  player.shieldRegenCap = mode === 'wave' ? 25 : 100;
  if (mode === 'expo100') player.setPresetLoadout({ mag: 2, muzzle: 2, stock: 2 }, 0);
  else if (mode === 'duel') player.setPresetLoadout({ mag: 2, muzzle: 1, stock: 1 }, 0);
  else if (mode === 'dm') {
    player.setPresetLoadout({ mag: 2, muzzle: 2, stock: 2 }, 0);
    player.switchTo(G.dm.startWeapon || 0);
    const sp = enemies.pickSafeSpawnForPlayer(player);
    player.respawnAt(sp.x, sp.z, sp.yaw);
  }
  dmgNums.clear(); $('killfeed').innerHTML = '';
  $('pickup-prompt').classList.add('hidden');
  $('combo-badge').classList.add('hidden');
  $('hud-timer').classList.remove('fever');
  $('screen').classList.add('hidden'); $('result').classList.add('hidden'); $('hud').classList.remove('hidden');
  document.body.classList.add('playing');
  $('hud-mode').textContent = mode === 'duel' ? `${modeDef(mode).t} · ${getCombatLevel().label}` : modeDef(mode).t;
  if (mode === 'wave') toast('两侧挑配件或打爆金箱，射击前方橙牌开第 1 关！', 2800);
  else if (mode === 'expo100') toast('100 秒展会打靶开始！最后 25 秒 1.5 倍得分！', 2200);
  else if (mode === 'dm') toast('个人竞技开战！15 人大地图混战 · 1~5 / LB RB 随时自由换枪！', 2600);
  sfx.uiOk();
}
function toLobby() {
  G.state = 'lobby';
  G.dm.respawnT = 0; $('respawn-overlay').classList.add('hidden');
  world.setDeathmatchArena(false);
  world.setDuelLayout(false); world.setStageCovers(false); world.setCampaignArena(false);
  world.setLootTables(false); world.setStartSign(false);
  enemies.setMode('free'); player.reset(); dmgNums.clear(); $('killfeed').innerHTML = '';
  $('hud').classList.add('hidden'); document.body.classList.remove('playing');
  if (document.pointerLockElement) document.exitPointerLock();
  openMenu('lobby');
}
function pause() {
  if (G.state !== 'play') return;
  G.state = 'pause'; document.body.classList.remove('playing');
  if (document.pointerLockElement) document.exitPointerLock();
  openMenu('pause');
}
function resume() {
  G.state = 'play'; $('screen').classList.add('hidden'); document.body.classList.add('playing');
}
function endGame(reason) {
  if (G.state !== 'play') return;
  G.dm.respawnT = 0; $('respawn-overlay').classList.add('hidden');
  G.state = 'result'; G.resultT = 0; G.score = computeScore();
  const isBest = saveBest(G.mode, G.score);
  const s = player.stats, acc = s.shots ? Math.round(s.hits / s.shots * 100) : 0;
  const dur = Math.max(1, G.mode === 'wave' ? (G.time - G.campaignStartTime) : G.time);
  const audit = player.getInputAudit();
  const lvLabel = G.mode === 'duel' ? ` · ${getCombatLevel().label}` : '';
  const verb = reason === '阵亡' ? '阵亡 · ' : reason === '超时' ? '冲榜结束 · ' : '挑战结束 · ';
  $('res-title').textContent = verb + modeDef(G.mode).t + lvLabel;

  let bodyHtml = `<div class="audit-banner ${audit.cls}"><span class="a-tag">${audit.label}</span><span class="a-sub">${audit.detail}</span></div>`;
  if (G.mode === 'expo100') {
    const tier = getExpoTier(G.score);
    bodyHtml += `<div class="grade-banner" style="border-color:${tier.color}"><span class="g-title" style="color:${tier.color}">展会评定 · ${tier.title}</span><span class="g-tag" style="color:${tier.color}">${tier.grade} 级</span></div>`;
  }
  bodyHtml += `<div class="big"><span>得分${isBest ? '（新纪录）' : ''}</span><b>${G.score}</b></div>`;
  if (G.mode === 'wave') {
    const cleared = enemies.prep ? 0 : Math.max(0, enemies.wave - 1);
    const dmgInt = Math.round(s.damage);
    const dur10 = Math.max(10, Math.round(dur * 10));
    const vcode = calcVerifyCode(audit.code, cleared, enemies.wave, s.kills, dmgInt, acc, dur10, G.score);
    bodyHtml +=
      `<div><span>已通关数</span><b>${cleared} 关</b></div><div><span>止步关卡</span><b>第 ${enemies.wave} 关</b></div>` +
      `<div><span>击倒</span><b>${s.kills}</b></div><div><span>用时</span><b>${(dur10 / 10).toFixed(1)} 秒</b></div>` +
      `<div><span>造成伤害</span><b>${dmgInt}</b></div><div><span>命中率</span><b>${acc}%</b></div>` +
      `<div class="verify-code">官号活动校验码：<b>${vcode}</b></div>`;
    $('res-foot').textContent = 'A 再来一局　B 返回大厅（完整截图即可参加官号活动）';
  } else if (G.mode === 'expo100') {
    bodyHtml +=
      `<div><span>击倒靶数</span><b>${s.kills}</b></div><div><span>金运奶娃</span><b>${G.expo.goldKills} 只</b></div>` +
      `<div><span>最高连击</span><b>${G.expo.maxCombo} 连击</b></div><div><span>爆头</span><b>${s.heads}</b></div>` +
      `<div><span>造成伤害</span><b>${Math.round(s.damage)}</b></div><div><span>命中率</span><b>${acc}%</b></div>`;
    $('res-foot').textContent = 'A / View 立刻换下一位　B 返回大厅';
  } else if (G.mode === 'dm') {
    const lb = enemies.getDmLeaderboard(s.kills, s.deaths || 0);
    const kd = (s.deaths || 0) > 0 ? (s.kills / s.deaths).toFixed(2) : String(s.kills);
    const top5 = lb.board.slice(0, 5).map((r, idx) => `#${idx + 1} ${r.name} (${r.kills}杀/${r.deaths}死)`).join(' · ');
    bodyHtml +=
      `<div><span>最终排名</span><b>第 ${lb.rank} / ${lb.total} 名</b></div><div><span>淘汰 / 阵亡</span><b>${s.kills} / ${s.deaths || 0}</b></div>` +
      `<div><span>K/D 战损比</span><b>${kd}</b></div><div><span>爆头</span><b>${s.heads}</b></div>` +
      `<div><span>造成伤害</span><b>${Math.round(s.damage)}</b></div><div><span>命中率</span><b>${acc}%</b></div>` +
      `<div class="verify-code">前五战绩：<b>${top5}</b></div>`;
    $('res-foot').textContent = 'A 再来一局个人竞技　B 返回大厅';
  } else {
    bodyHtml +=
      `<div><span>造成伤害</span><b>${Math.round(s.damage)}</b></div><div><span>每秒伤害</span><b>${(s.damage / dur).toFixed(1)}</b></div>` +
      `<div><span>击倒</span><b>${s.kills}</b></div><div><span>一梭子击倒</span><b>${s.oneClips}</b></div>` +
      `<div><span>命中率</span><b>${acc}%</b></div><div><span>爆头</span><b>${s.heads}</b></div>` +
      (G.mode === 'duel' ? `<div><span>到达波次</span><b>${enemies.wave}</b></div><div><span>对抗强度</span><b>${getCombatLevel().label}</b></div>` : '');
    $('res-foot').textContent = 'A 再来一局　B 返回大厅';
  }
  $('res-body').innerHTML = bodyHtml;
  $('result').classList.remove('hidden'); $('hud').classList.add('hidden');
  document.body.classList.remove('playing');
  if (document.pointerLockElement) document.exitPointerLock();
  sfx.end();
}

// ———— 输入事件 ————
addEventListener('keydown', (e) => {
  if (['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  if (!e.repeat) { kb.pressed.add(e.code); }
  kb.keys.add(e.code); kb.lastActive = performance.now(); initAudio();
  if (e.code === 'Escape' && G.state === 'play') pause();
  else if ((e.code === 'KeyP' || e.code === 'Tab') && G.state === 'play') pause();
});
addEventListener('keyup', (e) => { kb.keys.delete(e.code); });
addEventListener('mousedown', (e) => {
  kb.mb[e.button] = true; initAudio();
  if (G.state === 'play') { kb.lastActive = performance.now(); if (!document.pointerLockElement && glCanvas.requestPointerLock) { try { const p = glCanvas.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (err) {} } }
});
addEventListener('mouseup', (e) => { kb.mb[e.button] = false; });
addEventListener('contextmenu', (e) => e.preventDefault());
addEventListener('mousemove', (e) => { if (document.pointerLockElement) { kb.mdx += e.movementX; kb.mdy += e.movementY; kb.lastActive = performance.now(); } });
addEventListener('wheel', (e) => { if (G.state === 'play') kb.wheel = Math.sign(e.deltaY); }, { passive: true });
document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && G.state === 'play' && player.device === 'kb') pause(); });
addEventListener('blur', () => { kb.keys.clear(); kb.mb = [false, false, false]; if (G.state === 'play') pause(); });
addEventListener('gamepadconnected', () => { initAudio(); });
function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; wcam.aspect = w / h; camera.updateProjectionMatrix(); wcam.updateProjectionMatrix();
  xhair.resize();
}
addEventListener('resize', resize); resize();

// ———— 主更新 ————
function updateHud() {
  const s = player.stats, d = player.def;
  const set = (id, v) => { const el = $(id); const t = String(v); if (el.textContent !== t) el.textContent = t; };
  set('st-kills', s.kills); set('st-acc', (s.shots ? Math.round(s.hits / s.shots * 100) : 0) + '%'); set('st-head', s.heads); set('st-oneclip', s.oneClips);
  const audit = player.getInputAudit();
  const devEl = $('st-dev');
  if (devEl) {
    if (devEl.textContent !== audit.short) devEl.textContent = audit.short;
    devEl.className = audit.cls;
  }
  set('hud-score', computeScore());
  if (G.mode === 'dm') { const lb = enemies.getDmLeaderboard(s.kills, s.deaths || 0); set('hud-mode', `个人竞技 · 第 ${lb.rank}/${lb.total} 名`); }

  const timerEl = $('hud-timer');
  const waveUrgent = G.mode === 'wave' && !enemies.prep && enemies.stageTimeLeft > 0 && enemies.stageTimeLeft <= 10;
  timerEl.classList.toggle('fever', (G.mode === 'expo100' && G.expo.fever) || waveUrgent);
  if (G.left > 0 || modeDef(G.mode).dur) set('hud-timer', Math.ceil(G.left) + ' 秒');
  else if (G.mode === 'duel') set('hud-timer', '第 ' + enemies.wave + ' 回合');
  else if (G.mode === 'wave') set('hud-timer', enemies.prep ? '整备中' : `第 ${enemies.wave} 关 · ${Math.ceil(enemies.stageTimeLeft)}s`);
  else set('hud-timer', '∞');

  const cb = $('combo-badge');
  if (G.mode === 'expo100' && (G.expo.fever || G.expo.combo >= 2)) {
    cb.classList.remove('hidden');
    cb.classList.toggle('fever', G.expo.fever);
    const parts = [];
    if (G.expo.fever) parts.push('冲刺 ×1.5 倍');
    if (G.expo.combo >= 2) parts.push(`${G.expo.combo} 连击`);
    cb.textContent = parts.join(' · ');
  } else cb.classList.add('hidden');

  set('hp-text', Math.ceil(player.hp)); set('sh-text', Math.ceil(player.shield));
  $('hp-bar').style.width = player.hp + '%';
  const segs = $('sh-segs').children; for (let i = 0; i < 4; i++) segs[i].style.setProperty('--f', Math.max(0, Math.min(1, (player.shield - i * 25) / 25)) * 100 + '%');

  const slots = $('wp-slots'); if (slots.dataset.cur !== String(player.weapon)) { slots.dataset.cur = String(player.weapon); const labels = ['迅影', '疾风', '重锤', '左轮', '星爆']; slots.innerHTML = WEAPONS.map((w, i) => `<span class="${i === player.weapon ? 'cur' : ''}">${i + 1} ${labels[i] || w.short}</span>`).join(''); }
  const maxMag = player.getMag();
  set('wp-name', d.name);
  const ammoEl = $('wp-ammo'); const am = player.ammo[player.weapon];
  ammoEl.innerHTML = `<b>${am}</b><span>/ ${maxMag}</span>`; ammoEl.classList.toggle('low', am <= Math.ceil(maxMag * 0.25));
  const rText = player.reloading ? (player.tacticalReload ? '　战术换弹 -0.6s' : '　换弹中') : '';
  set('wp-sub', SCOPES[player.scope].name + rText + (d.id === 'g9' && player.choke >= 1 ? '　已蓄能' : ''));
  const rlBar = $('rl-bar');
  rlBar.style.width = player.reloading ? Math.min(100, player.reloadT / player.reloadTotal * 100) + '%' : '0%';
  rlBar.classList.toggle('tactical', !!(player.reloading && player.tacticalReload));

  const attEl = $('wp-attach');
  const sc = SCOPES[player.scope];
  attEl.innerHTML =
    `<span class="t${player.attach.mag}">弹匣:${ATTACH_TIERS[player.attach.mag].short}</span>` +
    `<span class="t${player.attach.muzzle}">枪口:${ATTACH_TIERS[player.attach.muzzle].short}</span>` +
    `<span class="t${player.attach.stock}">枪托:${ATTACH_TIERS[player.attach.stock].short}</span>` +
    `<span class="t${sc.tier || 1}">${sc.short}</span>`;

  const pkEl = $('pickup-prompt');
  if (player.nearPickup) {
    pkEl.classList.remove('hidden');
    pkEl.textContent = `按 X / R 拾取（或直接开枪击中）：${player.nearPickup.label}`;
  } else pkEl.classList.add('hidden');

  const hint = $('hud-hint');
  if (G.hintT > 0) {
    hint.style.display = 'block';
    hint.textContent = (G.mode === 'wave' && enemies.prep)
      ? '先往两侧捡/射配件，再开枪打倒正前方「开始闯关」靶牌！'
      : G.mode === 'dm' ? '15人混战死斗 · 1~5 / LB RB 随时自由选枪 · 阵亡 3 秒后于安全点复活'
      : 'RT 射击　LT 开镜　LB/RB 切枪　X 战术换弹(-0.6s)　R3 近战';
  } else hint.style.display = 'none';
}

function setCamera() {
  $('telemetry').style.display = (G.state === 'play' && settings.telemetry) ? 'block' : 'none';
  const aspect = innerWidth / innerHeight;
  const tanH = Math.tan(settings.fov * Math.PI / 360);
  const f = G.state === 'lobby' ? 1 : player.fovFactor();
  camera.fov = 2 * Math.atan(tanH / aspect * f) * 180 / Math.PI;
  camera.updateProjectionMatrix();
}

let last = performance.now();
function frame(dtRaw, skipRender = false) {
  const dt = Math.min(Math.max(dtRaw, 0.0001), 0.05);
  G.t += dt;
  pad.update();
  if (pad.anyPressed) initAudio();

  const badge = $('pad-badge');
  const want = pad.connected ? '手柄已连接 · ' + (pad.standard ? 'XInput 标准映射' : '非标准映射') + ' · ' + pad.id.slice(0, 28) : '未检测到手柄，请按任意键唤醒';
  if (badge.textContent !== want) { badge.textContent = want; badge.className = 'badge ' + (pad.connected ? 'on' : 'off'); }

  if (G.state === 'play') {
    if (pad.pressed[BTN.START]) pause();
    else {
      const I = player.readIntent();
      if (pad.pressed[BTN.BACK] || kb.pressed.has('KeyT')) { startGame(G.mode); }
      else {
        if (pad.pressed[BTN.DOWN] || kb.pressed.has('KeyG')) {
          if (G.mode === 'wave') startGame('wave');
          else { enemies.setMode(G.mode); toast('靶子已刷新'); }
        }
        G.time += dt; G.hintT = Math.max(0, G.hintT - dt);
        if (G.mode === 'dm' && !player.alive && G.dm.respawnT > 0) {
          G.dm.respawnT = Math.max(0, G.dm.respawnT - dt);
          $('rs-count').textContent = String(Math.max(1, Math.ceil(G.dm.respawnT)));
          if (G.dm.respawnT <= 0) {
            const sp = enemies.pickSafeSpawnForPlayer(player);
            player.respawnAt(sp.x, sp.z, sp.yaw);
            $('respawn-overlay').classList.add('hidden');
            sfx.pickup(2);
            toast('已复活于周围无人的安全区域！', 1400);
          }
        }
        if (G.expo.comboT > 0) { G.expo.comboT = Math.max(0, G.expo.comboT - dt); if (G.expo.comboT <= 0) G.expo.combo = 0; }
        const eDt = player.hitstopT > 0 ? dt * 0.12 : dt;
        player.update(dt, I);
        world.update(eDt, G.t);
        enemies.update(eDt, player);
        fx.update(eDt, camera.quaternion);
        const lim = modeDef(G.mode).dur;
        if (lim) { G.left = Math.max(0, lim - G.time); if (G.left <= 0) endGame('时间到'); }
      }
    }
  } else {
    if (G.state === 'lobby' || G.state === 'pause') menu.update(dt);
    if (G.state === 'pause' && pad.pressed[BTN.START]) resume();
    if (G.state === 'lobby') { world.update(dt, G.t); enemies.update(dt, player); fx.update(dt); }
    if (G.state === 'result') {
      G.resultT += dt;
      if (G.resultT > 0.6) {
        if (pad.pressed[BTN.A] || pad.pressed[BTN.BACK] || kb.pressed.has('Enter')) startGame(G.mode);
        else if (pad.pressed[BTN.B] || kb.pressed.has('Backspace') || kb.pressed.has('Escape')) toLobby();
      }
      world.update(dt, G.t); enemies.update(dt, player); fx.update(dt);
    }
  }

  if (G.state === 'lobby' || G.state === 'result') {
    const a = G.t * 0.12;
    camera.position.set(Math.sin(a) * 9, 3.4 + Math.sin(a * 1.7) * 0.6, 6 + Math.cos(a) * 3);
    camera.lookAt(Math.sin(a * 0.7) * 6, 1.3, -26);
  } else {
    camera.position.copy(player.camPos);
    camera.quaternion.copy(player.camQuat);
  }
  setCamera();

  // 枪模与近战兵器
  const showGun = (G.state === 'play' || G.state === 'pause') && player.alive;
  gun.setVisible(showGun);
  if (showGun && G.state === 'play') {
    gun.update(dt, {
      ads: player.ads,
      sprint: player.sprinting,
      slide: player.sliding,
      strafe: player.strafeNorm,
      landDip: player.landDip,
      speed: player.moveSpeed,
      grounded: player.grounded,
      reloadP: player.reloading ? player.reloadT / player.reloadTotal : -1,
      reloadTactical: player.tacticalReload,
      lookX: pad.rx * 60 + (kb.mdx),
      lookY: pad.ry * 60 + kb.mdy,
      choke: player.choke,
    });
  }

  if (skipRender) { kb.pressed.clear(); kb.mdx = 0; kb.mdy = 0; kb.wheel = 0; return; }
  renderer.clear();
  renderer.render(worldScene, camera);
  if (showGun) { renderer.clearDepth(); renderer.render(weaponScene, wcam); }

  // HUD
  if (G.state === 'play') {
    updateHud();
    xhair.draw(dt, player, true, player.def);
    dmgNums.update(dt, camera);
    if (settings.telemetry) drawTelemetry($('tele'), player.assistOn && !!player.assistTarget);
  } else {
    xhair.draw(dt, player, false, player.def);
    if (G.state === 'lobby' || G.state === 'pause') drawTelemetry($('tele2'), false);
  }

  kb.pressed.clear(); kb.mdx = 0; kb.mdy = 0; kb.wheel = 0;
}

function loop(now) {
  const dt = (now - last) / 1000; last = now;
  frame(dt);
  requestAnimationFrame(loop);
}

// 启动
enemies.setMode('free');
openMenu('lobby');
requestAnimationFrame((t) => { last = t; loop(t); });
