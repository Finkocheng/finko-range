// 多姿势「奶娃」3D 靶人、护甲、AI、粒子/弹壳/冲击波/刀芒/淘汰特效与对枪AI
import * as THREE from 'three';
import { sfx } from './audio.js';
import { getCombatLevel } from './settings.js';

export const ARMOR = [
  { name: '无甲', hp: 0, color: 0x888888 },
  { name: '白甲', hp: 50, color: 0xe8e8e8 },
  { name: '蓝甲', hp: 75, color: 0x3d8bff },
  { name: '紫甲', hp: 100, color: 0xb04dff },
  { name: '红甲', hp: 125, color: 0xff3b3b },
  { name: '金甲', hp: 100, color: 0xf59e0b },
];

// 闯关模式 1~10 关官方统一配置（normal / rush / cover / boss）
const STAGE_DEFS = [
  { name: '热身哨兵', covers: false, spawns: [
    { role: 'normal', x: -8, z: -22, armor: 1, pose: 'stand' },
    { role: 'normal', x: 0,  z: -26, armor: 1, pose: 'cheer' },
    { role: 'normal', x: 8,  z: -22, armor: 1, pose: 'sassy' },
  ] },
  { name: '掩体交火', covers: true, spawns: [
    { role: 'cover',  spot: 0, armor: 1, pose: 'sassy' },
    { role: 'cover',  spot: 1, armor: 2, pose: 'stand' },
    { role: 'normal', x: -4, z: -26, armor: 1, pose: 'cheer' },
    { role: 'normal', x: 5,  z: -34, armor: 2, pose: 'squat' },
  ] },
  { name: '暴走突袭', covers: true, spawns: [
    { role: 'rush',   x: -14, z: -26, armor: 2, pose: 'run' },
    { role: 'rush',   x: 0,   z: -30, armor: 2, pose: 'run' },
    { role: 'rush',   x: 14,  z: -26, armor: 2, pose: 'run' },
    { role: 'normal', x: -7,  z: -38, armor: 2, pose: 'stand' },
    { role: 'normal', x: 7,   z: -38, armor: 2, pose: 'cheer' },
  ] },
  { name: '立体压制', covers: true, spawns: [
    { role: 'cover',  spot: 0, armor: 2, pose: 'sassy' },
    { role: 'cover',  spot: 2, armor: 3, pose: 'stand' },
    { role: 'rush',   x: -12, z: -24, armor: 2, pose: 'run' },
    { role: 'rush',   x: 12,  z: -24, armor: 2, pose: 'run' },
    { role: 'normal', x: -16, z: -44, armor: 2, pose: 'squat' },
    { role: 'normal', x: 16,  z: -44, armor: 3, pose: 'cheer' },
  ] },
  { name: '阶段Boss · 奶娃队长', covers: true, isBoss: true, spawns: [
    { role: 'boss',   x: 0,   z: -30, armor: 3, shield: 200, hp: 320, scale: 1.48, fanCount: 3, label: 'Boss 奶娃队长', pose: 'sassy' },
    { role: 'rush',   x: -12, z: -24, armor: 2, pose: 'run' },
    { role: 'rush',   x: 12,  z: -24, armor: 2, pose: 'run' },
    { role: 'cover',  spot: 2, armor: 2, pose: 'stand' },
  ] },
  { name: '铁壁合围', covers: true, spawns: [
    { role: 'cover', spot: 0, armor: 3, pose: 'stand' },
    { role: 'cover', spot: 1, armor: 3, pose: 'sassy' },
    { role: 'cover', spot: 2, armor: 3, pose: 'cheer' },
    { role: 'rush',  x: -14, z: -26, armor: 3, pose: 'run' },
    { role: 'rush',  x: 0,   z: -24, armor: 3, pose: 'run' },
    { role: 'rush',  x: 14,  z: -26, armor: 3, pose: 'run' },
  ] },
  { name: '极速围猎', covers: true, spawns: [
    { role: 'rush',   x: -18, z: -22, armor: 3, pose: 'run' },
    { role: 'rush',   x: -9,  z: -27, armor: 3, pose: 'run' },
    { role: 'rush',   x: 0,   z: -24, armor: 3, pose: 'run' },
    { role: 'rush',   x: 9,   z: -27, armor: 3, pose: 'run' },
    { role: 'rush',   x: 18,  z: -22, armor: 3, pose: 'run' },
    { role: 'normal', x: -12, z: -42, armor: 3, pose: 'squat' },
    { role: 'normal', x: 12,  z: -42, armor: 3, pose: 'squat' },
  ] },
  { name: '火力封锁', covers: true, spawns: [
    { role: 'cover',  spot: 0, armor: 3, pose: 'sassy' },
    { role: 'cover',  spot: 1, armor: 3, pose: 'stand' },
    { role: 'cover',  spot: 2, armor: 4, pose: 'cheer' },
    { role: 'cover',  spot: 5, armor: 3, pose: 'squat' },
    { role: 'normal', x: -12, z: -36, armor: 3, pose: 'stand' },
    { role: 'normal', x: 0,   z: -38, armor: 4, pose: 'cheer' },
    { role: 'normal', x: 12,  z: -36, armor: 3, pose: 'sassy' },
    { role: 'rush',   x: 0,   z: -25, armor: 4, pose: 'run' },
  ] },
  { name: '精锐死斗', covers: true, spawns: [
    { role: 'cover',  spot: 0, armor: 4, pose: 'sassy' },
    { role: 'cover',  spot: 1, armor: 4, pose: 'stand' },
    { role: 'cover',  spot: 2, armor: 4, pose: 'cheer' },
    { role: 'rush',   x: -16, z: -26, armor: 4, pose: 'run' },
    { role: 'rush',   x: -6,  z: -28, armor: 4, pose: 'run' },
    { role: 'rush',   x: 6,   z: -28, armor: 4, pose: 'run' },
    { role: 'rush',   x: 16,  z: -26, armor: 4, pose: 'run' },
    { role: 'normal', x: 0,   z: -42, armor: 4, pose: 'squat' },
  ] },
  { name: '终极Boss · 巨无霸奶娃王', covers: true, isBoss: true, spawns: [
    { role: 'boss',   x: 0,   z: -32, armor: 4, shield: 320, hp: 480, scale: 1.68, fanCount: 5, label: '巨无霸奶娃王', pose: 'cheer' },
    { role: 'cover',  spot: 0, armor: 4, pose: 'sassy' },
    { role: 'cover',  spot: 1, armor: 4, pose: 'stand' },
    { role: 'rush',   x: -15, z: -25, armor: 4, pose: 'run' },
    { role: 'rush',   x: 15,  z: -25, armor: 4, pose: 'run' },
  ] },
];

export const NAIWA_POSES = ['stand', 'cheer', 'sassy', 'run', 'squat'];
export const POSE_NAMES = {
  stand: '乖巧奶娃',
  cheer: '欢呼奶娃',
  sassy: '叉腰奶娃',
  run: '暴走奶娃',
  squat: '蹦跳奶娃',
};

// 个人竞技 14 名 AI 对手代号（与玩家合计 15 人同场混战）
export const DM_BOT_NAMES = [
  '铁腕奶娃', '疾影奶娃', '钢盔奶娃', '闪电奶娃', '夜枭奶娃', '重炮奶娃', '猎风奶娃',
  '赤焰奶娃', '磐石奶娃', '苍狼奶娃', '幽影奶娃', '雷霆奶娃', '狂沙奶娃', '极光奶娃',
];

function raySphere(o, d, c, r, max) {
  const ox = o.x - c.x, oy = o.y - c.y, oz = o.z - c.z;
  const b = ox * d.x + oy * d.y + oz * d.z;
  const cc = ox * ox + oy * oy + oz * oz - r * r;
  const disc = b * b - cc;
  if (disc < 0) return -1;
  const t = -b - Math.sqrt(disc);
  return t > 0 && t < max ? t : (cc < 0 ? 0 : -1);
}
function rayAABB(o, d, mn, mx, max) {
  let tmin = 0, tmax = max;
  for (const a of ['x', 'y', 'z']) {
    const dd = d[a], oo = o[a];
    if (Math.abs(dd) < 1e-8) { if (oo < mn[a] || oo > mx[a]) return -1; }
    else {
      let t1 = (mn[a] - oo) / dd, t2 = (mx[a] - oo) / dd; if (t1 > t2) { const s = t1; t1 = t2; t2 = s; }
      tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
      if (tmin > tmax) return -1;
    }
  }
  return tmin;
}

// ———————— 粒子、弹道、抛壳、冲击波、3D刀芒 ————————
export class Particles {
  constructor(scene, n = 120) {
    this.scene = scene; this.items = [];
    const g = new THREE.SphereGeometry(0.04, 6, 4);
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true }));
      m.visible = false; scene.add(m);
      this.items.push({ m, v: new THREE.Vector3(), life: 0, max: 1, grav: 9 });
    }
    this.tracers = [];
    const tg = new THREE.CylinderGeometry(0.013, 0.013, 1, 4); tg.rotateX(Math.PI / 2); tg.translate(0, 0, 0.5);
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(tg, new THREE.MeshBasicMaterial({ color: 0xffe0a0, transparent: true }));
      m.visible = false; scene.add(m);
      this.tracers.push({ m, life: 0 });
    }
    // 抛弹壳池（黄铜弹壳 / 霰弹红壳）
    this.shells = [];
    const shg = new THREE.CylinderGeometry(0.011, 0.011, 0.044, 6);
    shg.rotateZ(Math.PI / 2);
    for (let i = 0; i < 36; i++) {
      const m = new THREE.Mesh(shg, new THREE.MeshStandardMaterial({ color: 0xf4c84e, emissive: 0x4a3208, emissiveIntensity: 0.35, metalness: 0.72, roughness: 0.28, transparent: true }));
      m.visible = false; scene.add(m);
      this.shells.push({ m, v: new THREE.Vector3(), rv: new THREE.Vector3(), life: 0, max: 0.9 });
    }
    this.waves = [];
    const wg = new THREE.RingGeometry(0.32, 0.46, 28);
    for (let i = 0; i < 12; i++) {
      const m = new THREE.Mesh(wg, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
      m.visible = false; m.renderOrder = 8; scene.add(m);
      this.waves.push({ m, life: 0, max: 0.3, s0: 0.3, s1: 1.8 });
    }
    this.arcs = [];
    const ag = new THREE.RingGeometry(0.55, 0.92, 24, 1, -0.9, 1.8);
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(ag, new THREE.MeshBasicMaterial({ color: 0xff7a1a, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
      m.visible = false; m.renderOrder = 8; scene.add(m);
      this.arcs.push({ m, life: 0, max: 0.32 });
    }
    // 淘汰冲天光柱
    this.beams = [];
    const bg = new THREE.CylinderGeometry(0.18, 0.42, 6.5, 14, 1, true); bg.translate(0, 3.25, 0);
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(bg, new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true, opacity: 0.65, side: THREE.DoubleSide, depthWrite: false }));
      m.visible = false; m.renderOrder = 8; scene.add(m);
      this.beams.push({ m, life: 0, max: 0.55 });
    }
    // 淘汰彩色星晶礼花
    this.stars = [];
    const sg = new THREE.OctahedronGeometry(0.085, 0);
    for (let i = 0; i < 48; i++) {
      const m = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true }));
      m.visible = false; scene.add(m);
      this.stars.push({ m, v: new THREE.Vector3(), rv: new THREE.Vector3(), life: 0, max: 1 });
    }
  }
  burst(pos, color, count, speed, size = 1, life = 0.5) {
    let c = 0;
    for (const p of this.items) {
      if (p.life > 0) continue;
      p.life = p.max = life * (0.6 + Math.random() * 0.6);
      p.m.position.copy(pos); p.m.visible = true; p.m.material.color.setHex(color); p.m.scale.setScalar(size * (0.6 + Math.random() * 0.8));
      p.v.set(Math.random() - 0.5, Math.random() * 0.8 + 0.1, Math.random() - 0.5).normalize().multiplyScalar(speed * (0.4 + Math.random()));
      if (++c >= count) break;
    }
  }
  tracer(from, to, color = 0xffe0a0) {
    for (const t of this.tracers) {
      if (t.life > 0) continue;
      t.life = 0.08; t.m.visible = true; t.m.material.color.setHex(color);
      t.m.position.copy(from); t.m.lookAt(to); t.m.scale.set(1, 1, from.distanceTo(to));
      return;
    }
  }
  shell(pos, rightDir, upDir, fwdDir, kind = 'ar') {
    for (const s of this.shells) {
      if (s.life > 0) continue;
      s.life = s.max = 0.75 + Math.random() * 0.25;
      s.m.position.copy(pos);
      s.m.visible = true;
      s.m.material.opacity = 1;
      const isShotgun = kind === 'shotgun';
      s.m.material.color.setHex(isShotgun ? 0xdc3522 : 0xf0c24d);
      s.m.scale.set(isShotgun ? 1.6 : 1.0, isShotgun ? 1.5 : 1.0, isShotgun ? 1.5 : 1.0);
      const rSpd = 2.0 + Math.random() * 1.1;
      const uSpd = 1.4 + Math.random() * 0.8;
      const fSpd = (Math.random() - 0.35) * 0.8;
      s.v.set(
        rightDir.x * rSpd + upDir.x * uSpd + fwdDir.x * fSpd,
        rightDir.y * rSpd + upDir.y * uSpd + fwdDir.y * fSpd,
        rightDir.z * rSpd + upDir.z * uSpd + fwdDir.z * fSpd
      );
      s.rv.set(12 + Math.random() * 14, 10 + Math.random() * 14, 14 + Math.random() * 14);
      return;
    }
  }
  shockwave(pos, color = 0xffffff, maxScale = 1.6, dur = 0.28) {
    for (const w of this.waves) {
      if (w.life > 0) continue;
      w.life = w.max = dur; w.s0 = 0.3; w.s1 = maxScale;
      w.m.position.copy(pos); w.m.material.color.setHex(color); w.m.material.opacity = 0.95;
      w.m.scale.setScalar(w.s0); w.m.visible = true;
      return;
    }
  }
  slashArc(pos, quat, color = 0xff7a1a) {
    for (const a of this.arcs) {
      if (a.life > 0) continue;
      a.life = a.max = 0.32;
      a.m.position.copy(pos); a.m.quaternion.copy(quat);
      a.m.rotateZ((Math.random() - 0.5) * 0.8); a.m.rotateX(0.35);
      a.m.material.color.setHex(color); a.m.material.opacity = 0.9;
      a.m.scale.setScalar(0.85); a.m.visible = true;
      return;
    }
  }
  /** 击败淘汰特效：冲天光柱 + 双扩散冲击波 + 炫彩星晶礼花 */
  elimBurst(pos, tierColor = 0xf55b00) {
    for (const b of this.beams) {
      if (b.life > 0) continue;
      b.life = b.max = 0.55;
      b.m.position.set(pos.x, Math.max(0, pos.y - 0.85), pos.z);
      b.m.material.color.setHex(tierColor || 0xffd23a);
      b.m.material.opacity = 0.65;
      b.m.scale.set(1.2, 0.3, 1.2); b.m.visible = true;
      break;
    }
    this.shockwave(pos, tierColor || 0xffd23a, 2.2, 0.38);
    this.shockwave(new THREE.Vector3(pos.x, Math.max(0.06, pos.y - 0.7), pos.z), 0xff8a1a, 2.7, 0.45);
    this.burst(pos, 0xffffff, 14, 6.2, 1.25, 0.55);
    const cols = [0xffd23a, 0xf55b00, 0xf7d156, 0x38bdf8, tierColor || 0xff7a1a];
    let c = 0;
    for (const s of this.stars) {
      if (s.life > 0) continue;
      s.life = s.max = 0.65 + Math.random() * 0.45;
      s.m.position.copy(pos); s.m.visible = true;
      s.m.material.color.setHex(cols[c % cols.length]);
      s.m.scale.setScalar(0.8 + Math.random() * 0.8);
      s.v.set((Math.random() - 0.5) * 2, 0.6 + Math.random() * 1.4, (Math.random() - 0.5) * 2).normalize().multiplyScalar(4.5 + Math.random() * 5.0);
      s.rv.set(Math.random() * 12, Math.random() * 12, Math.random() * 12);
      if (++c >= 28) break;
    }
  }
  update(dt, camQuat) {
    for (const p of this.items) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) { p.m.visible = false; continue; }
      p.v.y -= p.grav * dt; p.m.position.addScaledVector(p.v, dt);
      if (p.m.position.y < 0.02) { p.m.position.y = 0.02; p.v.multiplyScalar(0.4); p.v.y = Math.abs(p.v.y) * 0.3; }
      p.m.material.opacity = Math.min(1, p.life / p.max * 1.5);
    }
    for (const t of this.tracers) {
      if (t.life <= 0) continue;
      t.life -= dt; t.m.material.opacity = Math.max(0, t.life / 0.08);
      if (t.life <= 0) t.m.visible = false;
    }
    for (const s of this.shells) {
      if (s.life <= 0) continue;
      s.life -= dt;
      if (s.life <= 0) { s.m.visible = false; continue; }
      s.v.y -= 14 * dt;
      s.m.position.addScaledVector(s.v, dt);
      if (s.m.position.y < 0.02) {
        s.m.position.y = 0.02;
        s.v.y = Math.abs(s.v.y) * 0.38;
        s.v.x *= 0.6; s.v.z *= 0.6;
        s.rv.multiplyScalar(0.6);
      }
      s.m.rotation.x += s.rv.x * dt;
      s.m.rotation.y += s.rv.y * dt;
      s.m.rotation.z += s.rv.z * dt;
      s.m.material.opacity = Math.min(1, (s.life / s.max) * 2.2);
    }
    for (const w of this.waves) {
      if (w.life <= 0) continue;
      w.life -= dt;
      if (w.life <= 0) { w.m.visible = false; continue; }
      const k = 1 - w.life / w.max;
      w.m.scale.setScalar(w.s0 + (w.s1 - w.s0) * Math.sqrt(k));
      w.m.material.opacity = (1 - k) * 0.9;
      if (camQuat) w.m.quaternion.copy(camQuat);
    }
    for (const a of this.arcs) {
      if (a.life <= 0) continue;
      a.life -= dt;
      if (a.life <= 0) { a.m.visible = false; continue; }
      const k = 1 - a.life / a.max;
      a.m.scale.setScalar(0.85 + k * 0.55);
      a.m.material.opacity = (1 - k) * 0.85;
    }
    for (const b of this.beams) {
      if (b.life <= 0) continue;
      b.life -= dt;
      if (b.life <= 0) { b.m.visible = false; continue; }
      const k = 1 - b.life / b.max;
      b.m.scale.set(Math.max(0.15, 1.3 - k * 1.1), 0.3 + k * 0.9, Math.max(0.15, 1.3 - k * 1.1));
      b.m.material.opacity = (1 - k) * 0.62;
    }
    for (const s of this.stars) {
      if (s.life <= 0) continue;
      s.life -= dt;
      if (s.life <= 0) { s.m.visible = false; continue; }
      s.v.y -= 13 * dt;
      s.m.position.addScaledVector(s.v, dt);
      if (s.m.position.y < 0.05) { s.m.position.y = 0.05; s.v.y = Math.abs(s.v.y) * 0.45; s.v.x *= 0.7; s.v.z *= 0.7; }
      s.m.rotation.x += s.rv.x * dt; s.m.rotation.y += s.rv.y * dt; s.m.rotation.z += s.rv.z * dt;
      s.m.material.opacity = Math.min(1, (s.life / s.max) * 1.6);
    }
  }
}

// ———————— 奶娃程序化贴图与共享几何体 ————————
let BODY_TEX = null, LIMB_TEX = null, BODY_GEO = null;
const NAME_TEX = {};

function getNaiwaBodyTex() {
  if (BODY_TEX) return BODY_TEX;
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1024;
  const x = c.getContext('2d');
  // 暖香蕉奶黄竖向渐变（顶亮奶黄 -> 胸肩暖黄 -> 下腹暖金黄）
  const g = x.createLinearGradient(0, 0, 0, 1024);
  g.addColorStop(0.00, '#fff08a');
  g.addColorStop(0.14, '#fce068');
  g.addColorStop(0.38, '#fad353');
  g.addColorStop(0.65, '#f2be42');
  g.addColorStop(1.00, '#e2a532');
  x.fillStyle = g; x.fillRect(0, 0, 1024, 1024);

  // 正前方奶白大肚皮（cx=512, cy=614 -> 对应物理 y≈0.965，rx=175, ry=185，留出下腹黄色带）
  const bg = x.createRadialGradient(512, 614, 60, 512, 614, 185);
  bg.addColorStop(0.00, '#f8f4ea');
  bg.addColorStop(0.80, '#f5f0e2');
  bg.addColorStop(0.95, 'rgba(245,240,226,0.55)');
  bg.addColorStop(1.00, 'rgba(245,240,226,0)');
  x.save();
  x.translate(512, 614); x.scale(0.96, 1.01); x.translate(-512, -614);
  x.fillStyle = bg; x.beginPath(); x.arc(512, 614, 185, 0, Math.PI * 2); x.fill();
  x.restore();

  // 温柔小微笑嘴（cx=512, cy=192 -> 对应物理 y≈1.485）
  x.strokeStyle = '#4b3d2b';
  x.lineWidth = 7;
  x.lineCap = 'round';
  x.beginPath();
  x.arc(512, 168, 42, Math.PI * 0.30, Math.PI * 0.70);
  x.stroke();

  BODY_TEX = new THREE.CanvasTexture(c);
  BODY_TEX.colorSpace = THREE.SRGBColorSpace;
  return BODY_TEX;
}

function getLimbTex() {
  if (LIMB_TEX) return LIMB_TEX;
  const c = document.createElement('canvas'); c.width = 64; c.height = 256;
  const x = c.getContext('2d');
  // 顶部亮黄自然过渡到底部暗灰棕手脚
  const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0.00, '#f9d254');
  g.addColorStop(0.45, '#ecb53f');
  g.addColorStop(0.78, '#6e6051');
  g.addColorStop(1.00, '#494139');
  x.fillStyle = g; x.fillRect(0, 0, 64, 256);
  LIMB_TEX = new THREE.CanvasTexture(c);
  LIMB_TEX.colorSpace = THREE.SRGBColorSpace;
  return LIMB_TEX;
}

function getNaiwaBodyGeo() {
  if (BODY_GEO) return BODY_GEO;
  const profile = [
    [0.01, 0.46], [0.18, 0.48], [0.30, 0.54], [0.40, 0.66],
    [0.44, 0.80], [0.43, 0.96], [0.38, 1.12], [0.30, 1.24],
    [0.23, 1.36], [0.195, 1.48], [0.190, 1.59], [0.165, 1.66],
    [0.110, 1.70], [0.0, 1.72],
  ].map(([r, y]) => new THREE.Vector2(r, y));
  // phiStart = -Math.PI 使 u=0.5 精确落在 +Z 正前方
  const geo = new THREE.LatheGeometry(profile, 32, -Math.PI, Math.PI * 2);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    const y = pos.getY(i);
    let z = pos.getZ(i);
    // 严格线性校准 UV 的 v，使贴图高度与物理 y 对应
    uv.setY(i, Math.max(0, Math.min(1, (y - 0.46) / 1.26)));
    const rApprox = Math.max(0.14, Math.hypot(x, z));
    if (y >= 0.65 && y <= 1.25) x *= 1.06;
    z *= 0.84;
    if (z > 0 && y >= 0.54 && y <= 1.30) {
      const ty = (y - 0.54) / 0.76;
      const bulge = Math.sin(ty * Math.PI) * Math.max(0, z / rApprox);
      z += 0.135 * bulge;
    } else if (z < 0 && y >= 0.54 && y <= 1.26) {
      const ty = (y - 0.54) / 0.72;
      z -= 0.03 * Math.sin(ty * Math.PI) * Math.max(0, -z / rApprox);
    }
    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  BODY_GEO = geo;
  return BODY_GEO;
}

function getNameTex(label, accent = '#F55B00') {
  const key = label + '|' + accent;
  if (NAME_TEX[key]) return NAME_TEX[key];
  const c = document.createElement('canvas'); c.width = 256; c.height = 64;
  const x = c.getContext('2d');
  x.fillStyle = 'rgba(22, 26, 32, 0.78)'; x.fillRect(8, 8, 240, 48);
  x.fillStyle = accent; x.fillRect(8, 8, 10, 48);
  x.fillStyle = '#ffffff'; x.font = 'bold 26px "Microsoft YaHei", sans-serif';
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(label || '奶娃', 134, 33);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  NAME_TEX[key] = t; return t;
}

const MAT_CACHE = new Map();
function sharedMat(key, factory) {
  if (!MAT_CACHE.has(key)) MAT_CACHE.set(key, factory());
  return MAT_CACHE.get(key);
}

/** 构造 1 只带可动关节与指定姿势的奶娃 3D 角色（支持普通 / 暴走 / 金运 / Boss） */
function buildNaiwa(pose, opts = {}) {
  const g = new THREE.Group();
  const bodyRoot = new THREE.Group();
  g.add(bodyRoot);

  const hitFlashMats = [];
  const isGold = !!opts.gold;
  const isBoss = !!opts.boss;
  const isRush = opts.role === 'rush';
  const baseEmissive = isGold ? 0x99700a : isBoss ? 0x6b2010 : 0x5a4414;
  const baseEmInt = isGold ? 0.55 : 0.24;
  const bodyMat = new THREE.MeshStandardMaterial({
    map: getNaiwaBodyTex(),
    color: isGold ? 0xffdf6b : isBoss ? 0xffe4b8 : 0xffffff,
    roughness: isGold ? 0.35 : 0.62, metalness: isGold ? 0.35 : 0,
    emissive: baseEmissive, emissiveIntensity: baseEmInt,
  });
  const limbMat = new THREE.MeshStandardMaterial({
    map: getLimbTex(),
    color: isGold ? 0xffdf6b : 0xffffff,
    roughness: isGold ? 0.35 : 0.64, metalness: isGold ? 0.3 : 0,
    emissive: baseEmissive, emissiveIntensity: baseEmInt,
  });
  hitFlashMats.push(bodyMat, limbMat);

  const darkPawMat = sharedMat('paw', () => new THREE.MeshStandardMaterial({ color: 0x4e443a, roughness: 0.78, metalness: 0.03 }));
  const shoulderMat = sharedMat('shd', () => new THREE.MeshStandardMaterial({ color: 0xf9d254, roughness: 0.64, emissive: 0x5a4414, emissiveIntensity: 0.24 }));
  const eyeGreenMat = sharedMat('eg', () => new THREE.MeshStandardMaterial({ color: 0x7ebc73, roughness: 0.42, emissive: 0x162b12, emissiveIntensity: 0.35 }));
  const eyeBlackMat = sharedMat('eb', () => new THREE.MeshBasicMaterial({ color: 0x111512 }));
  const eyeHiMat = sharedMat('eh', () => new THREE.MeshBasicMaterial({ color: 0xffffff }));

  // 1. 圆润梨形胖肚主体
  const torso = new THREE.Mesh(getNaiwaBodyGeo(), bodyMat);
  bodyRoot.add(torso);

  // 2. 绿色凸眼（大号黑瞳孔 + 微光小白高光）
  const face = new THREE.Group();
  bodyRoot.add(face);
  for (const sx of [-1, 1]) {
    const eye = new THREE.Group();
    eye.position.set(sx * 0.095, 1.585, 0.148);
    eye.rotation.y = sx * 0.30;
    const white = new THREE.Mesh(new THREE.SphereGeometry(0.052, 16, 14), eyeGreenMat);
    white.scale.set(0.96, 1.04, 0.76); eye.add(white);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.036, 14, 12), eyeBlackMat);
    pupil.scale.set(0.95, 1.02, 0.55); pupil.position.set(0, 0, 0.022); eye.add(pupil);
    const hi = new THREE.Mesh(new THREE.SphereGeometry(0.0075, 8, 6), eyeHiMat);
    hi.position.set(0.011, 0.012, 0.038); eye.add(hi);
    face.add(eye);
  }

  // 3. 饱满弯曲小短臂 + 灰棕圆爪
  const upGeo = sharedMat('upGeo2', () => new THREE.CylinderGeometry(0.102, 0.080, 0.27, 14));
  const loGeo = sharedMat('loGeo2', () => new THREE.CylinderGeometry(0.078, 0.058, 0.24, 14));
  const fGeo = sharedMat('fGeo2', () => new THREE.SphereGeometry(0.019, 8, 6));
  const palmGeo = sharedMat('pGeo2', () => new THREE.SphereGeometry(0.056, 12, 10));
  function makeArm(sx) {
    const pivot = new THREE.Group();
    pivot.position.set(sx * 0.315, 1.15, 0.01);
    const sh = new THREE.Mesh(new THREE.SphereGeometry(0.112, 14, 12), shoulderMat);
    pivot.add(sh);
    const upper = new THREE.Mesh(upGeo, shoulderMat);
    upper.position.set(0, -0.135, 0);
    pivot.add(upper);
    const elbow = new THREE.Group();
    elbow.position.set(0, -0.25, 0);
    pivot.add(elbow);
    const lower = new THREE.Mesh(loGeo, limbMat);
    lower.position.set(0, -0.11, 0);
    elbow.add(lower);
    const palm = new THREE.Mesh(palmGeo, darkPawMat);
    palm.scale.set(0.88, 1.12, 0.96);
    palm.position.set(0, -0.22, 0);
    elbow.add(palm);
    for (let fi = -1; fi <= 1; fi++) {
      const f = new THREE.Mesh(fGeo, darkPawMat);
      f.scale.set(0.82, 1.5, 0.82);
      f.position.set(sx * -0.008, -0.275, fi * 0.025);
      elbow.add(f);
    }
    const thumb = new THREE.Mesh(fGeo, darkPawMat);
    thumb.scale.set(0.75, 1.35, 0.75);
    thumb.position.set(sx * -0.024, -0.25, 0.042);
    elbow.add(thumb);
    bodyRoot.add(pivot);
    return { pivot, elbow };
  }
  const armLObj = makeArm(-1), armRObj = makeArm(1);
  const armL = armLObj.pivot, armR = armRObj.pivot;

  // 4. 宽锥大腿 + 大号三趾扁平脚掌
  const legGeo = sharedMat('legGeo2', () => new THREE.CylinderGeometry(0.145, 0.056, 0.50, 16));
  const toeGeo = sharedMat('toeGeo2', () => new THREE.CylinderGeometry(0.015, 0.022, 0.14, 8));
  const footGeo = sharedMat('footGeo2', () => new THREE.BoxGeometry(0.13, 0.045, 0.20));
  function makeLeg(sx) {
    const pivot = new THREE.Group();
    pivot.position.set(sx * 0.175, 0.56, -0.01);
    const shaft = new THREE.Mesh(legGeo, limbMat);
    shaft.position.set(0, -0.25, 0);
    pivot.add(shaft);
    const foot = new THREE.Group();
    foot.position.set(0, -0.51, 0.04);
    const heel = new THREE.Mesh(footGeo, darkPawMat);
    heel.position.set(0, 0, 0.02);
    foot.add(heel);
    for (let ti = -1; ti <= 1; ti++) {
      const toe = new THREE.Mesh(toeGeo, darkPawMat);
      toe.rotation.x = Math.PI / 2;
      toe.rotation.z = ti * -0.32;
      toe.position.set(ti * 0.052, -0.006, 0.125);
      foot.add(toe);
    }
    pivot.add(foot);
    bodyRoot.add(pivot);
    return pivot;
  }
  const legL = makeLeg(-1), legR = makeLeg(1);

  // 5. 按姿势预设初始站姿（对齐参考图与 5 种动态）
  if (pose === 'stand') {
    armL.rotation.set(0.06, 0, -0.22); armR.rotation.set(0.06, 0, 0.22);
    armLObj.elbow.rotation.z = 0.28; armRObj.elbow.rotation.z = -0.28;
    legL.rotation.z = -0.09; legR.rotation.z = 0.09;
  } else if (pose === 'cheer') {
    armL.rotation.set(0.12, 0, -2.35); armR.rotation.set(0.12, 0, 2.35);
    legL.rotation.z = -0.10; legR.rotation.z = 0.10;
  } else if (pose === 'sassy') {
    armL.rotation.set(0, 0, -0.85); armR.rotation.set(0, 0, 0.85);
    armLObj.elbow.rotation.z = 1.65; armRObj.elbow.rotation.z = -1.65;
    legL.rotation.z = -0.12; legR.rotation.z = 0.12;
  } else if (pose === 'run') {
    bodyRoot.rotation.x = 0.22;
    armL.rotation.set(-0.65, 0, -0.24); armR.rotation.set(0.65, 0, 0.24);
    legL.rotation.x = 0.55; legR.rotation.x = -0.55;
  } else if (pose === 'squat') {
    armL.rotation.set(0.1, 0, -1.25); armR.rotation.set(0.1, 0, 1.25);
    legL.rotation.set(-0.35, 0, -0.22); legR.rotation.set(-0.35, 0, 0.22);
    bodyRoot.position.y = -0.08;
  }

  // 6. 脚底护甲光环（白/蓝/紫/红/金）+ 角色专属标识（Boss 王冠 / 金运星 / 暴走肩环）
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.42, 18), new THREE.MeshBasicMaterial({ color: 0x2a2622, transparent: true, opacity: 0.24 }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.012; g.add(shadow);

  const shieldRingMat = new THREE.MeshBasicMaterial({ color: 0xe8e8e8 });
  const shieldRing = new THREE.Mesh(new THREE.TorusGeometry(0.50, 0.024, 8, 30), shieldRingMat);
  shieldRing.rotation.x = Math.PI / 2;
  shieldRing.position.set(0, 0.025, 0);
  g.add(shieldRing);

  let bossRing = null;
  if (isBoss) {
    bossRing = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.032, 8, 32), new THREE.MeshBasicMaterial({ color: 0xff3b30 }));
    bossRing.rotation.x = Math.PI / 2; bossRing.position.set(0, 0.04, 0); g.add(bossRing);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.10, 0.14, 5), new THREE.MeshStandardMaterial({ color: 0xffd23a, emissive: 0xf59e0b, emissiveIntensity: 0.6, metalness: 0.5 }));
    crown.position.set(0, 1.78, 0); bodyRoot.add(crown);
  } else if (isGold) {
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.13, 0), new THREE.MeshBasicMaterial({ color: 0xffe45c }));
    star.position.set(0, 1.85, 0); bodyRoot.add(star);
  } else if (isRush) {
    const rushBand = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.022, 8, 20), new THREE.MeshBasicMaterial({ color: 0xff4500 }));
    rushBand.rotation.x = Math.PI / 2; rushBand.position.set(0, 1.18, 0); bodyRoot.add(rushBand);
  }

  // 7. 头顶名牌 + 护甲血条
  const bar = new THREE.Group();
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.095), new THREE.MeshBasicMaterial({ color: 0x1a1e24, depthTest: false, transparent: true, opacity: 0.85 }));
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.042), new THREE.MeshBasicMaterial({ color: 0xffffff, depthTest: false }));
  const hp = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.042), new THREE.MeshBasicMaterial({ color: 0xffffff, depthTest: false }));
  sh.position.set(0, 0.018, 0.001); hp.position.set(0, -0.018, 0.001);
  const tagLabel = opts.label || (isRush ? '暴走突击' : POSE_NAMES[pose] || '奶娃');
  const tagAccent = isGold ? '#f59e0b' : isBoss ? '#ff3b3b' : isRush ? '#ff6b00' : '#F55B00';
  const namePlane = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 0.28), new THREE.MeshBasicMaterial({ map: getNameTex(tagLabel, tagAccent), transparent: true, depthTest: false }));
  namePlane.position.set(0, 0.20, 0.001);
  [bg, sh, hp, namePlane].forEach(m => { m.renderOrder = 7; bar.add(m); });
  bar.position.y = isBoss ? 2.08 : 1.98; g.add(bar);

  const scale = opts.scale || 1;
  if (scale !== 1) g.scale.setScalar(scale);

  return {
    g, bodyRoot, face, legL, legR, armL, armR,
    hitFlashMats, baseEmissive, baseEmInt, shieldRing, shieldRingMat, bossRing,
    bar, shBar: sh, hpBar: hp, pose, scale,
  };
}

export class Enemies {
  constructor(scene, world, particles) {
    this.scene = scene; this.world = world; this.fx = particles;
    this.list = []; this.projectiles = []; this.queue = [];
    this.mode = 'free'; this.wave = 0; this.waveTimer = 0;
    this.prep = false; this.stageTimeLeft = 0;
    this.expoElapsed = 0; this.expoGoldCd = 32; this.expoFever = false; this._expoSeq = 0;
    this.threatOn = false;
    this.onWave = null; this.onFever = null; this.onStageTimeout = null;
    this.onDmKill = null; this.dmRoster = [];
    this._v = new THREE.Vector3();
    this._tmpPos = new THREE.Vector3();
    this.projGeo = new THREE.SphereGeometry(0.12, 8, 6);
    this.projMat = new THREE.MeshBasicMaterial({ color: 0xff3030 });
    this.flickSpots = [[-10, -18, 0], [12, -22, 0], [-18, -30, 0], [20, -35, 0], [0, -45, 0], [-22, -8, 3.2], [6, -30, 0], [-8, -55, 0], [28, -48, 0], [-30, -45, 0]];
    this.duelSpots = [
      [-9.5, -22.2], [9.5, -23.1], [0, -30.8], [-19.2, -34.8], [16.0, -34.8],
      [-15.5, -21.3], [15.5, -21.3], [15.0, -28.0], [-8.5, -39.8], [8.5, -39.8],
    ];
  }

  setThreatHighlight(on) { this.threatOn = !!on; }

  clear() {
    for (const e of this.list) this.scene.remove(e.model.g);
    this.list = []; this.queue = [];
    for (const p of this.projectiles) this.scene.remove(p.m);
    this.projectiles = [];
  }

  spawn(x, z, armor, opts = {}) {
    const pose = opts.pose || NAIWA_POSES[Math.floor(Math.random() * NAIWA_POSES.length)];
    const model = buildNaiwa(pose, opts);
    const shield = opts.shield ?? ARMOR[armor].hp;
    const maxHp = opts.hp ?? 100;
    const e = {
      model, type: pose, pose, x, z, y: opts.y || 0, armor,
      maxShield: shield, shield, maxHp, hp: maxHp, scale: opts.scale || 1,
      role: opts.role || (opts.duel ? 'cover' : 'normal'),
      boss: !!opts.boss, gold: !!opts.gold, fanCount: opts.fanCount || 1,
      ttl: opts.ttl ?? -1, bossJumpCd: 3.5 + Math.random() * 2,
      expoKind: opts.expoKind || '', expoPts: opts.expoPts || 0,
      alive: true, deadT: 0, strafe: !!opts.strafe, minX: opts.minX ?? x - 8, maxX: opts.maxX ?? x + 8, vx: 0, vz: 0, dir: Math.random() < 0.5 ? -1 : 1,
      speed: opts.speed || 4, changeT: 0, stopT: 0, crouch: 0, crouchT: 0, shoot: !!opts.shoot, fireT: 0.9 + Math.random() * 1.4, hitFlash: 0, hitFlashColor: 0xffffff, hitKick: 0, headKick: 0, hitTwist: 0,
      respawnT: opts.respawnT ?? 3, jumpV: 0, spot: opts.spot ?? -1, home: [x, z, opts.y || 0], opts: { ...opts, pose },
      phase: Math.random() * 6, kbVx: 0, kbVz: 0, staggerT: 0, _popFx: false,
      duel: !!opts.duel, coverX: x, duelState: 'cover', duelT: opts.duelT ?? (0.4 + Math.random() * 0.8), peekDir: Math.random() < 0.5 ? -1 : 1, burstLeft: 0,
      noLosT: 0, losCd: 0.1 + Math.random() * 0.2, hasLos: true, pursuing: false, stuckT: 0, bypassDir: Math.random() < 0.5 ? -1 : 1,
      dm: !!opts.dm, dmName: opts.dmName || '', dmRecord: opts.dmRecord || null,
      dmTarget: null, dmScanCd: Math.random() * 0.25, dmWp: null, dmYaw: Math.random() * Math.PI * 2,
    };
    model.shieldRingMat.color.setHex(ARMOR[armor].color);
    model.g.position.set(x, e.y, z);
    this.scene.add(model.g);
    this._barUpdate(e);
    this.list.push(e);
    return e;
  }

  setMode(mode) {
    this.clear(); this.mode = mode; this.wave = 0; this.waveTimer = 0;
    this.prep = false; this.stageTimeLeft = 0;
    this.expoElapsed = 0; this.expoGoldCd = 32; this.expoFever = false; this._expoSeq = 0;
    if (mode === 'free') {
      this.spawn(-6, -15, 1, { respawnT: 2, pose: 'stand' });
      this.spawn(8, -30, 2, { respawnT: 2, pose: 'cheer' });
      this.spawn(-14, -50, 3, { respawnT: 2, pose: 'sassy' });
      this.spawn(0, -25, 3, { strafe: true, minX: -14, maxX: 14, speed: 4, respawnT: 2, pose: 'run' });
      this.spawn(0, -40, 4, { strafe: true, minX: -18, maxX: 18, speed: 5.5, respawnT: 2, pose: 'squat' });
    } else if (mode === 'track') {
      this.spawn(-6, -22, 3, { strafe: true, minX: -14, maxX: 14, speed: 5, respawnT: 0.8, pose: 'run' });
      this.spawn(6, -30, 4, { strafe: true, minX: -18, maxX: 18, speed: 6, respawnT: 0.8, pose: 'squat' });
    } else if (mode === 'flick') {
      for (let i = 0; i < 4; i++) this._spawnFlick(NAIWA_POSES[i % NAIWA_POSES.length]);
    } else if (mode === 'wave') {
      // 闯关模式进入备战整备：地面选配件 + 射击靶牌开第 1 关
      this.prep = true;
      this.world.setStageCovers(false);
    } else if (mode === 'expo100') {
      this._spawnExpoTarget('normal', -16);
      this._spawnExpoTarget('normal', -22);
      this._spawnExpoTarget('normal', -28);
    } else if (mode === 'duel') {
      this._nextDuel();
    } else if (mode === 'dm') {
      this.dmRoster = [];
      const spawns = this.world.dmSpawns || [];
      // 14 名 AI 奶娃 + 1 名玩家 = 15 人大地图混战死斗
      for (let i = 0; i < DM_BOT_NAMES.length; i++) {
        const name = DM_BOT_NAMES[i];
        const rec = { name, kills: 0, deaths: 0, isPlayer: false };
        this.dmRoster.push(rec);
        const sp = spawns[(i * 2) % spawns.length] || { x: (i - 7) * 6, z: -20 };
        const armorTier = i % 3 === 0 ? 3 : 2;
        const speed = 5.0 + (i % 4) * 0.45;
        const e = this.spawn(sp.x, sp.z, armorTier, {
          dm: true, dmName: name, dmRecord: rec, label: name,
          shoot: true, respawnT: 3.0, speed,
          pose: NAIWA_POSES[i % NAIWA_POSES.length],
        });
        e.dmWp = this._pickRandomDmWaypoint(e.x, e.z);
      }
    }
  }

  _pickRandomDmWaypoint(curX, curZ) {
    const pts = this.world.dmSpawns || [];
    if (!pts.length) return { x: 0, z: 0 };
    for (let tries = 0; tries < 8; tries++) {
      const p = pts[(Math.random() * pts.length) | 0];
      if (Math.hypot(p.x - curX, p.z - curZ) > 16) return { x: p.x, z: p.z };
    }
    const p = pts[(Math.random() * pts.length) | 0];
    return { x: p.x, z: p.z };
  }

  /** 为玩家或 AI 挑选“周围最无人”的安全复活点（最大化到所有存活角色的最近距离） */
  pickSafeDmSpawn(player, excludeBot = null, includePlayer = true) {
    const pts = this.world.dmSpawns || [{ x: 0, z: 0 }];
    const scored = [];
    for (const p of pts) {
      let minD = 9999;
      if (includePlayer && player && player.alive) {
        const dp = Math.hypot(p.x - player.pos.x, p.z - player.pos.z);
        if (dp < minD) minD = dp;
      }
      for (const e of this.list) {
        if (!e.alive || e === excludeBot) continue;
        const db = Math.hypot(p.x - e.x, p.z - e.z);
        if (db < minD) minD = db;
      }
      scored.push({ x: p.x, z: p.z, minD });
    }
    scored.sort((a, b) => b.minD - a.minD);
    const pool = scored.slice(0, Math.min(3, scored.length));
    const pick = pool[(Math.random() * pool.length) | 0] || { x: 0, z: 0, minD: 99 };
    // 复活朝向大致面向地图中心，避免面壁
    const yaw = Math.atan2(pick.x, pick.z) + (Math.random() - 0.5) * 0.35;
    return { x: pick.x, z: pick.z, yaw, minD: pick.minD };
  }

  pickSafeSpawnForPlayer(player) {
    return this.pickSafeDmSpawn(player, null, false);
  }

  getDmLeaderboard(playerKills, playerDeaths) {
    const all = [
      { name: '你（玩家）', kills: playerKills, deaths: playerDeaths, isPlayer: true },
      ...this.dmRoster,
    ];
    all.sort((a, b) => (b.kills - a.kills) || (a.deaths - b.deaths) || (a.isPlayer ? -1 : 1));
    const rank = all.findIndex(r => r.isPlayer) + 1;
    return { board: all, rank, total: all.length };
  }

  startCampaign() {
    if (this.mode !== 'wave' || !this.prep) return;
    this.prep = false;
    this._nextStage();
  }

  _nextStage() {
    this.wave++;
    let def;
    if (this.wave <= STAGE_DEFS.length) {
      def = STAGE_DEFS[this.wave - 1];
      this.stageTimeLeft = this.wave === 5 ? 75 : this.wave === 10 ? 90 : this.wave <= 4 ? 60 : 70;
    } else {
      const n = Math.min(12, 7 + Math.floor((this.wave - 10) / 2));
      const isBoss = this.wave % 5 === 0;
      const spawns = [];
      if (isBoss) {
        spawns.push({
          role: 'boss', x: 0, z: -32, armor: 4,
          shield: 340 + (this.wave - 10) * 30, hp: 500 + (this.wave - 10) * 40,
          scale: 1.65, fanCount: 5, label: `无尽奶娃王 Lv.${this.wave}`, pose: 'cheer',
        });
      }
      const coverCount = this.wave % 2 === 0 ? Math.min(4, Math.floor(n / 3)) : 0;
      for (let i = 0; i < coverCount; i++) spawns.push({ role: 'cover', spot: i, armor: 4, pose: NAIWA_POSES[(this.wave + i) % 5] });
      const rem = n - coverCount;
      for (let i = 0; i < rem; i++) {
        const x = rem > 1 ? -19 + (38 / (rem - 1)) * i : 0;
        const role = i % 2 === 0 ? 'rush' : 'normal';
        spawns.push({ role, x, z: -24 - (i % 3) * 7, armor: 4, pose: role === 'rush' ? 'run' : NAIWA_POSES[i % 5] });
      }
      def = { name: `无尽冲榜 · 第 ${this.wave} 关`, covers: coverCount > 0, isBoss, spawns };
      this.stageTimeLeft = 45;
    }

    this.world.setStageCovers(!!def.covers);
    for (let i = 0; i < def.spawns.length; i++) {
      const s = def.spawns[i];
      if (s.role === 'cover') {
        const [sx, sz] = this.duelSpots[(s.spot ?? 0) % 5];
        this.spawn(sx, sz, s.armor, {
          duel: true, role: 'cover', speed: 4.8 + Math.min(2.0, this.wave * 0.25), shoot: true, respawnT: -1,
          duelT: 0.35 + (i % 4) * 0.35 + Math.random() * 0.35, pose: s.pose || 'sassy',
        });
      } else if (s.role === 'boss') {
        sfx.bossSpawn();
        this._tmpPos.set(s.x, 0, s.z);
        this.world.collide(this._tmpPos, 0.85, 2.5);
        this.spawn(this._tmpPos.x, this._tmpPos.z, s.armor, {
          role: 'boss', boss: true, shield: s.shield, hp: s.hp, scale: s.scale, fanCount: s.fanCount,
          label: s.label, strafe: true, minX: -16, maxX: 16, speed: 3.6 + Math.min(1.5, this.wave * 0.1),
          shoot: true, respawnT: -1, pose: s.pose || 'cheer',
        });
      } else {
        this._tmpPos.set(s.x, 0, s.z);
        this.world.collide(this._tmpPos, 0.55, 1.7);
        const sx = this._tmpPos.x, sz = this._tmpPos.z;
        const isRush = s.role === 'rush';
        this.spawn(sx, sz, s.armor, {
          role: s.role, strafe: !isRush, minX: Math.max(-19.5, sx - 8), maxX: Math.min(19.5, sx + 8),
          speed: (isRush ? 5.6 : 3.4) + Math.min(2.4, this.wave * 0.2),
          shoot: true, respawnT: -1, pose: s.pose || (isRush ? 'run' : 'stand'),
        });
      }
    }
    if (this.onWave) this.onWave(this.wave, def.spawns.length, { name: def.name, isBoss: !!def.isBoss, endless: this.wave > 10 });
  }

  _spawnExpoTarget(kind, fixedZ = null) {
    const pose = kind === 'fast' ? 'run' : kind === 'gold' ? 'cheer' : NAIWA_POSES[Math.floor(Math.random() * 5)];
    if (kind === 'gold') {
      const x = (Math.random() - 0.5) * 26, z = -18 - Math.random() * 14;
      return this.spawn(x, z, 5, {
        shield: 40, hp: 60, strafe: true, minX: -20, maxX: 20, speed: 5.2,
        shoot: false, respawnT: -1, pose, gold: true, label: '金运奶娃 +600',
        ttl: 8.0, expoKind: 'gold', expoPts: 600,
      });
    }
    if (kind === 'far') {
      const x = (Math.random() - 0.5) * 40, z = fixedZ ?? (-44 - Math.random() * 14);
      return this.spawn(x, z, 0, {
        hp: 80, strafe: true, minX: -26, maxX: 26, speed: 2.4 + Math.random() * 0.9,
        shoot: false, respawnT: -1, pose, label: '远靶 +350',
        expoKind: 'far', expoPts: 350,
      });
    }
    if (kind === 'fast') {
      const x = (Math.random() - 0.5) * 32, z = fixedZ ?? (-20 - Math.random() * 15);
      return this.spawn(x, z, 2, {
        shield: 60, hp: 70, strafe: true, minX: -24, maxX: 24, speed: 6.2 + Math.random() * 1.4,
        shoot: false, respawnT: -1, pose, label: '疾速靶 +300',
        expoKind: 'fast', expoPts: 300,
      });
    }
    const x = (Math.random() - 0.5) * 28, z = fixedZ ?? (-15 - Math.random() * 15);
    return this.spawn(x, z, 1, {
      hp: 70, strafe: true, minX: -20, maxX: 20, speed: 3.6 + Math.random() * 1.1,
      shoot: false, respawnT: -1, pose, expoKind: 'normal', expoPts: 200,
    });
  }

  _nextDuel() {
    this.wave++;
    const lv = getCombatLevel();
    const n = Math.min(this.duelSpots.length, lv.duelCap, lv.duelBase + this.wave);
    const tier = Math.min(4, 1 + lv.armorBonus + Math.floor((this.wave - 1) / 2));
    for (let i = 0; i < n; i++) {
      const [sx, sz] = this.duelSpots[i];
      this.spawn(sx, sz, Math.min(4, tier + (i % 3 === 0 ? 1 : 0)), {
        duel: true, speed: (4.8 + this.wave * 0.35) * lv.speedMul, shoot: true, respawnT: -1,
        duelT: 0.35 + (i % 4) * 0.35 + Math.random() * 0.4,
        pose: NAIWA_POSES[(this.wave + i) % NAIWA_POSES.length],
      });
    }
    if (this.onWave) this.onWave(this.wave, n);
  }
  _spawnFlick(pose) {
    const used = new Set();
    for (const e of this.list) if (e.spot >= 0) used.add(e.spot);
    for (const q of this.queue) if (q.spot >= 0) used.add(q.spot);
    let i; do { i = Math.floor(Math.random() * this.flickSpots.length); } while (used.has(i));
    const s = this.flickSpots[i];
    this.spawn(s[0], s[1], Math.random() < 0.5 ? 1 : 2, { y: s[2], spot: i, respawnT: -1, pose });
  }

  _barUpdate(e) {
    const m = e.model;
    const sp = e.maxShield > 0 ? e.shield / e.maxShield : 0;
    m.shBar.visible = e.maxShield > 0 && e.shield > 0;
    m.shBar.scale.x = Math.max(0.001, sp); m.shBar.position.x = -0.46 * (1 - sp);
    m.shBar.material.color.setHex(ARMOR[e.armor].color);
    const hp = e.hp / (e.maxHp || 100);
    m.hpBar.scale.x = Math.max(0.001, hp); m.hpBar.position.x = -0.46 * (1 - hp);
    m.shieldRing.visible = e.shield > 0;
  }

  knockback(e, dirX, dirZ, force = 10, upVel = 4) {
    const k = e.boss ? 0.35 : 1.0;
    const l = Math.hypot(dirX, dirZ) || 1;
    e.kbVx = (dirX / l) * force * k;
    e.kbVz = (dirZ / l) * force * k;
    e.jumpV = Math.max(e.jumpV, upVel * k);
    e.staggerT = 0.35 * k;
  }

  /** 奶娃精准 Hitbox（按体型比例缩放，头部绿眼球 + 胖肚身躯 + 短腿） */
  raycast(o, d, max) {
    let best = null;
    const test = (t, e, part) => { if (t >= 0 && (!best || t < best.dist)) best = { enemy: e, part, dist: t }; };
    for (const e of this.list) {
      if (!e.alive) continue;
      const sc = e.scale || 1, k = (1 - e.crouch * 0.28) * sc, cx = e.x, cy = e.y, cz = e.z;
      test(raySphere(o, d, this._v.set(cx, cy + 1.58 * k, cz), 0.23 * sc, max), e, 'head');
      test(rayAABB(o, d, { x: cx - 0.38 * sc, y: cy + 0.56 * k, z: cz - 0.34 * sc }, { x: cx + 0.38 * sc, y: cy + 1.40 * k, z: cz + 0.38 * sc }, max), e, 'body');
      test(rayAABB(o, d, { x: cx - 0.28 * sc, y: cy, z: cz - 0.22 * sc }, { x: cx + 0.28 * sc, y: cy + 0.56 * k, z: cz + 0.22 * sc }, max), e, 'legs');
    }
    return best;
  }

  damage(e, part, dmg) {
    if (!e.alive) return null;
    if (part === 'legs') dmg *= 0.9;
    const wasShielded = e.shield > 0;
    let rest = dmg, shieldBroken = false;
    if (e.shield > 0) {
      const a = Math.min(e.shield, rest); e.shield -= a; rest -= a;
      if (e.shield <= 0) shieldBroken = true;
    }
    if (rest > 0) e.hp -= rest;
    // 受击物理猛烈后仰/侧拧抖动 + 破甲双冲击波与硬直
    e.hitKick = 1;
    e.hitTwist = (Math.random() < 0.5 ? -1 : 1) * (part === 'head' ? 1.25 : 0.9);
    if (part === 'head') e.headKick = 1;
    if (shieldBroken) {
      if (!e.boss) e.staggerT = Math.max(e.staggerT, 0.24);
      const ac = ARMOR[e.armor].color || 0x7dd3fc;
      const sp = new THREE.Vector3(e.x, e.y + 1.15 * (e.scale || 1), e.z);
      this.fx.shockwave(sp, ac, 2.3, 0.38);
      this.fx.shockwave(sp, 0xffffff, 1.5, 0.26);
    }
    let killed = false;
    if (e.hp <= 0) {
      e.hp = 0; killed = true; e.alive = false; e.deadT = 0;
      e.jumpV = Math.max(e.jumpV, e.boss ? 2.0 : 3.4);
      e._popFx = true;
      const col = e.gold ? 0xffd23a : e.boss ? 0xff3b30 : (ARMOR[e.armor].color || 0xf7d156);
      this.fx.elimBurst(new THREE.Vector3(e.x, e.y + 0.9 * (e.scale || 1), e.z), col);
      if (e.dmRecord) e.dmRecord.deaths++;
      if (e.gold) sfx.goldKill();
    }
    e.hitFlashColor = shieldBroken ? 0xffffff : wasShielded ? (ARMOR[e.armor].color || 0x7dd3fc) : 0xff3830;
    e.hitFlash = shieldBroken ? 0.20 : 0.14;
    this._barUpdate(e);
    return { dealt: dmg, shieldBroken, killed, wasShielded };
  }

  update(dt, player) {
    const pp = player.pos;
    const B = this.world.activeBounds || this.world.bounds;

    // 100 秒打靶动态补刷 + 金奶娃 + 25s FEVER
    if (this.mode === 'expo100') {
      this.expoElapsed += dt;
      if (!this.expoFever && this.expoElapsed >= 75) {
        this.expoFever = true;
        sfx.fever();
        this._spawnExpoTarget('gold');
        this.expoGoldCd = 10;
        if (this.onFever) this.onFever();
      }
      const desired = this.expoElapsed < 30 ? 3 : this.expoElapsed < 75 ? 4 : 5;
      const activeNonGold = this.list.filter(e => !e.gold).length;
      if (activeNonGold < desired) {
        if (this.expoElapsed < 30) {
          this._spawnExpoTarget('normal');
        } else {
          const seq = ['normal', 'fast', 'normal', 'far', 'fast'];
          this._spawnExpoTarget(seq[this._expoSeq++ % seq.length]);
        }
      }
      if (this.expoElapsed >= 30) {
        this.expoGoldCd -= dt;
        if (this.expoGoldCd <= 0) {
          const hasGold = this.list.some(e => e.gold && e.alive);
          if (!hasGold) this._spawnExpoTarget('gold');
          this.expoGoldCd = this.expoFever ? 10 : 13;
        }
      }
    }

    // 闯关模式每关限时检查（1~4关60s / 5关Boss75s / 6~9关70s / 10关Boss90s / 11+无尽45s）
    if (this.mode === 'wave' && !this.prep && this.wave > 0 && this.stageTimeLeft > 0 && this.list.some(e => e.alive)) {
      this.stageTimeLeft = Math.max(0, this.stageTimeLeft - dt);
      if (this.stageTimeLeft <= 0 && this.onStageTimeout) {
        this.onStageTimeout(this.wave);
        return;
      }
    }

    const duelLv = this.mode === 'duel' ? getCombatLevel() : null;

    for (let i = this.list.length - 1; i >= 0; i--) {
      const e = this.list[i], m = e.model;
      if (Math.abs(e.kbVx) > 0.05 || Math.abs(e.kbVz) > 0.05) {
        e.x = Math.max(B.minX + 1, Math.min(B.maxX - 1, e.x + e.kbVx * dt));
        e.z = Math.max(B.minZ + 1, Math.min(B.maxZ - 1, e.z + e.kbVz * dt));
        const damp = Math.pow(0.03, dt);
        e.kbVx *= damp; e.kbVz *= damp;
      }
      if (e.jumpV !== 0 || e.y > e.home[2]) {
        e.jumpV -= 18 * dt;
        e.y += e.jumpV * dt;
        if (e.y <= e.home[2]) { e.y = e.home[2]; e.jumpV = 0; }
      }

      if (e.alive) {
        if (e.ttl > 0) {
          e.ttl -= dt;
          if (e.ttl <= 0) {
            e.alive = false; e.deadT = 0.72; e.respawnT = -1;
            this.fx.burst(new THREE.Vector3(e.x, e.y + 1.0, e.z), 0xffd23a, 12, 4, 1.1, 0.4);
          }
        }
        if (this.mode === 'wave' && player.alive) {
          const pDx = pp.x - e.x, pDz = pp.z - e.z, pDist = Math.hypot(pDx, pDz) || 1;
          e.losCd -= dt;
          if (e.losCd <= 0) {
            e.losCd = 0.25;
            const sc = e.scale || 1;
            const from = new THREE.Vector3(e.x, e.y + 1.25 * sc, e.z);
            const aim = new THREE.Vector3(pp.x, pp.y + player.eye * 0.75, pp.z).sub(from);
            const d3 = aim.length();
            e.hasLos = d3 <= 1 || this.world.raycast(from, aim.divideScalar(d3), d3) >= d3 - 0.6;
            e.noLosT = e.hasLos ? Math.max(0, e.noLosT - 0.5) : (e.noLosT + 0.25);
          }
          if (e.role !== 'rush') {
            if (!e.pursuing && (pDist > 32 || e.noLosT > (e.duel ? 5.5 : 3.5))) {
              e.pursuing = true; e.stuckT = 0;
            } else if (e.pursuing && pDist < 18 && e.hasLos && e.noLosT <= 0.2) {
              e.pursuing = false; e.coverX = e.x;
              if (e.strafe) {
                e.minX = Math.max(B.minX + 1.2, e.x - 8);
                e.maxX = Math.min(B.maxX - 1.2, e.x + 8);
              }
            }
          }
        }
        if (e.dm) {
          // 个人竞技 15 人混战 AI：全图巡逻遭遇 + 锁定最近可见对手（玩家或其他奶娃）展开交火
          e.dmScanCd -= dt;
          if (e.dmScanCd <= 0) {
            e.dmScanCd = 0.24 + Math.random() * 0.12;
            const sc = e.scale || 1;
            const eyeFrom = new THREE.Vector3(e.x, e.y + 1.3 * sc, e.z);
            let bestTarget = null, bestScore = 9999;

            const evalCand = (isPlayer, obj, tx, ty, tz) => {
              const dx = tx - e.x, dz = tz - e.z;
              const dist = Math.hypot(dx, dz);
              if (dist < 0.8 || dist > 54) return;
              const aim = new THREE.Vector3(tx, ty, tz).sub(eyeFrom);
              const d3 = aim.length();
              const los = d3 <= 1.2 || this.world.raycast(eyeFrom, aim.divideScalar(d3), d3) >= d3 - 0.65;
              if (!los && dist > 18) return;
              // 视野内优先，距离越近越优先
              const score = dist + (los ? 0 : 28);
              if (score < bestScore) {
                bestScore = score;
                bestTarget = { isPlayer, obj, los, dist };
              }
            };

            if (player.alive && !(player.spawnProtectT > 0)) {
              evalCand(true, player, pp.x, pp.y + player.eye * 0.72, pp.z);
            }
            for (const other of this.list) {
              if (other === e || !other.alive) continue;
              evalCand(false, other, other.x, other.y + 1.2, other.z);
            }
            e.dmTarget = bestTarget;
          }

          let tgtX = 0, tgtY = 1.2, tgtZ = 0, tgtVx = 0, tgtVz = 0, hasCombatTarget = false, tgtLos = false, tgtDist = 99;
          if (e.dmTarget) {
            const t = e.dmTarget;
            const alive = t.isPlayer ? (player.alive && !(player.spawnProtectT > 0)) : t.obj.alive;
            if (alive) {
              hasCombatTarget = true;
              tgtLos = t.los;
              if (t.isPlayer) {
                tgtX = pp.x; tgtY = pp.y + player.eye * 0.7; tgtZ = pp.z;
                tgtVx = player.vel.x; tgtVz = player.vel.z;
              } else {
                tgtX = t.obj.x; tgtY = t.obj.y + 1.2; tgtZ = t.obj.z;
                tgtVx = t.obj.vx || 0; tgtVz = t.obj.vz || 0;
              }
              tgtDist = Math.hypot(tgtX - e.x, tgtZ - e.z) || 1;
            } else {
              e.dmTarget = null;
            }
          }

          let mx = 0, mz = 0;
          if (hasCombatTarget) {
            const dx = tgtX - e.x, dz = tgtZ - e.z;
            const rx = -dz / tgtDist, rz = dx / tgtDist;
            e.changeT -= dt;
            if (e.changeT <= 0) { e.changeT = 0.65 + Math.random() * 0.9; e.dir *= -1; }
            if (e.stuckT > 0.18) {
              mx = (dx / tgtDist) * 0.25 + rx * e.bypassDir * 0.95;
              mz = (dz / tgtDist) * 0.25 + rz * e.bypassDir * 0.95;
            } else {
              const fwdBias = !tgtLos ? 0.90 : (tgtDist > 22 ? 0.65 : tgtDist < 9 ? -0.45 : 0.12);
              const latBias = !tgtLos ? 0.35 : 0.82;
              mx = (dx / tgtDist) * fwdBias + rx * e.dir * latBias;
              mz = (dz / tgtDist) * fwdBias + rz * e.dir * latBias;
            }
            e.dmYaw = Math.atan2(dx, dz);
            if (tgtLos && tgtDist < 48) {
              e.fireT -= dt;
              if (e.fireT <= 0) {
                e.fireT = 0.58 + Math.random() * 0.55;
                this._fireDm(e, tgtX, tgtY, tgtZ, tgtVx, tgtVz);
              }
            }
          } else {
            if (!e.dmWp || Math.hypot(e.dmWp.x - e.x, e.dmWp.z - e.z) < 3.2) {
              e.dmWp = this._pickRandomDmWaypoint(e.x, e.z);
            }
            const dx = e.dmWp.x - e.x, dz = e.dmWp.z - e.z, dist = Math.hypot(dx, dz) || 1;
            const rx = -dz / dist, rz = dx / dist;
            if (e.stuckT > 0.2) {
              mx = (dx / dist) * 0.3 + rx * e.bypassDir * 0.95;
              mz = (dz / dist) * 0.3 + rz * e.bypassDir * 0.95;
            } else {
              mx = dx / dist; mz = dz / dist;
            }
            e.dmYaw = Math.atan2(mx, mz);
          }

          const ml = Math.hypot(mx, mz) || 1;
          const spd = e.speed * (hasCombatTarget ? 0.96 : 1.08);
          e.vx = (mx / ml) * spd;
          e.vz = (mz / ml) * spd;
          const prevX = e.x, prevZ = e.z;
          e.x += e.vx * dt; e.z += e.vz * dt;
          this._tmpPos.set(e.x, e.y, e.z);
          const hitWall = this.world.collide(this._tmpPos, 0.48, 1.7);
          e.x = this._tmpPos.x; e.z = this._tmpPos.z;
          if (e.jumpV === 0) e.y = this.world.groundAt(e.x, e.z, e.y, 0.45);
          const moved = Math.hypot(e.x - prevX, e.z - prevZ), expected = spd * dt;
          if (hitWall || moved < expected * 0.35) {
            e.stuckT += dt;
            if (e.stuckT > 1.2) {
              e.bypassDir *= -1; e.stuckT = 0.25;
              if (!hasCombatTarget) e.dmWp = this._pickRandomDmWaypoint(e.x, e.z);
            }
          } else {
            e.stuckT = Math.max(0, e.stuckT - dt * 2.5);
          }
        } else if (e.role === 'rush' || e.pursuing) {
          // 暴走突击兵 & 失联追击：压近玩家并自动横向绕开挡路掩体
          const dx = pp.x - e.x, dz = pp.z - e.z, dist = Math.hypot(dx, dz) || 1;
          const rx = -dz / dist, rz = dx / dist;
          let mx, mz;
          if (e.stuckT > 0.15) {
            mx = (dx / dist) * 0.22 + rx * e.bypassDir * 0.98;
            mz = (dz / dist) * 0.22 + rz * e.bypassDir * 0.98;
          } else {
            e.changeT -= dt;
            if (e.changeT <= 0) { e.changeT = 0.8 + Math.random() * 0.7; e.dir *= -1; }
            const fwdBias = (e.pursuing && !e.hasLos) ? 0.92 : (dist > 9.5 ? 0.78 : dist < 5.5 ? -0.35 : 0.10);
            const latBias = (e.pursuing && !e.hasLos) ? 0.35 : 0.75;
            mx = (dx / dist) * fwdBias + rx * e.dir * latBias;
            mz = (dz / dist) * fwdBias + rz * e.dir * latBias;
          }
          const ml = Math.hypot(mx, mz) || 1;
          const spd = e.speed * (e.pursuing && e.role !== 'rush' ? 1.15 : 1);
          e.vx = (mx / ml) * spd;
          const vz = (mz / ml) * spd;
          e.vz = vz;
          const prevX = e.x, prevZ = e.z;
          e.x += e.vx * dt; e.z += vz * dt;
          this._tmpPos.set(e.x, e.y, e.z);
          const hitWall = this.world.collide(this._tmpPos, e.boss ? 0.78 : 0.46, 1.7 * (e.scale || 1));
          e.x = this._tmpPos.x; e.z = this._tmpPos.z;
          const moved = Math.hypot(e.x - prevX, e.z - prevZ), expected = spd * dt;
          if (hitWall || moved < expected * 0.4) {
            e.stuckT += dt;
            if (e.stuckT > 1.6 || (e.stuckT > 0.45 && moved < expected * 0.35)) {
              e.bypassDir *= -1; e.stuckT = 0.2;
            }
          } else {
            e.stuckT = Math.max(0, e.stuckT - dt * 2.5);
          }
          if (e.boss) {
            e.bossJumpCd -= dt;
            if (e.bossJumpCd <= 0 && e.jumpV === 0) { e.jumpV = 7.2; e.bossJumpCd = 4.0 + Math.random() * 2.0; }
            if (m.bossRing) m.bossRing.rotation.z += dt * 1.8;
          }
          if (e.shoot && player.alive) {
            e.fireT -= dt;
            if (e.fireT <= 0) {
              if (!e.pursuing || e.hasLos || dist < 12) {
                e.fireT = e.boss ? 1.65 : Math.max(0.65, 1.85 - this.wave * 0.08) * (0.75 + Math.random() * 0.5);
                this._fire(e, player);
              } else {
                e.fireT = 0.35;
              }
            }
          }
        } else if (e.duel) {
          e.vz = 0;
          const coverMul = duelLv ? duelLv.coverTimeMul : 1.0;
          const burstCnt = duelLv ? duelLv.burstCount : 3;
          const burstInt = duelLv ? duelLv.burstInterval : 0.22;
          e.duelT -= dt;
          let targetX = e.coverX;
          if (e.duelState === 'cover') {
            targetX = e.coverX;
            if (e.duelT <= 0) { e.duelState = 'peek'; e.duelT = Math.max(0.45, 0.75 * coverMul); e.peekDir = Math.random() < 0.5 ? -1 : 1; }
          } else if (e.duelState === 'peek') {
            targetX = e.coverX + e.peekDir * 2.5;
            if (e.duelT <= 0) {
              e.duelState = 'burst';
              e.burstLeft = burstCnt;
              e.duelT = Math.max(0.85, burstCnt * burstInt + 0.32);
              e.fireT = 0.08;
            }
          } else if (e.duelState === 'burst') {
            targetX = e.coverX + e.peekDir * 2.6;
            e.fireT -= dt;
            if (e.fireT <= 0 && e.burstLeft > 0 && player.alive) {
              const from = new THREE.Vector3(e.x, e.y + 1.25, e.z);
              const aim = new THREE.Vector3(pp.x, pp.y + player.eye * 0.75, pp.z).sub(from);
              const dist = aim.length();
              if (dist > 1 && this.world.raycast(from, aim.clone().divideScalar(dist), dist) >= dist - 0.5) {
                this._fire(e, player);
              }
              e.burstLeft--; e.fireT = burstInt;
            }
            if (e.duelT <= 0) { e.duelState = 'cover'; e.duelT = (0.9 + Math.random() * 0.6) * coverMul; }
          }
          const dx = targetX - e.x;
          e.vx = Math.abs(dx) > 0.08 ? Math.sign(dx) * Math.min(e.speed, Math.abs(dx) * 8) : 0;
          e.x += e.vx * dt;
          this._tmpPos.set(e.x, e.y, e.z);
          this.world.collide(this._tmpPos, 0.42, 1.7);
          e.x = this._tmpPos.x; e.z = this._tmpPos.z;
        } else {
          e.vz = 0;
          if (e.strafe) {
            e.changeT -= dt;
            if (e.stopT > 0) { e.stopT -= dt; e.vx *= 0.8; }
            else {
              if (e.changeT <= 0) {
                e.changeT = (this.mode === 'expo100' && e.expoKind === 'fast') ? 0.45 + Math.random() * 0.7 : 0.5 + Math.random() * 1.2;
                if (Math.random() < 0.55) e.dir *= -1;
                if (Math.random() < 0.18 && this.mode !== 'expo100') e.stopT = 0.2 + Math.random() * 0.3;
                if ((this.mode === 'track' || e.expoKind === 'fast') && Math.random() < 0.22) e.crouchT = 0.45;
                if ((this.mode === 'track' || e.expoKind === 'fast') && Math.random() < 0.14 && e.jumpV === 0) e.jumpV = 5.2;
              }
              e.vx += (e.dir * e.speed - e.vx) * Math.min(1, dt * 7);
            }
            e.x += e.vx * dt;
            const loX = Math.max(e.minX, B.minX + 0.8), hiX = Math.min(e.maxX, B.maxX - 0.8);
            if (e.x < loX) { e.x = loX; e.dir = 1; } else if (e.x > hiX) { e.x = hiX; e.dir = -1; }
          }
          if (e.boss) {
            e.bossJumpCd -= dt;
            if (e.bossJumpCd <= 0 && e.jumpV === 0) { e.jumpV = 7.2; e.bossJumpCd = 4.0 + Math.random() * 2.0; }
            if (m.bossRing) m.bossRing.rotation.z += dt * 1.8;
          }
          if (e.shoot && player.alive) {
            e.fireT -= dt;
            if (e.fireT <= 0) {
              if (e.boss) e.fireT = 1.65;
              else e.fireT = Math.max(0.55, 2.0 - this.wave * 0.08) * (0.7 + Math.random() * 0.65);
              this._fire(e, player);
            }
          }
        }
        e.crouchT = Math.max(0, e.crouchT - dt);
        e.crouch += ((e.crouchT > 0 ? 1 : 0) - e.crouch) * Math.min(1, dt * 12);
        e.staggerT = Math.max(0, e.staggerT - dt);
        e.hitKick = Math.max(0, e.hitKick - dt * 6.5);
        e.headKick = Math.max(0, e.headKick - dt * 5.5);
        e.hitTwist *= Math.pow(0.001, dt);

        // 不同姿势的专属奶娃动画
        const sp = Math.hypot(e.vx, e.kbVx);
        e.phase += dt * (3.2 + sp * 1.5);
        const ph = e.phase;
        let bodyPitch = 0, bodyRoll = 0, bodyY = 0;
        if (e.pose === 'stand') {
          bodyY = Math.sin(ph * 0.8) * 0.012;
          bodyRoll = Math.sin(ph * 0.6) * 0.025;
          m.armL.rotation.z = -0.22 + Math.sin(ph * 0.8) * 0.04;
          m.armR.rotation.z = 0.22 - Math.sin(ph * 0.8) * 0.04;
        } else if (e.pose === 'cheer') {
          bodyY = Math.abs(Math.sin(ph * 1.3)) * 0.05;
          bodyRoll = Math.sin(ph * 1.3) * 0.06;
          m.armL.rotation.z = -2.35 + Math.sin(ph * 2.2) * 0.20;
          m.armR.rotation.z = 2.35 - Math.sin(ph * 2.2) * 0.20;
        } else if (e.pose === 'sassy') {
          bodyRoll = Math.sin(ph * 0.9) * 0.06;
        } else if (e.pose === 'run') {
          bodyPitch = 0.24;
          const sw = Math.sin(ph * 1.8) * 0.72;
          m.legL.rotation.x = sw; m.legR.rotation.x = -sw;
          m.armL.rotation.x = -sw * 0.9; m.armR.rotation.x = sw * 0.9;
          bodyY = Math.abs(Math.sin(ph * 1.8)) * 0.04;
        } else if (e.pose === 'squat') {
          const sq = 0.5 + 0.5 * Math.sin(ph * 1.2);
          bodyY = -0.05 - sq * 0.07;
          m.legL.rotation.x = -0.25 - sq * 0.25; m.legR.rotation.x = -0.25 - sq * 0.25;
          m.armL.rotation.z = -1.1 - sq * 0.25; m.armR.rotation.z = 1.1 + sq * 0.25;
        }
        if (sp > 0.3 && e.pose !== 'run') {
          const sw = Math.min(0.5, sp * 0.10) * Math.sin(ph * 1.8);
          m.legL.rotation.x = sw; m.legR.rotation.x = -sw;
        }
        m.bodyRoot.position.y = bodyY;
        m.bodyRoot.rotation.set(
          bodyPitch + (e.staggerT > 0 ? -Math.sin((e.staggerT / 0.35) * Math.PI) * 0.46 : 0) - e.hitKick * 0.28 - e.headKick * 0.38,
          e.hitTwist * 0.22,
          bodyRoll + e.hitTwist * 0.10
        );

        m.g.position.set(e.x, e.y, e.z);
        const sc = e.scale || 1;
        m.g.scale.set(sc, sc * (1 - e.crouch * 0.28), sc);
        m.g.rotation.y = e.dm ? e.dmYaw : Math.atan2(pp.x - e.x, pp.z - e.z);
        m.bar.quaternion.copy(player.camQuat);
        m.bar.visible = true;

        if (e.hitFlash > 0) {
          e.hitFlash -= dt;
          for (const hm of m.hitFlashMats) { hm.emissive.setHex(e.hitFlashColor || 0xffffff); hm.emissiveIntensity = 0.92; }
        } else if (this.threatOn) {
          for (const hm of m.hitFlashMats) { hm.emissive.setHex(0xff2408); hm.emissiveIntensity = 1.15; }
        } else {
          for (const hm of m.hitFlashMats) { hm.emissive.setHex(m.baseEmissive); hm.emissiveIntensity = m.baseEmInt; }
        }
      } else {
        e.deadT += dt;
        m.g.position.set(e.x, e.y, e.z);
        m.g.rotation.x = -Math.min(1, e.deadT * 5) * Math.PI / 2;
        m.bar.visible = false;
        if (!e._popFx && e.deadT > 0.22) {
          e._popFx = true;
          this.fx.burst(new THREE.Vector3(e.x, e.y + 0.5, e.z), ARMOR[e.armor].color || 0xf7d156, 14, 5.2, 1.2, 0.55);
        }
        if (e.deadT > 0.55) m.g.scale.setScalar((e.scale || 1) * Math.max(0.001, 1 - (e.deadT - 0.55) * 3.5));
        const endT = this.mode === 'expo100' ? 0.78 : 1.0;
        if (e.deadT > endT) {
          this.scene.remove(m.g);
          this.list.splice(i, 1);
          if (e.respawnT >= 0) this.queue.push({ t: Math.max(0.1, e.respawnT - 1.0), e });
          else if (this.mode === 'flick') this._spawnFlick(e.pose);
        }
      }
    }
    for (let i = this.queue.length - 1; i >= 0; i--) {
      const q = this.queue[i]; q.t -= dt;
      if (q.t <= 0) {
        this.queue.splice(i, 1);
        const o = q.e, h = o.home;
        if (o.dm && this.mode === 'dm') {
          const sp = this.pickSafeDmSpawn(player, null, true);
          const nb = this.spawn(sp.x, sp.z, o.armor, { ...o.opts, y: 0 });
          nb.dmWp = this._pickRandomDmWaypoint(sp.x, sp.z);
        } else {
          this.spawn(h[0], h[1], o.armor, { ...o.opts, y: h[2] });
        }
      }
    }
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.m.position.addScaledVector(p.v, dt); p.life -= dt;
      let gone = p.life <= 0;
      if (!gone && player.alive) {
        const dx = p.m.position.x - pp.x, dz = p.m.position.z - pp.z, dy = p.m.position.y - (pp.y + player.eye * 0.55);
        if (dx * dx + dz * dz < 0.45 * 0.45 && Math.abs(dy) < 0.95) {
          const wasAlive = player.alive;
          player.hurt(p.dmg, p.m.position, p.ownerName || '');
          if (wasAlive && !player.alive && p.ownerRec) p.ownerRec.kills++;
          gone = true;
        }
      }
      if (!gone && this.mode === 'dm') {
        const bp = p.m.position;
        for (const other of this.list) {
          if (!other.alive || other === p.owner) continue;
          const dx = bp.x - other.x, dz = bp.z - other.z, dy = bp.y - (other.y + 0.95);
          if (dx * dx + dz * dz < 0.50 * 0.50 && Math.abs(dy) < 0.95) {
            const head = bp.y > other.y + 1.38;
            const res = this.damage(other, head ? 'head' : 'body', head ? p.dmg * 1.45 : p.dmg);
            if (res && res.killed) {
              if (p.ownerRec) p.ownerRec.kills++;
              if (this.onDmKill) this.onDmKill(p.ownerName || '奶娃', other.dmName || '奶娃', head);
            }
            gone = true;
            break;
          }
        }
      }
      if (!gone) {
        const bp = p.m.position;
        for (const b of this.world.boxes) {
          if (bp.x >= b.minX && bp.x <= b.maxX && bp.y >= b.minY && bp.y <= b.maxY && bp.z >= b.minZ && bp.z <= b.maxZ) {
            this.fx.burst(bp, 0xffaa44, 5, 3.2, 0.8, 0.25);
            gone = true; break;
          }
        }
      }
      if (!gone && p.m.position.y < 0) gone = true;
      if (gone) { this.scene.remove(p.m); this.projectiles.splice(i, 1); }
    }
    if ((this.mode === 'wave' || this.mode === 'duel') && !this.prep && this.wave > 0 && this.list.length === 0) {
      this.waveTimer += dt;
      if (this.waveTimer > 2.0) { this.waveTimer = 0; this.mode === 'duel' ? this._nextDuel() : this._nextStage(); }
    }
  }
  _fire(e, player) {
    const lv = this.mode === 'duel' ? getCombatLevel() : null;
    const spd = lv ? lv.projSpeed : (38 + Math.min(10, this.wave * 0.8));
    const spreadMul = lv ? lv.spreadMul : Math.max(0.7, 1.05 - this.wave * 0.03);
    const dmg = 8 + Math.min(10, this.wave) + (lv ? lv.dmgBonus : (e.boss ? 4 : 0));
    const sc = e.scale || 1;
    const from = new THREE.Vector3(e.x, e.y + 1.25 * sc, e.z);
    const lead = player.vel.clone().multiplyScalar(from.distanceTo(player.pos) / spd * 0.6);
    const to = new THREE.Vector3(player.pos.x + lead.x, player.pos.y + player.eye * 0.6, player.pos.z + lead.z);
    to.x += (Math.random() - 0.5) * 1.3 * spreadMul;
    to.y += (Math.random() - 0.5) * 0.7 * spreadMul;
    const baseDir = to.sub(from).normalize();
    const fan = e.fanCount || 1;
    const stepRad = fan > 1 ? 0.11 : 0;
    const half = (fan - 1) / 2;
    const up = new THREE.Vector3(0, 1, 0);
    for (let k = 0; k < fan; k++) {
      const m = new THREE.Mesh(this.projGeo, this.projMat);
      if (e.boss) m.scale.setScalar(1.35);
      const dir = baseDir.clone().applyAxisAngle(up, (k - half) * stepRad);
      m.position.copy(from); this.scene.add(m);
      this.projectiles.push({ m, v: dir.multiplyScalar(spd), life: 3, dmg });
    }
    sfx.enemyShoot();
  }

  /** 个人竞技 AI 开火（可射击玩家或其他 AI，按距离衰减声效避免全场吵杂） */
  _fireDm(e, tx, ty, tz, tvx, tvz) {
    const lv = getCombatLevel();
    const spd = lv ? lv.projSpeed : 42;
    const spreadMul = lv ? lv.spreadMul : 1.0;
    const dmg = 10 + (lv ? lv.dmgBonus : 0);
    const from = new THREE.Vector3(e.x, e.y + 1.25, e.z);
    const dist = Math.hypot(tx - e.x, tz - e.z) || 1;
    const leadT = Math.min(0.45, dist / spd * 0.45);
    const to = new THREE.Vector3(
      tx + tvx * leadT + (Math.random() - 0.5) * 1.5 * spreadMul,
      ty + (Math.random() - 0.5) * 0.75 * spreadMul,
      tz + tvz * leadT + (Math.random() - 0.5) * 1.5 * spreadMul
    );
    const dir = to.sub(from).normalize();
    const m = new THREE.Mesh(this.projGeo, this.projMat);
    m.position.copy(from); this.scene.add(m);
    this.projectiles.push({
      m, v: dir.multiplyScalar(spd), life: 2.2, dmg,
      owner: e, ownerName: e.dmName || '奶娃', ownerRec: e.dmRecord || null,
    });
    // 只有离玩家较近的枪声才触发敌人枪声，避免 14 人同时开枪太吵
    if (e.dmTarget && e.dmTarget.isPlayer && dist < 38) sfx.enemyShoot();
  }
}
