// 武器数据、后坐力表、倍镜手感补偿、第一人称枪模与流畅惯性/三段换弹动画
import * as THREE from 'three';

// 后坐力：每发 [水平度, 垂直度]（水平正=向右），按发序循环
function pat(n, f) { const a = []; for (let i = 0; i < n; i++) a.push(f(i)); return a; }

export const WEAPONS = [
  {
    id: 'm4', name: 'M4-迅影 突击步枪', short: '迅影', kind: 'ar', rpm: 810, mag: 28, auto: true,
    dmg: 14, head: 25, pellets: 1, hipSpread: 1.1, adsSpread: 0.12, reload: 2.0, range: 220,
    recoil: pat(28, i => [i < 8 ? 0.10 + i * 0.01 : (i < 18 ? 0.22 : -0.2), 0.55 - Math.min(i, 14) * 0.012]),
    camKick: 0.34, camShake: 0.0045, fovPunch: 0.006, recoilRecover: 0.58, rumble: [0.22, 0.36, 26, 1],
    color: 0x3a5a8c, accent: 0xF55B00, len: 0.62, optic: 'dot',
  },
  {
    id: 's9', name: 'S9-疾风 冲锋枪', short: '疾风', kind: 'smg', rpm: 1080, mag: 24, auto: true,
    dmg: 11, head: 17, pellets: 1, hipSpread: 1.5, adsSpread: 0.2, reload: 1.9, range: 160,
    recoil: pat(24, i => [Math.sin(i * 1.9) * 0.1, 0.42 + (i < 6 ? i * 0.02 : 0.1)]),
    camKick: 0.24, camShake: 0.0032, fovPunch: 0.004, recoilRecover: 0.52, rumble: [0.14, 0.38, 22, 1],
    color: 0x6a4a2a, accent: 0xffc23a, len: 0.5, optic: 'dot',
  },
  {
    id: 'ak', name: 'AK-重锤 重型步枪', short: '重锤', kind: 'ar', rpm: 600, mag: 25, auto: true,
    dmg: 18, head: 32, pellets: 1, hipSpread: 1.2, adsSpread: 0.1, reload: 2.7, range: 240,
    recoil: pat(25, i => [(Math.floor(i / 3) % 2 === 0 ? 1 : -1) * (0.16 + (i % 3) * 0.06), 0.62 - Math.min(i, 12) * 0.014]),
    camKick: 0.46, camShake: 0.0068, fovPunch: 0.009, recoilRecover: 0.56, rumble: [0.36, 0.34, 34, 1],
    color: 0x7a3a2a, accent: 0x66ddff, len: 0.7, optic: 'dot',
  },
  {
    id: 'v8', name: 'V8-穿甲 左轮手枪', short: '左轮', kind: 'pistol', rpm: 165, mag: 8, auto: false,
    dmg: 45, head: 86, pellets: 1, hipSpread: 1.8, adsSpread: 0.02, reload: 2.1, range: 300,
    recoil: pat(8, i => [(i % 2 ? -0.18 : 0.18), 2.35]),
    camKick: 1.25, camShake: 0.013, fovPunch: 0.016, recoilRecover: 0.88, rumble: [0.68, 0.50, 62, 2],
    color: 0x2f6f5f, accent: 0xff4d4d, len: 0.36, optic: 'iron',
  },
  {
    id: 'g9', name: 'G9-星爆 蓄能霰弹枪', short: '星爆', kind: 'shotgun', rpm: 68, mag: 5, auto: false,
    dmg: 11, head: 14, pellets: 9, hipSpread: 4.2, adsSpread: 2.6, reload: 2.2, range: 60, choke: 1.2,
    recoil: pat(5, i => [(i % 2 ? -0.3 : 0.3), 3.1]),
    camKick: 1.65, camShake: 0.020, fovPunch: 0.024, recoilRecover: 0.90, rumble: [0.95, 0.65, 105, 2],
    color: 0x5a2a6a, accent: 0xffd23a, len: 0.58, optic: 'iron',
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

// 扩容弹匣容量表（索引 0..4 对应白板/白/蓝/紫/金；金附带后台自动装填）
export const MAG_TABLE = {
  m4: [28, 32, 36, 40, 40],
  s9: [24, 28, 32, 36, 36],
  ak: [25, 29, 33, 37, 37],
  v8: [8,  10, 12, 14, 14],
  g9: [5,  6,  7,  8,  8],
};

// 枪口稳定器：后坐力与腰射散布缩放
export const MUZZLE_RECOIL = [1.0, 0.88, 0.78, 0.68, 0.60];
export const MUZZLE_SPREAD = [1.0, 0.85, 0.75, 0.65, 0.55];

// 战术枪托：切枪时间、换弹时长、开镜速度倍率
export const STOCK_SWAP   = [1.0, 0.85, 0.75, 0.65, 0.58];
export const STOCK_RELOAD = [1.0, 0.94, 0.88, 0.82, 0.76];
export const STOCK_ADS    = [1.0, 1.15, 1.25, 1.35, 1.45];

const matCache = {};
function mat(color, opts = {}) {
  const k = color + JSON.stringify(opts);
  if (!matCache[k]) matCache[k] = new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.35, ...opts });
  return matCache[k];
}
function box(w, h, d, m, x = 0, y = 0, z = 0) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); return o;
}
function cyl(r, len, m, x = 0, y = 0, z = 0) {
  const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 12), m);
  o.rotation.x = Math.PI / 2; o.position.set(x, y, z); return o;
}

let PAW_TEX = null;
function getPawTex() {
  if (PAW_TEX) return PAW_TEX;
  const c = document.createElement('canvas'); c.width = 64; c.height = 256;
  const x = c.getContext('2d');
  // 底部(靠近手掌)暗灰棕 -> 顶部(靠近臂)暖奶黄
  const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0.00, '#494139');
  g.addColorStop(0.24, '#736452');
  g.addColorStop(0.56, '#ecb53f');
  g.addColorStop(1.00, '#f9d254');
  x.fillStyle = g; x.fillRect(0, 0, 64, 256);
  PAW_TEX = new THREE.CanvasTexture(c);
  PAW_TEX.colorSpace = THREE.SRGBColorSpace;
  return PAW_TEX;
}

/** 构造奶娃第一人称手爪（palmPos 为手掌中心，armDir 为前臂延伸向量） */
function buildNaiwaArm(palmPos, armDir, isLeft) {
  const g = new THREE.Group();
  const armMat = mat(0xffffff, { map: getPawTex(), roughness: 0.64, metalness: 0, emissive: 0x5a4414, emissiveIntensity: 0.24 });
  const pawMat = mat(0x4e443a, { roughness: 0.78, metalness: 0.03 });
  const p = new THREE.Vector3(...palmPos);
  const d = new THREE.Vector3(...armDir);
  const len = d.length();
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.046, len, 14), armMat);
  arm.position.copy(p).addScaledVector(d, 0.5);
  arm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  g.add(arm);
  const palm = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 10), pawMat);
  palm.scale.set(0.95, 1.05, 1.15); palm.position.copy(p);
  g.add(palm);
  const sx = isLeft ? 1 : -1;
  for (let i = -1; i <= 1; i++) {
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.013, 8, 6), pawMat);
    f.scale.set(0.85, 0.85, 1.55);
    f.position.set(p.x + sx * 0.024, p.y + i * 0.013, p.z - 0.015);
    g.add(f);
  }
  const thumb = new THREE.Mesh(new THREE.SphereGeometry(0.013, 8, 6), pawMat);
  thumb.scale.set(0.9, 1.4, 0.9);
  thumb.position.set(p.x + sx * 0.014, p.y + 0.026, p.z - 0.008);
  g.add(thumb);
  return g;
}

export function buildGunModel(def) {
  const g = new THREE.Group();
  const body = mat(def.color), dark = mat(0x23262b, { metalness: 0.6 }), acc = mat(def.accent, { emissive: def.accent, emissiveIntensity: 0.35 });
  const L = def.len;
  // 机匣
  g.add(box(0.052, 0.068, L * 0.6, body, 0, 0, -L * 0.25));
  // 护木导轨与散热槽
  g.add(box(0.058, 0.026, L * 0.3, dark, 0, 0.012, -L * 0.62));
  for (let i = 0; i < 4; i++) g.add(box(0.056, 0.01, 0.012, dark, 0, 0.036, -L * 0.5 - i * 0.03));
  // 枪管 + 制退器
  g.add(cyl(0.014, L * 0.55, dark, 0, 0.02, -L * 0.75));
  g.add(cyl(0.02, 0.05, dark, 0, 0.02, -L * 1.0));
  // 尾部弹药灯
  g.add(box(0.054, 0.012, 0.03, acc, 0, 0.0, L * 0.2));
  // 握把
  const grip = box(0.05, 0.14, 0.06, dark, 0, -0.11, -L * 0.05); grip.rotation.x = 0.35; g.add(grip);
  // 弹匣（保存引用以支持三段换弹动画）
  let magMesh = null;
  if (def.kind !== 'shotgun') {
    magMesh = box(0.05, def.kind === 'smg' ? 0.2 : 0.15, 0.07, dark, 0, -0.14, -L * 0.3);
    magMesh.rotation.x = def.kind === 'ar' ? 0.12 : 0;
    magMesh.userData.baseY = -0.14;
    g.add(magMesh);
  }
  g.userData.mag = magMesh;
  // 枪托
  if (def.kind !== 'pistol') g.add(box(0.036, 0.06, 0.2, body, 0, -0.012, L * 0.12));
  // 装饰灯条
  g.add(box(0.056, 0.008, L * 0.4, acc, 0, 0.038, -L * 0.25));
  let sightY = 0.12;
  if (def.optic === 'dot') {
    g.add(box(0.04, 0.012, 0.09, dark, 0, 0.04, -L * 0.2));
    // 全息框（纤细边框 + 淡青镜片）
    g.add(box(0.0028, 0.05, 0.0028, dark, -0.021, 0.07, -L * 0.2 - 0.03));
    g.add(box(0.0028, 0.05, 0.0028, dark, 0.021, 0.07, -L * 0.2 - 0.03));
    g.add(box(0.044, 0.0028, 0.0028, dark, 0, 0.095, -L * 0.2 - 0.03));
    const lens = new THREE.Mesh(new THREE.PlaneGeometry(0.04, 0.046), new THREE.MeshBasicMaterial({ color: 0x9fe8ff, transparent: true, opacity: 0.14, depthTest: false }));
    lens.position.set(0, 0.07, -L * 0.2 - 0.03); lens.renderOrder = 9; g.add(lens);
    const dot = new THREE.Mesh(new THREE.CircleGeometry(0.0035, 10), new THREE.MeshBasicMaterial({ color: 0xff2a2a, depthTest: false }));
    dot.position.set(0, 0.07, -L * 0.2 - 0.04); dot.renderOrder = 10; g.add(dot);
    g.userData.dot = dot;
    sightY = 0.07;
  } else {
    // 机械瞄具：准星+缺口
    g.add(box(0.004, 0.02, 0.006, dark, 0, 0.07, -L * 0.95));
    g.add(box(0.03, 0.012, 0.01, dark, 0, 0.062, -L * 0.12));
    sightY = 0.073;
  }
  if (def.id === 'g9') { // 蓄能发光条
    const glow = box(0.012, 0.012, L * 0.5, new THREE.MeshBasicMaterial({ color: 0xffd23a }), 0, 0.066, -L * 0.45);
    glow.scale.set(1, 1, 0.01); g.add(glow); g.userData.glow = glow;
  }
  g.userData.muzzle = new THREE.Vector3(0, 0.02, -L * 1.05);
  // 升级多层枪口焰（炽白内核 + 橙金八角星芒）
  const outerMat = new THREE.MeshBasicMaterial({ color: 0xff9d3a, transparent: true, opacity: 0.88, depthTest: false });
  const coreMat = new THREE.MeshBasicMaterial({ color: 0xfff7dc, transparent: true, opacity: 0.96, depthTest: false });
  const fl = new THREE.Group();
  const scaleF = def.kind === 'shotgun' ? 1.55 : def.kind === 'pistol' ? 1.25 : 1.0;
  for (let k = 0; k < 4; k++) {
    const ray = new THREE.Mesh(new THREE.PlaneGeometry(0.18 * scaleF, 0.026 * scaleF), outerMat);
    ray.rotation.z = (k * Math.PI) / 4;
    fl.add(ray);
  }
  const core = new THREE.Mesh(new THREE.CircleGeometry(0.042 * scaleF, 10), coreMat);
  core.position.z = 0.002;
  fl.add(core);
  fl.position.copy(g.userData.muzzle); fl.visible = false; fl.renderOrder = 11; g.add(fl);
  g.userData.flash = fl;
  g.userData.sightY = sightY;
  // 第一人称奶娃双手持枪（不遮挡枪身和红点，左右爪清晰同框）
  g.add(buildNaiwaArm([0.036, -0.095, -L * 0.05], [0.16, -0.18, 0.22], false));
  if (def.kind === 'pistol') {
    g.add(buildNaiwaArm([-0.032, -0.105, -L * 0.05], [-0.20, -0.15, 0.25], true));
  } else {
    g.add(buildNaiwaArm([-0.036, -0.026, -L * 0.48], [-0.24, -0.14, 0.28], true));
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

  // 1. 碳纤短刃（奶娃爪持刀）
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

  // 2. 脉冲折刀（奶娃爪持刀）
  const neon = mkG();
  addPawHandle(neon, 0.015, -0.02, 0.02);
  add(neon, new THREE.BoxGeometry(0.015, 0.016, 0.12), dark, -0.014, 0, -0.01);
  add(neon, new THREE.BoxGeometry(0.015, 0.016, 0.12), dark, 0.014, 0, -0.01);
  add(neon, new THREE.CylinderGeometry(0.014, 0.007, 0.20, 10), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }), 0, 0, -0.17, -Math.PI / 2);
  add(neon, new THREE.BoxGeometry(0.008, 0.022, 0.17), mkM(0xd0d5dd, { metalness: 0.85, roughness: 0.2 }), 0, 0.008, -0.16);
  const nSlash = new THREE.Mesh(slashGeo, new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.0, side: THREE.DoubleSide, depthTest: false }));
  nSlash.rotation.set(0.25, 0.15, 0.55); nSlash.position.set(-0.04, 0.02, -0.18); nSlash.renderOrder = 12; neon.add(nSlash);
  neon.userData.slash = nSlash;

  // 3. 奶娃肉掌重拳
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

  // 4. 奶娃空中飞踢（胖黄渐灰棕短腿 + 大号三趾鸭掌）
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

/** 第一人称枪模与近战兵器动画（带冲刺/滑铲/横移/落地弹簧惯性与三段式换弹） */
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
    this.kick = 0; this.kickRot = 0; this.kickRoll = 0; this.pump = 0;
    this.swapT = 1; this.bob = 0; this.adsT = 0;
    this.sprintT = 0; this.slideT = 0; this.strafeTilt = 0; this.landSmooth = 0;
    this.sway = new THREE.Vector2();
    this.flash = new THREE.PointLight(0xffc070, 0, 5);
    this.scene.add(this.flash);
    this.flashT = 0;
  }
  setVisible(v) { this.holder.visible = v; }
  setWeapon(i) {
    this.models[this.cur].visible = false;
    this.cur = i; this.models[i].visible = true; this.swapT = 0; this.pump = 0;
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
    const heavy = this.cur === 4 ? 1.35 : this.cur === 3 ? 1.15 : this.cur === 2 ? 0.85 : 0.65;
    this.kick = Math.min(1.4, this.kick + heavy);
    this.kickRot = Math.min(1.4, this.kickRot + heavy);
    this.kickRoll = (Math.random() - 0.5) * 0.08 * heavy;
    this.flashT = this.cur === 4 ? 0.055 : 0.038;
    this.pump = this.cur === 4 ? 1 : 0;
  }
  update(dt, s) {
    this.adsT += (s.ads - this.adsT) * Math.min(1, dt * 16);
    this.swapT = Math.min(1, this.swapT + dt * 4.5);
    this.kick *= Math.pow(0.00018, dt);
    this.kickRot *= Math.pow(0.00045, dt);
    this.kickRoll *= Math.pow(0.001, dt);
    this.pump = Math.max(0, this.pump - dt * 1.45);
    this.bob += dt * (6 + s.speed * 0.55) * (s.grounded ? 1 : 0.25);

    // 冲刺 / 滑铲 / 横移 / 落地平滑弹簧插值（彻底告别硬切瞬移）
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

    // 近战动画进度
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
    const hip = new THREE.Vector3(0.2, -0.2, -0.38), ads = new THREE.Vector3(0, -sy, -0.28);
    const p = hip.clone().lerp(ads, a);
    const bobAmt = (1 - a * 0.9) * Math.min(1, s.speed / 7.5) * 0.013;
    p.x += Math.sin(this.bob) * bobAmt + this.sway.x * (1 - a * 0.72);
    p.y += Math.abs(Math.cos(this.bob)) * bobAmt + this.sway.y * (1 - a * 0.72) - this.landSmooth * 0.18;
    p.z += this.kick * 0.042 * (1 - a * 0.45);
    const swapEase = 1 - Math.pow(1 - this.swapT, 3);
    p.y -= (1 - swapEase) * 0.26 + gunHide * 0.42;

    let rx = this.kickRot * 0.055 * (1 - a * 0.45) - gunHide * 0.5 - this.landSmooth * 0.25;
    let ry = 0;
    let rz = -this.strafeTilt * 0.085 + this.kickRoll * (1 - a * 0.5);

    // 冲刺与滑铲平滑姿态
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

    // 三段式战术 / 空仓换弹动画（含弹匣拔出与拍入动作）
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
          // 拔出旧弹匣
          const u = rp / 0.35;
          mag.position.y = mag.userData.baseY - u * 0.22;
        } else if (rp < 0.72) {
          // 插入新弹匣 + 拍实顿挫
          const u = (rp - 0.35) / 0.37;
          mag.position.y = mag.userData.baseY - (1 - u) * 0.22;
          if (u > 0.82) p.y += Math.sin(((u - 0.82) / 0.18) * Math.PI) * 0.028;
        }
      }
      if (!tac && rp >= 0.70 && rp <= 0.94) {
        // 空仓换弹专属：拉栓上膛后挫感
        const u = (rp - 0.70) / 0.24;
        const jerk = Math.sin(u * Math.PI);
        p.z += jerk * 0.045;
        rx += jerk * 0.12;
      }
    }

    this.root.position.copy(p);
    this.root.rotation.set(rx, ry, rz);
    if (this.cur === 4) m.position.z = Math.sin(this.pump * Math.PI) * 0.065; else m.position.z = 0;
    if (m.userData.glow) m.userData.glow.scale.z = 0.01 + s.choke;
    this.flashT = Math.max(0, this.flashT - dt);
    const mp = m.userData.muzzle.clone().applyMatrix4(this.root.matrixWorld);
    this.flash.position.copy(mp);
    this.flash.intensity = this.flashT > 0 ? 7.5 : 0;
    if (m.userData.flash) {
      m.userData.flash.visible = this.flashT > 0;
      m.userData.flash.rotation.z = Math.random() * Math.PI;
      const fs = 0.85 + Math.random() * 0.35;
      m.userData.flash.scale.setScalar(fs);
    }
  }
}
