// 武器数据、后坐力表、倍镜手感补偿、高精度战术第一人称枪模（5 枪独立结构）与阻尼弹簧抖动/三段换弹动画
import * as THREE from 'three';

// 后坐力：每发 [水平度, 垂直度]（水平正=向右），按发序循环
function pat(n, f) { const a = []; for (let i = 0; i < n; i++) a.push(f(i)); return a; }

export const WEAPONS = [
  {
    id: 'm4', name: 'M4-迅影 突击步枪', short: '迅影', kind: 'ar', rpm: 810, mag: 28, auto: true,
    dmg: 14, head: 25, pellets: 1, hipSpread: 1.1, adsSpread: 0.12, reload: 2.0, range: 220,
    recoil: pat(28, i => [i < 8 ? 0.10 + i * 0.01 : (i < 18 ? 0.22 : -0.2), 0.55 - Math.min(i, 14) * 0.012]),
    camKick: 0.70, camShake: 0.0115, fovPunch: 0.0128, recoilRecover: 0.58, rumble: [0.28, 0.40, 28, 1],
    color: 0x2e3b4a, accent: 0xF55B00, len: 0.62, optic: 'dot',
  },
  {
    id: 's9', name: 'S9-疾风 冲锋枪', short: '疾风', kind: 'smg', rpm: 1080, mag: 24, auto: true,
    dmg: 11, head: 17, pellets: 1, hipSpread: 1.5, adsSpread: 0.2, reload: 1.9, range: 160,
    recoil: pat(24, i => [Math.sin(i * 1.9) * 0.1, 0.42 + (i < 6 ? i * 0.02 : 0.1)]),
    camKick: 0.52, camShake: 0.0085, fovPunch: 0.0095, recoilRecover: 0.52, rumble: [0.20, 0.40, 22, 1],
    color: 0x3b3530, accent: 0xffb830, len: 0.50, optic: 'dot',
  },
  {
    id: 'ak', name: 'AK-重锤 重型步枪', short: '重锤', kind: 'ar', rpm: 600, mag: 25, auto: true,
    dmg: 18, head: 32, pellets: 1, hipSpread: 1.2, adsSpread: 0.1, reload: 2.7, range: 240,
    recoil: pat(25, i => [(Math.floor(i / 3) % 2 === 0 ? 1 : -1) * (0.16 + (i % 3) * 0.06), 0.62 - Math.min(i, 12) * 0.014]),
    camKick: 0.98, camShake: 0.016, fovPunch: 0.018, recoilRecover: 0.56, rumble: [0.40, 0.38, 34, 1],
    color: 0x4a3129, accent: 0x38bdf8, len: 0.68, optic: 'dot',
  },
  {
    id: 'v8', name: 'V8-穿甲 左轮手枪', short: '左轮', kind: 'pistol', rpm: 165, mag: 8, auto: false,
    dmg: 45, head: 86, pellets: 1, hipSpread: 1.8, adsSpread: 0.02, reload: 2.1, range: 300,
    recoil: pat(8, i => [(i % 2 ? -0.18 : 0.18), 2.35]),
    camKick: 2.08, camShake: 0.027, fovPunch: 0.029, recoilRecover: 0.88, rumble: [0.70, 0.56, 62, 2],
    color: 0x2d433e, accent: 0xff4d4d, len: 0.36, optic: 'iron',
  },
  {
    id: 'g9', name: 'G9-星爆 蓄能霰弹枪', short: '星爆', kind: 'shotgun', rpm: 68, mag: 5, auto: false,
    dmg: 11, head: 14, pellets: 9, hipSpread: 4.2, adsSpread: 2.6, reload: 2.2, range: 60, choke: 1.2,
    recoil: pat(5, i => [(i % 2 ? -0.3 : 0.3), 3.1]),
    camKick: 2.68, camShake: 0.037, fovPunch: 0.039, recoilRecover: 0.90, rumble: [0.92, 0.70, 105, 2],
    color: 0x3b2c46, accent: 0xffd23a, len: 0.58, optic: 'iron',
  },
];

// 瞄具倍率（世界 FOV 由 player 计算；sensMul 为等屏距开镜转速补偿）
export const SCOPES = [
  { name: '1x 红点镜', short: '1x红点', mul: 0.72, sensMul: 1.00, tier: 1 },
  { name: '2x 战术镜', short: '2x战术', mul: 0.50, sensMul: 0.72, tier: 2 },
  { name: '3x 中距镜', short: '3x中距', mul: 0.34, sensMul: 0.52, tier: 3 },
  { name: '1x 热感红框镜', short: '1x热感', mul: 0.72, sensMul: 1.00, tier: 4, threat: true },
];

// 四大配件品级（0 白板 -> 4 金配）
export const ATTACH_TIERS = [
  { name: '白板',   short: '无', color: '#94a3b8', hex: 0x94a3b8 },
  { name: '1级·白', short: '白', color: '#cbd5e1', hex: 0xe2e8f0 },
  { name: '2级·蓝', short: '蓝', color: '#3b82f6', hex: 0x3b82f6 },
  { name: '3级·紫', short: '紫', color: '#a855f7', hex: 0xa855f7 },
  { name: '4级·金', short: '金', color: '#f59e0b', hex: 0xf59e0b },
];

export const MAG_TABLE = {
  m4: [28, 32, 36, 40, 40],
  s9: [24, 28, 32, 36, 36],
  ak: [25, 29, 33, 37, 37],
  v8: [8,  10, 12, 14, 14],
  g9: [5,  6,  7,  8,  8],
};

export const MUZZLE_RECOIL = [1.0, 0.88, 0.78, 0.68, 0.60];
export const MUZZLE_SPREAD = [1.0, 0.85, 0.75, 0.65, 0.55];
export const STOCK_SWAP   = [1.0, 0.85, 0.75, 0.65, 0.58];
export const STOCK_RELOAD = [1.0, 0.94, 0.88, 0.82, 0.76];
export const STOCK_ADS    = [1.0, 1.15, 1.25, 1.35, 1.45];

let GUN_BUMP = null;
function getGunBump() {
  if (GUN_BUMP) return GUN_BUMP;
  const c = document.createElement('canvas'); c.width = 128; c.height = 128;
  const x = c.getContext('2d');
  x.fillStyle = '#808080'; x.fillRect(0, 0, 128, 128);
  // 拉丝枪钢细纹
  for (let i = 0; i < 600; i++) {
    const v = 108 + Math.floor(Math.random() * 40);
    x.fillStyle = `rgb(${v},${v},${v})`;
    x.fillRect(Math.random() * 128, Math.random() * 128, 10 + Math.random() * 24, 1);
  }
  GUN_BUMP = new THREE.CanvasTexture(c);
  GUN_BUMP.wrapS = GUN_BUMP.wrapT = THREE.RepeatWrapping;
  GUN_BUMP.repeat.set(2, 2);
  return GUN_BUMP;
}

const matCache = {};
function mat(color, opts = {}) {
  const k = color + JSON.stringify(opts);
  if (!matCache[k]) {
    const useBump = opts.bump !== false && !opts.map;
    const cleanOpts = { ...opts };
    delete cleanOpts.bump;
    matCache[k] = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.40,
      metalness: 0.62,
      ...(useBump ? { bumpMap: getGunBump(), bumpScale: 0.004 } : {}),
      ...cleanOpts,
    });
  }
  return matCache[k];
}
function box(w, h, d, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  o.position.set(x, y, z);
  if (rx || ry || rz) o.rotation.set(rx, ry, rz);
  return o;
}
function cyl(r, len, m, x = 0, y = 0, z = 0, seg = 14) {
  const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), m);
  o.rotation.x = Math.PI / 2; o.position.set(x, y, z); return o;
}

let PAW_TEX = null;
function getPawTex() {
  if (PAW_TEX) return PAW_TEX;
  const c = document.createElement('canvas'); c.width = 64; c.height = 256;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0.00, '#4a4138');
  g.addColorStop(0.28, '#7d6c56');
  g.addColorStop(0.58, '#edb842');
  g.addColorStop(1.00, '#f9d458');
  x.fillStyle = g; x.fillRect(0, 0, 64, 256);
  PAW_TEX = new THREE.CanvasTexture(c);
  PAW_TEX.colorSpace = THREE.SRGBColorSpace;
  return PAW_TEX;
}

/**
 * 构造比例自然的奶娃战术持枪手爪（圆润前臂 + 深灰战术护腕 + 立体抓握肉掌与手指）
 * 告别细长棍子感，贴合握把与护木自然托举
 */
function buildNaiwaArm(palmPos, armDir, isLeft) {
  const g = new THREE.Group();
  const armMat = mat(0xffffff, { map: getPawTex(), roughness: 0.66, metalness: 0, emissive: 0x4d3a12, emissiveIntensity: 0.18, bump: false });
  const cuffMat = mat(0x23272e, { roughness: 0.72, metalness: 0.15 });
  const cuffTrim = mat(0xd96b1f, { roughness: 0.5, metalness: 0.2, bump: false });
  const pawMat = mat(0x4a4036, { roughness: 0.78, metalness: 0.04, bump: false });

  const p = new THREE.Vector3(...palmPos);
  const d = new THREE.Vector3(...armDir);
  const len = d.length();
  const dirN = d.clone().normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirN);

  // 圆润有肉感的前臂（Lathe 柔化轮廓，不再是直筒棍子）
  const profile = [
    new THREE.Vector2(0.024, 0.0),
    new THREE.Vector2(0.031, len * 0.18),
    new THREE.Vector2(0.038, len * 0.52),
    new THREE.Vector2(0.045, len * 0.88),
    new THREE.Vector2(0.047, len),
  ];
  const armGeo = new THREE.LatheGeometry(profile, 16);
  const arm = new THREE.Mesh(armGeo, armMat);
  arm.position.copy(p);
  arm.quaternion.copy(q);
  g.add(arm);

  // 战术护腕套环（让手腕与手臂过渡自然有层次，像专业 FPS 战术手套）
  const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.032, 0.052, 16), cuffMat);
  cuff.position.copy(p).addScaledVector(dirN, 0.042);
  cuff.quaternion.copy(q);
  g.add(cuff);
  const trim = new THREE.Mesh(new THREE.CylinderGeometry(0.0355, 0.0355, 0.009, 16), cuffTrim);
  trim.position.copy(p).addScaledVector(dirN, 0.064);
  trim.quaternion.copy(q);
  g.add(trim);

  // 贴合枪身的圆润手掌
  const palm = new THREE.Mesh(new THREE.SphereGeometry(0.033, 14, 12), pawMat);
  palm.scale.set(0.95, 1.02, 1.18);
  palm.position.copy(p);
  g.add(palm);

  // 环抱握持手指 + 大拇指
  const sx = isLeft ? 1 : -1;
  for (let i = -1; i <= 1; i++) {
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.013, 10, 8), pawMat);
    f.scale.set(0.9, 0.88, 1.65);
    f.position.set(p.x + sx * 0.023, p.y + i * 0.013, p.z - 0.016);
    g.add(f);
  }
  const thumb = new THREE.Mesh(new THREE.SphereGeometry(0.013, 10, 8), pawMat);
  thumb.scale.set(0.95, 1.35, 1.0);
  thumb.position.set(p.x + sx * 0.016, p.y + 0.025, p.z - 0.008);
  g.add(thumb);
  return g;
}

/** 构造高精度战术全息红点镜（带倒角护罩、调节旋钮、导轨卡座、淡蓝抗反射镜片与中心红点） */
function buildHoloSight(g, L, dark, steel, bodyMat) {
  const sz = -L * 0.22;
  // 导轨快拆底座 + 螺丝
  g.add(box(0.040, 0.010, 0.088, dark, 0, 0.042, sz));
  g.add(cyl(0.0045, 0.044, steel, 0, 0.042, sz + 0.022, 8));
  g.add(cyl(0.0045, 0.044, steel, 0, 0.042, sz - 0.022, 8));
  // 下托架斜坡
  g.add(box(0.038, 0.008, 0.064, bodyMat, 0, 0.049, sz));
  // 纤细高强度倒角护框（开镜视野通透）
  const fz = sz - 0.016;
  const fThick = 0.0034;
  g.add(box(fThick, 0.044, 0.016, dark, -0.022, 0.072, fz));
  g.add(box(fThick, 0.044, 0.016, dark,  0.022, 0.072, fz));
  g.add(box(0.046, fThick, 0.018, dark, 0, 0.094, fz));
  // 外层战术防撞加强耳
  g.add(box(0.0045, 0.026, 0.024, steel, -0.025, 0.064, fz + 0.002));
  g.add(box(0.0045, 0.026, 0.024, steel,  0.025, 0.064, fz + 0.002));
  // 右侧归零旋钮
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.0065, 0.0065, 0.008, 10), steel);
  knob.rotation.z = Math.PI / 2;
  knob.position.set(0.028, 0.056, sz + 0.010);
  g.add(knob);
  // 淡青镀膜镜片
  const lens = new THREE.Mesh(new THREE.PlaneGeometry(0.041, 0.042), new THREE.MeshBasicMaterial({ color: 0x8be4ff, transparent: true, opacity: 0.11, depthTest: false }));
  lens.position.set(0, 0.072, fz); lens.renderOrder = 9; g.add(lens);
  // 中心发光红点 + 极细战术外圈
  const dot = new THREE.Mesh(new THREE.CircleGeometry(0.0026, 12), new THREE.MeshBasicMaterial({ color: 0xff2626, depthTest: false }));
  dot.position.set(0, 0.072, fz - 0.008); dot.renderOrder = 10; g.add(dot);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.0082, 0.0092, 20), new THREE.MeshBasicMaterial({ color: 0xff3b30, transparent: true, opacity: 0.55, depthTest: false }));
  ring.position.set(0, 0.072, fz - 0.008); ring.renderOrder = 10; g.add(ring);
  g.userData.dot = dot;
  return 0.072;
}

export function buildGunModel(def) {
  const g = new THREE.Group();
  const body = mat(def.color, { roughness: 0.44, metalness: 0.46 });
  const dark = mat(0x1b1f25, { roughness: 0.36, metalness: 0.72 });
  const polymer = mat(0x23272d, { roughness: 0.74, metalness: 0.16 });
  const steel = mat(0x5b6470, { roughness: 0.28, metalness: 0.84 });
  const brass = mat(0xc49a45, { roughness: 0.32, metalness: 0.80 });
  const acc = mat(def.accent, { emissive: def.accent, emissiveIntensity: 0.55, roughness: 0.32, metalness: 0.3, bump: false });
  const L = def.len;

  let magMesh = null;
  let sightY = 0.072;

  if (def.id === 'v8') {
    // —— V8-穿甲重型左轮手炮：6 孔旋转弹巢 + 散热肋枪管 + 击锤 + 光纤机械瞄具 ——
    g.add(box(0.042, 0.056, 0.17, body, 0, -0.006, -0.09));
    g.add(box(0.036, 0.016, 0.24, dark, 0, 0.032, -0.17));
    // 6 孔转轮弹巢
    const cylGrp = new THREE.Group();
    cylGrp.position.set(0, 0.002, -0.11);
    cylGrp.add(cyl(0.027, 0.068, steel, 0, 0, 0, 14));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      cylGrp.add(cyl(0.0075, 0.070, dark, Math.cos(a) * 0.017, Math.sin(a) * 0.017, 0, 8));
    }
    g.add(cylGrp);
    // 重型带散热肋枪管 + 枪口制退器
    g.add(box(0.028, 0.044, 0.22, body, 0, 0.012, -0.26));
    g.add(cyl(0.013, 0.23, dark, 0, 0.020, -0.26));
    g.add(cyl(0.019, 0.045, steel, 0, 0.020, -0.37));
    for (let i = 0; i < 3; i++) g.add(box(0.031, 0.009, 0.018, dark, 0, 0.032, -0.20 - i * 0.045));
    // 后置击锤与战术光纤瞄具
    g.add(box(0.010, 0.022, 0.018, steel, 0, 0.032, -0.005, -0.45));
    g.add(box(0.026, 0.008, 0.008, dark, 0, 0.046, -0.04));
    // 绿色后准星点 + 红色前准星光纤
    g.add(box(0.004, 0.004, 0.004, new THREE.MeshBasicMaterial({ color: 0x22c55e }), -0.009, 0.050, -0.038));
    g.add(box(0.004, 0.004, 0.004, new THREE.MeshBasicMaterial({ color: 0x22c55e }),  0.009, 0.050, -0.038));
    g.add(box(0.005, 0.016, 0.010, dark, 0, 0.048, -0.35));
    g.add(box(0.004, 0.006, 0.006, new THREE.MeshBasicMaterial({ color: 0xff3b30 }), 0, 0.055, -0.35));
    sightY = 0.055;
    // 人体工学包胶握把 + 护弓
    const grip = box(0.038, 0.135, 0.052, polymer, 0, -0.095, -0.02, 0.32);
    g.add(grip);
    g.add(box(0.040, 0.09, 0.008, acc, 0, -0.095, 0.005, 0.32));
    g.add(box(0.012, 0.006, 0.055, dark, 0, -0.045, -0.075));
  } else if (def.id === 'g9') {
    // —— G9-星爆 蓄能重霰弹：双轨散热护罩 + 下挂管状弹仓 + 两侧金能蓄能条 + 鬼环瞄具 ——
    g.add(box(0.054, 0.064, L * 0.56, body, 0, 0.002, -L * 0.22));
    // 顶部倒角斜面机匣盖
    g.add(box(0.040, 0.016, L * 0.54, dark, 0, 0.038, -L * 0.22));
    // 宽体双层散热枪管 + 下管状弹仓
    g.add(cyl(0.017, L * 0.62, dark, 0, 0.024, -L * 0.72));
    g.add(cyl(0.015, L * 0.56, steel, 0, -0.010, -L * 0.68));
    // 两侧蓄能散热翼 + 蓄能发光条
    g.add(box(0.062, 0.028, L * 0.38, dark, 0, 0.008, -L * 0.64));
    for (let i = 0; i < 4; i++) g.add(box(0.066, 0.007, 0.018, steel, 0, 0.022, -L * 0.48 - i * 0.045));
    const glow = box(0.010, 0.010, L * 0.48, new THREE.MeshBasicMaterial({ color: 0xffd23a }), 0, 0.048, -L * 0.44);
    glow.scale.set(1, 1, 0.01); g.add(glow); g.userData.glow = glow;
    // 防滑泵动护木
    g.add(box(0.058, 0.042, 0.16, polymer, 0, -0.012, -L * 0.55));
    // 矩形重型制退收束口
    g.add(box(0.044, 0.046, 0.055, steel, 0, 0.018, -L * 0.99));
    // 握把 + 战术枪托
    g.add(box(0.042, 0.135, 0.052, polymer, 0, -0.095, -L * 0.04, 0.34));
    g.add(box(0.038, 0.062, 0.19, body, 0, -0.012, L * 0.14));
    // 鬼环后瞄具 + 光纤前准星
    g.add(box(0.004, 0.020, 0.008, dark, -0.014, 0.056, -L * 0.06));
    g.add(box(0.004, 0.020, 0.008, dark,  0.014, 0.056, -L * 0.06));
    g.add(box(0.032, 0.004, 0.008, dark, 0, 0.066, -L * 0.06));
    g.add(box(0.005, 0.018, 0.010, dark, 0, 0.056, -L * 0.94));
    g.add(box(0.005, 0.006, 0.006, new THREE.MeshBasicMaterial({ color: 0xffd23a }), 0, 0.065, -L * 0.94));
    sightY = 0.062;
  } else {
    // —— 突击步枪 / 冲锋枪（M4-迅影 / S9-疾风 / AK-重锤）：多段分层机匣 + 皮卡汀尼导轨 + 抛壳窗/拉机柄 + 护木散热槽 + 制退器 ——
    // 下机匣 + 弹匣井
    g.add(box(0.046, 0.046, L * 0.52, body, 0, -0.008, -L * 0.24));
    g.add(box(0.050, 0.036, 0.088, dark, 0, -0.032, -L * 0.32));
    // 上机匣（阶梯收窄，从后方开镜视角看层次分明、不方不呆）
    g.add(box(0.042, 0.026, L * 0.54, dark, 0, 0.022, -L * 0.24));
    g.add(box(0.030, 0.010, L * 0.80, steel, 0, 0.036, -L * 0.42));
    // 顶部皮卡汀尼战术导轨齿（10 节清晰齿槽）
    const railCount = def.kind === 'smg' ? 8 : 11;
    for (let i = 0; i < railCount; i++) {
      g.add(box(0.024, 0.005, 0.012, dark, 0, 0.041, -L * 0.08 - i * 0.036));
    }
    // 后方 T 型拉机柄 + 尾盖 + 精致细条状态灯（不再是傻大黄块！）
    g.add(box(0.036, 0.009, 0.024, steel, 0, 0.032, L * 0.04));
    g.add(box(0.044, 0.034, 0.016, dark, 0, 0.004, L * 0.03));
    g.add(box(0.026, 0.004, 0.006, acc, 0, 0.024, L * 0.042));
    // 右侧抛壳窗 + 金属枪机露白 + 防尘盖
    g.add(box(0.006, 0.018, 0.068, steel, 0.023, 0.018, -L * 0.22));
    g.add(box(0.004, 0.012, 0.052, brass, 0.022, 0.018, -L * 0.22));
    if (def.id === 'ak') {
      // AK 标志性右侧粗壮拉机柄
      g.add(box(0.024, 0.008, 0.012, steel, 0.032, 0.020, -L * 0.26));
    }
    // 左侧精致点缀细饰条（仅 4mm 宽，不破坏金属质感）
    g.add(box(0.048, 0.005, L * 0.34, acc, 0, 0.014, -L * 0.24));

    // 多面体战术护木 + 散热槽 + 下挂小握把
    const hgLen = L * 0.36;
    const hgZ = -L * 0.66;
    g.add(box(0.048, 0.044, hgLen, body, 0, 0.006, hgZ));
    g.add(box(0.052, 0.014, hgLen * 0.9, dark, 0, 0.006, hgZ));
    for (let i = 0; i < 4; i++) {
      g.add(box(0.054, 0.008, 0.018, steel, 0, 0.022, hgZ + hgLen * 0.34 - i * (hgLen * 0.22)));
    }
    // 护木下方战术斜握把
    const fg = box(0.024, 0.052, 0.032, polymer, 0, -0.038, -L * 0.56, -0.22);
    g.add(fg);

    // 浮置精密枪管 + 导气箍 + 多孔战术制退器
    g.add(cyl(0.012, L * 0.42, dark, 0, 0.016, -L * 0.80));
    g.add(box(0.018, 0.026, 0.026, steel, 0, 0.020, -L * 0.86));
    g.add(cyl(0.017, 0.056, steel, 0, 0.016, -L * 1.01));
    g.add(box(0.038, 0.010, 0.028, dark, 0, 0.016, -L * 1.01));

    // 握把 + 扳机护弓
    g.add(box(0.040, 0.13, 0.050, polymer, 0, -0.098, -L * 0.06, 0.32));
    g.add(box(0.012, 0.006, 0.062, dark, 0, -0.048, -L * 0.14));

    // 弹匣（保存引用以支持三段换弹动画）
    const magH = def.kind === 'smg' ? 0.21 : 0.16;
    magMesh = box(0.038, magH, 0.058, dark, 0, -0.125, -L * 0.32, def.id === 'ak' ? 0.24 : def.kind === 'ar' ? 0.14 : -0.08);
    magMesh.userData.baseY = -0.125;
    g.add(magMesh);

    // 战术伸缩枪托（缓冲管 + 托腮板）
    g.add(cyl(0.015, 0.19, steel, 0, 0.006, L * 0.12));
    g.add(box(0.036, 0.072, 0.11, polymer, 0, -0.012, L * 0.18));

    sightY = buildHoloSight(g, L, dark, steel, body);
  }
  g.userData.mag = magMesh;
  g.userData.muzzle = new THREE.Vector3(0, 0.018, -L * 1.06);

  // 精致战术枪口焰（克制尺寸 + depthTest:true，开火绝不糊眼挡靶）
  const outerMat = new THREE.MeshBasicMaterial({ color: 0xff9a34, transparent: true, opacity: 0.58, depthWrite: false });
  const coreMat = new THREE.MeshBasicMaterial({ color: 0xfff7e0, transparent: true, opacity: 0.74, depthWrite: false });
  const coneMat = new THREE.MeshBasicMaterial({ color: 0xffb347, transparent: true, opacity: 0.40, side: THREE.DoubleSide, depthWrite: false });
  const fl = new THREE.Group();
  const scaleF = def.kind === 'shotgun' ? 0.76 : def.kind === 'pistol' ? 0.62 : def.id === 'ak' ? 0.55 : 0.48;
  for (let k = 0; k < 4; k++) {
    const ray = new THREE.Mesh(new THREE.PlaneGeometry(0.11 * scaleF, 0.014 * scaleF), outerMat);
    ray.rotation.z = (k * Math.PI) / 4;
    fl.add(ray);
  }
  const core = new THREE.Mesh(new THREE.CircleGeometry(0.020 * scaleF, 8), coreMat);
  core.position.z = 0.002;
  fl.add(core);
  const flameCone = new THREE.Mesh(new THREE.ConeGeometry(0.016 * scaleF, 0.10 * scaleF, 6, 1, true), coneMat);
  flameCone.rotation.x = -Math.PI / 2;
  flameCone.position.z = -0.05 * scaleF;
  fl.add(flameCone);
  fl.position.copy(g.userData.muzzle); fl.visible = false; g.add(fl);
  g.userData.flash = fl;
  g.userData.sightY = sightY;

  // 第一人称奶娃战术持枪双手（牢固握住握把与护木，粗细比例自然，不再像细棍子）
  g.add(buildNaiwaArm([0.030, -0.095, -L * 0.06], [0.14, -0.17, 0.18], false));
  if (def.kind === 'pistol') {
    g.add(buildNaiwaArm([-0.028, -0.102, -L * 0.07], [-0.16, -0.15, 0.20], true));
  } else {
    g.add(buildNaiwaArm([-0.028, -0.036, -L * 0.52], [-0.18, -0.16, 0.22], true));
  }
  return g;
}

/** 构造 4 套奶娃第一人称近战手脚模组（碳纤短刃 / 脉冲折刀 / 奶娃肉拳 / 奶娃空中飞踢） */
function buildMeleeModels() {
  const mkG = () => new THREE.Group();
  const mkM = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: o.roughness ?? 0.5, metalness: o.metalness ?? 0.35, ...(o.emissive ? { emissive: o.emissive, emissiveIntensity: o.emissiveIntensity ?? 0.8 } : {}) });
  const add = (p, geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
    const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); if (rx || ry || rz) o.rotation.set(rx, ry, rz); p.add(o); return o;
  };
  const dark = mkM(0x1f2329, { metalness: 0.6 }), acc = mkM(0xF55B00, { emissive: 0xF55B00, emissiveIntensity: 0.4 });
  const pawArmMat = new THREE.MeshStandardMaterial({ map: getPawTex(), roughness: 0.64, metalness: 0, emissive: 0x5a4414, emissiveIntensity: 0.24 });
  const pawDarkMat = mkM(0x4e443a, { roughness: 0.78, metalness: 0.03 });
  const slashGeo = new THREE.RingGeometry(0.16, 0.38, 24, 1, -0.95, 1.9);

  function addPawHandle(group, px, py, pz) {
    const arm = add(group, new THREE.CylinderGeometry(0.036, 0.056, 0.22, 14), pawArmMat, px + 0.02, py - 0.04, pz + 0.10, -Math.PI / 2);
    arm.rotation.z = -0.15;
    add(group, new THREE.SphereGeometry(0.038, 12, 10), pawDarkMat, px, py, pz);
    for (let i = -1; i <= 1; i++) add(group, new THREE.SphereGeometry(0.013, 8, 6), pawDarkMat, px - 0.026, py + i * 0.013, pz - 0.012);
  }

  const blade = mkG();
  addPawHandle(blade, 0.015, -0.02, 0.02);
  add(blade, new THREE.CylinderGeometry(0.011, 0.011, 0.11, 10), dark, 0, 0, -0.01, Math.PI / 2);
  add(blade, new THREE.TorusGeometry(0.022, 0.005, 8, 16), mkM(0xff7a1a, { emissive: 0xf55b00, emissiveIntensity: 1.3 }), 0, 0, 0.055);
  const bCore = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.24, 4), mkM(0x23262d, { metalness: 0.85, roughness: 0.2, emissive: 0xb45309, emissiveIntensity: 0.55 }));
  bCore.rotation.x = -Math.PI / 2; bCore.scale.set(1, 1, 0.32); bCore.position.set(0, 0, -0.18); blade.add(bCore);
  add(blade, new THREE.BoxGeometry(0.008, 0.010, 0.18), new THREE.MeshBasicMaterial({ color: 0xffb347 }), 0, 0.005, -0.17);
  const bSlash = new THREE.Mesh(slashGeo, new THREE.MeshBasicMaterial({ color: 0xff7a1a, transparent: true, opacity: 0.0, side: THREE.DoubleSide, depthTest: false }));
  bSlash.rotation.set(0.25, 0.15, 0.55); bSlash.position.set(-0.04, 0.02, -0.18); bSlash.renderOrder = 12; blade.add(bSlash);
  blade.userData.slash = bSlash;

  const neon = mkG();
  addPawHandle(neon, 0.015, -0.02, 0.02);
  add(neon, new THREE.BoxGeometry(0.015, 0.016, 0.12), dark, -0.014, 0, -0.01);
  add(neon, new THREE.BoxGeometry(0.015, 0.016, 0.12), dark, 0.014, 0, -0.01);
  add(neon, new THREE.CylinderGeometry(0.014, 0.007, 0.20, 10), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }), 0, 0, -0.17, -Math.PI / 2);
  add(neon, new THREE.BoxGeometry(0.008, 0.022, 0.17), mkM(0xd0d5dd, { metalness: 0.85, roughness: 0.2 }), 0, 0.008, -0.16);
  const nSlash = new THREE.Mesh(slashGeo, new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.0, side: THREE.DoubleSide, depthTest: false }));
  nSlash.rotation.set(0.25, 0.15, 0.55); nSlash.position.set(-0.04, 0.02, -0.18); nSlash.renderOrder = 12; neon.add(nSlash);
  neon.userData.slash = nSlash;

  const fist = mkG();
  add(fist, new THREE.CylinderGeometry(0.050, 0.072, 0.24, 14), pawArmMat, 0.02, -0.03, 0.12, -Math.PI / 2);
  const fp = add(fist, new THREE.SphereGeometry(0.062, 14, 12), pawDarkMat, 0, 0, -0.04);
  fp.scale.set(1.08, 0.96, 1.08);
  for (let i = -1; i <= 1; i++) {
    const kn = add(fist, new THREE.SphereGeometry(0.022, 10, 8), pawDarkMat, i * 0.028, 0.018, -0.088);
    kn.scale.set(0.9, 1.1, 1.2);
  }
  const fRing = new THREE.Mesh(new THREE.RingGeometry(0.08, 0.15, 20), new THREE.MeshBasicMaterial({ color: 0xff9a3c, transparent: true, opacity: 0, side: THREE.DoubleSide, depthTest: false }));
  fRing.position.set(0, 0, -0.13); fRing.renderOrder = 12; fist.add(fRing);
  fist.userData.slash = fRing;

  const kick = mkG();
  add(kick, new THREE.CylinderGeometry(0.052, 0.088, 0.26, 16), pawArmMat, 0.02, -0.05, 0.12, -Math.PI / 2.2);
  add(kick, new THREE.BoxGeometry(0.11, 0.042, 0.16), pawDarkMat, 0, -0.03, -0.04, 0.45);
  for (let ti = -1; ti <= 1; ti++) {
    add(kick, new THREE.CylinderGeometry(0.014, 0.020, 0.10, 8), pawDarkMat, ti * 0.044, 0.02, -0.11, -0.35, 0, ti * -0.25);
  }
  void acc;
  const kRing = new THREE.Mesh(new THREE.RingGeometry(0.12, 0.22, 22), new THREE.MeshBasicMaterial({ color: 0xff8a3d, transparent: true, opacity: 0, side: THREE.DoubleSide, depthTest: false }));
  kRing.position.set(0, -0.08, -0.18); kRing.renderOrder = 12; kick.add(kRing);
  kick.userData.slash = kRing;

  return { blade, neon, fist, kick };
}

/** 第一人称枪模与近战兵器动画 */
export class GunView {
  constructor(scene) {
    this.scene = scene;
    this.holder = new THREE.Group();
    this.scene.add(this.holder);
    this.root = new THREE.Group();
    this.holder.add(this.root);
    this.models = WEAPONS.map(buildGunModel);
    this.models.forEach(m => { m.visible = false; this.root.add(m); });
    this.cur = 0;
    this.models[0].visible = true;
    this.meleeRoot = new THREE.Group();
    this.meleeModels = buildMeleeModels();
    Object.values(this.meleeModels).forEach(m => { m.visible = false; this.meleeRoot.add(m); });
    this.meleeRoot.visible = false;
    this.holder.add(this.meleeRoot);
    this.meleeT = 0; this.meleeTotal = 0.5; this.meleeKind = 'blade'; this.meleeHit = false;
    this.kickPos = 0; this.kickVel = 0;
    this.rotPos = 0; this.rotVel = 0;
    this.kickYaw = 0; this.kickRoll = 0;
    this.jitterX = 0; this.jitterY = 0;
    this.pump = 0;
    this.swapT = 1; this.bob = 0; this.adsT = 0;
    this.sprintT = 0; this.slideT = 0; this.strafeTilt = 0; this.landSmooth = 0;
    this.sway = new THREE.Vector2();
    this.flash = new THREE.PointLight(0xffb454, 0, 5.5);
    this.scene.add(this.flash);
    this.flashT = 0;
  }
  setVisible(v) { this.holder.visible = v; }
  setWeapon(i) {
    this.models[this.cur].visible = false;
    this.cur = i; this.models[i].visible = true; this.swapT = 0; this.pump = 0;
    this.kickPos = 0; this.kickVel = 0; this.rotPos = 0; this.rotVel = 0;
  }
  triggerMelee(kind, hit) {
    this.meleeKind = this.meleeModels[kind] ? kind : 'blade';
    this.meleeTotal = 0.50;
    this.meleeT = 0.50;
    this.meleeHit = !!hit;
    Object.entries(this.meleeModels).forEach(([k, m]) => { m.visible = k === this.meleeKind; });
    this.meleeRoot.visible = true;
  }
  fire() {
    // 较上一版整体降 15% 后坐力，既保留明显枪口抖动，又更顺手好压枪
    const heavy = (this.cur === 4 ? 1.56 : this.cur === 3 ? 1.32 : this.cur === 2 ? 1.00 : this.cur === 1 ? 0.66 : 0.82);
    this.kickVel += 1.38 * heavy;
    this.kickPos = Math.min(0.11, this.kickPos + 0.028 * heavy);
    this.rotVel += 3.35 * heavy;
    this.rotPos = Math.min(0.28, this.rotPos + 0.058 * heavy);
    this.kickYaw = (Math.random() - 0.5) * 0.048 * heavy;
    this.kickRoll = (Math.random() < 0.5 ? -1 : 1) * (0.036 + Math.random() * 0.040) * heavy;
    this.jitterX = (Math.random() - 0.5) * 0.012 * heavy;
    this.jitterY = (0.0035 + Math.random() * 0.0068) * heavy;
    this.flashT = this.cur === 4 ? 0.036 : this.cur === 3 ? 0.030 : 0.024;
    this.pump = this.cur === 4 ? 1 : 0;
  }
  update(dt, s) {
    this.adsT += (s.ads - this.adsT) * Math.min(1, dt * 16);
    this.swapT = Math.min(1, this.swapT + dt * 4.5);

    const kStiff = 265, kDamp = 23;
    this.kickVel += (-kStiff * this.kickPos - kDamp * this.kickVel) * dt;
    this.kickPos = Math.max(-0.02, Math.min(0.115, this.kickPos + this.kickVel * dt));

    const rStiff = 235, rDamp = 20;
    this.rotVel += (-rStiff * this.rotPos - rDamp * this.rotVel) * dt;
    this.rotPos = Math.max(-0.04, Math.min(0.32, this.rotPos + this.rotVel * dt));

    const jDecay = Math.pow(0.00025, dt);
    this.kickYaw *= jDecay;
    this.kickRoll *= Math.pow(0.0004, dt);
    this.jitterX *= jDecay;
    this.jitterY *= jDecay;

    this.pump = Math.max(0, this.pump - dt * 1.45);
    this.bob += dt * (6 + s.speed * 0.55) * (s.grounded ? 1 : 0.25);

    const targetSprint = (s.sprint && !s.ads && !(s.reloadP >= 0)) ? 1 : 0;
    const targetSlide = (s.slide && !s.ads) ? 1 : 0;
    this.sprintT += (targetSprint - this.sprintT) * Math.min(1, dt * 11);
    this.slideT += (targetSlide - this.slideT) * Math.min(1, dt * 12);
    const targetStrafe = (s.strafe || 0) * (1 - this.adsT * 0.72);
    this.strafeTilt += (targetStrafe - this.strafeTilt) * Math.min(1, dt * 10);
    const targetLand = s.landDip || 0;
    this.landSmooth += (targetLand - this.landSmooth) * Math.min(1, dt * 18);

    this.sway.x += (-s.lookX * 0.00065 - this.sway.x) * Math.min(1, dt * 9);
    this.sway.y += (-s.lookY * 0.00065 - this.sway.y) * Math.min(1, dt * 9);

    let gunHide = 0;
    if (this.meleeT > 0) {
      this.meleeT = Math.max(0, this.meleeT - dt);
      const u = 1 - this.meleeT / this.meleeTotal;
      gunHide = u < 0.7 ? Math.min(1, u / 0.14) : Math.max(0, (1 - u) / 0.30);
      const mm = this.meleeModels[this.meleeKind];
      const sl = mm.userData.slash;
      if (this.meleeKind === 'kick') {
        const thrust = u < 0.32 ? u / 0.32 : Math.max(0, 1 - (u - 0.32) / 0.68);
        this.meleeRoot.position.set(0.12 * (1 - thrust), -0.18 + thrust * 0.13, -0.34 - thrust * 0.18);
        this.meleeRoot.rotation.set(thrust * 0.25, 0, -0.12 * thrust);
        if (sl) { sl.material.opacity = u > 0.06 && u < 0.65 ? (1 - (u - 0.06) / 0.59) * (this.meleeHit ? 0.95 : 0.65) : 0; sl.scale.setScalar(0.8 + thrust * 0.9); }
      } else if (this.meleeKind === 'fist') {
        const punch = u < 0.28 ? u / 0.28 : Math.max(0, 1 - (u - 0.28) / 0.72);
        this.meleeRoot.position.set(0.22 - punch * 0.17, -0.14 + punch * 0.08, -0.26 - punch * 0.20);
        this.meleeRoot.rotation.set(0, 0.2 - punch * 0.3, -0.35 * punch);
        if (sl) { sl.material.opacity = u > 0.06 && u < 0.60 ? (1 - (u - 0.06) / 0.54) * (this.meleeHit ? 0.95 : 0.6) : 0; sl.scale.setScalar(0.7 + punch * 1.1); }
      } else {
        const swing = u < 0.34 ? Math.sin((u / 0.34) * Math.PI * 0.5) : Math.max(0, 1 - (u - 0.34) / 0.66);
        const arc = u < 0.36 ? (u / 0.36) * 2 - 1 : 1;
        this.meleeRoot.position.set(0.16 - arc * 0.14, -0.06 - Math.abs(arc) * 0.04, -0.34 - swing * 0.12);
        this.meleeRoot.rotation.set(-0.2 + swing * 0.35, 0.35 - arc * 0.75, -0.45 + (u > 0.4 ? (u - 0.4) * 10.5 : arc * 0.5));
        if (sl) { sl.material.opacity = u > 0.05 && u < 0.55 ? Math.sin(((u - 0.05) / 0.50) * Math.PI) * (this.meleeHit ? 0.95 : 0.78) : 0; }
      }
      if (this.meleeT <= 0) this.meleeRoot.visible = false;
    } else {
      this.meleeRoot.visible = false;
    }

    const a = this.adsT, m = this.models[this.cur];
    const sy = m.userData.sightY;
    const adsScale = 1 - a * 0.16;
    this.root.scale.setScalar(adsScale);
    const hip = new THREE.Vector3(0.22, -0.22, -0.42), ads = new THREE.Vector3(0, -sy * adsScale, -0.37);
    const p = hip.clone().lerp(ads, a);
    const bobAmt = (1 - a * 0.9) * Math.min(1, s.speed / 7.5) * 0.013;
    p.x += Math.sin(this.bob) * bobAmt + this.sway.x * (1 - a * 0.72) + this.jitterX * (1 - a * 0.65);
    p.y += Math.abs(Math.cos(this.bob)) * bobAmt + this.sway.y * (1 - a * 0.72) - this.landSmooth * 0.18 + this.jitterY * (1 - a * 0.6);
    p.z += this.kickPos * (1 - a * 0.38);
    const swapEase = 1 - Math.pow(1 - this.swapT, 3);
    p.y -= (1 - swapEase) * 0.26 + gunHide * 0.42;

    let rx = this.rotPos * (1 - a * 0.54) - gunHide * 0.5 - this.landSmooth * 0.25;
    let ry = this.kickYaw * (1 - a * 0.6);
    let rz = -this.strafeTilt * 0.085 + this.kickRoll * (1 - a * 0.55);

    if (this.sprintT > 0.001) {
      p.x -= 0.065 * this.sprintT;
      p.y -= 0.042 * this.sprintT;
      rx += -0.16 * this.sprintT;
      ry += 0.22 * this.sprintT;
      rz += 0.28 * this.sprintT;
    }
    if (this.slideT > 0.001) {
      p.x -= 0.03 * this.slideT;
      p.y -= 0.035 * this.slideT;
      rz += 0.34 * this.slideT;
    }

    const mag = m.userData.mag;
    if (mag) mag.position.y = mag.userData.baseY;
    if (s.reloadP >= 0) {
      const rp = Math.min(1, s.reloadP);
      const tac = !!s.reloadTactical;
      const tilt = Math.sin(rp * Math.PI);
      p.y -= tilt * 0.09;
      p.x += tilt * 0.035;
      rx += (rp < 0.65 ? -0.32 : -0.18) * tilt;
      rz += 0.55 * tilt;
      if (mag) {
        if (rp < 0.35) {
          const u = rp / 0.35;
          mag.position.y = mag.userData.baseY - u * 0.22;
        } else if (rp < 0.72) {
          const u = (rp - 0.35) / 0.37;
          mag.position.y = mag.userData.baseY - (1 - u) * 0.22;
          if (u > 0.82) p.y += Math.sin(((u - 0.82) / 0.18) * Math.PI) * 0.028;
        }
      }
      if (!tac && rp >= 0.70 && rp <= 0.94) {
        const u = (rp - 0.70) / 0.24;
        const jerk = Math.sin(u * Math.PI);
        p.z += jerk * 0.045;
        rx += jerk * 0.12;
      }
    }

    this.root.position.copy(p);
    this.root.rotation.set(rx, ry, rz);
    if (this.cur === 4) m.position.z = Math.sin(this.pump * Math.PI) * 0.070; else m.position.z = 0;
    if (m.userData.glow) m.userData.glow.scale.z = 0.01 + s.choke;
    this.flashT = Math.max(0, this.flashT - dt);
    const mp = m.userData.muzzle.clone().applyMatrix4(this.root.matrixWorld);
    this.flash.position.copy(mp);
    this.flash.intensity = this.flashT > 0 ? 6.0 : 0;
    if (m.userData.flash) {
      m.userData.flash.visible = this.flashT > 0;
      m.userData.flash.rotation.z = Math.random() * Math.PI;
      const fs = (0.72 + Math.random() * 0.32) * (1 - a * 0.45);
      m.userData.flash.scale.setScalar(fs);
    }
  }
}
