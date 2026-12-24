// HUD：准星动态反馈（护甲色/打肉猩红/爆头亮金/破甲碎晶爆发）、速度风线、弧形换弹条、遥测、伤害飘字、手柄可导航菜单
import * as THREE from 'three';
import { pad, BTN } from './gamepad.js';
import { settings, getAimProfile } from './settings.js';
import { kb } from './player.js';
import { sfx } from './audio.js';

const ARMOR_CSS = ['#ffffff', '#e2e8f0', '#38bdf8', '#c084fc', '#ff4d4d', '#fbbf24'];

// ———————— 遥测（摇杆死区圆环 + 扳机深度） ————————
export function drawTelemetry(canvas, aaOn) {
  const c = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
  c.clearRect(0, 0, W, H);
  const R = Math.min(H * 0.4, W * 0.17);
  const sticks = [[W * 0.2, H * 0.5, pad.rawLx, pad.rawLy, '左'], [W * 0.62, H * 0.5, pad.rawRx, pad.rawRy, '右']];
  c.lineWidth = 1.5; c.font = '11px "Microsoft YaHei", sans-serif'; c.textAlign = 'center';
  sticks.forEach((s, i) => {
    const [cx, cy, x, y, name] = s;
    c.strokeStyle = '#c3c8cf'; c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.stroke();
    const aim = getAimProfile();
    const dz = i === 0 ? aim.dzMove : aim.dzLook;
    c.strokeStyle = '#F55B00'; c.setLineDash([3, 3]); c.beginPath(); c.arc(cx, cy, R * dz, 0, Math.PI * 2); c.stroke(); c.setLineDash([]);
    c.strokeStyle = '#e3e6ea'; c.beginPath(); c.moveTo(cx - R, cy); c.lineTo(cx + R, cy); c.moveTo(cx, cy - R); c.lineTo(cx, cy + R); c.stroke();
    const mag = Math.hypot(x, y);
    c.fillStyle = mag > dz ? '#F55B00' : '#8a919b';
    c.beginPath(); c.arc(cx + x * R, cy + y * R, 5, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#5b6470'; c.fillText(name + '摇杆 ' + mag.toFixed(2), cx, cy + R + 14);
  });
  // 扳机
  const bars = [[W * 0.84, pad.lt, 'LT'], [W * 0.93, pad.rt, 'RT']];
  bars.forEach(([x, v, n]) => {
    c.fillStyle = '#e3e6ea'; c.fillRect(x - 8, 10, 16, H - 36);
    c.fillStyle = v > 0.14 ? '#F55B00' : '#9aa1ab'; const h = (H - 36) * v; c.fillRect(x - 8, 10 + (H - 36) - h, 16, h);
    c.fillStyle = '#5b6470'; c.fillText(n, x, H - 8);
  });
  // 辅助瞄准灯
  c.fillStyle = aaOn ? '#1f9d55' : '#c3c8cf'; c.beginPath(); c.arc(W * 0.08, 14, 5, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#5b6470'; c.textAlign = 'left'; c.fillText('辅助', W * 0.08 + 9, 18);
  if (!pad.connected) { c.fillStyle = 'rgba(255,255,255,0.8)'; c.fillRect(0, 0, W, H); c.fillStyle = '#5b6470'; c.textAlign = 'center'; c.font = '14px "Microsoft YaHei"'; c.fillText('未检测到手柄，按任意键唤醒', W / 2, H / 2); }
}

// ———————— 准星与打击反馈层 ————————
export class Crosshair {
  constructor(canvas) {
    this.cv = canvas; this.ctx = canvas.getContext('2d');
    this.hit = 0; this.hitType = 'body'; this.hitShielded = false; this.hitColor = '#ff3b30';
    this.bloom = 0; this.breakT = 0; this.breakColor = '#38bdf8'; this.killT = 0;
    this.meleeT = 0; this.meleeHit = false; this.meleeKind = 'blade'; this.meleeColor = '#ff7a1a';
    this.hurtT = 0; this.hurtFrom = null;
    this.speedLines = 0;
    this.resize();
  }
  resize() { const d = Math.min(window.devicePixelRatio || 1, 2); this.cv.width = innerWidth * d; this.cv.height = innerHeight * d; this.d = d; }
  onHurt(from) { if (from) { this.hurtT = 0.65; this.hurtFrom = from.clone(); } }
  onShoot(def) {
    const add = def && def.kind === 'shotgun' ? 18 : def && def.kind === 'pistol' ? 13 : 7.5;
    this.bloom = Math.min(28, this.bloom + add);
  }
  onMelee(info) {
    this.meleeT = 0.38;
    this.meleeHit = !!(info && info.hit);
    this.meleeKind = (info && info.kind) || 'blade';
    this.meleeColor = this.meleeKind === 'blade' ? '#ff7a1a' : this.meleeKind === 'neon' ? '#38bdf8' : '#ff9a3c';
  }
  onHit(info) {
    const armCol = ARMOR_CSS[info.armor || 0] || '#38bdf8';
    if (info.killed) { this.killT = 0.56; }
    if (info.broke) { this.breakT = 0.52; this.breakColor = armCol; }
    this.hit = info.head ? 0.25 : 0.18;
    this.hitType = info.head ? 'head' : 'body';
    this.hitShielded = !!info.wasShielded;
    // 爆头=亮金，打护甲=对应护甲色，打无甲肉体=猩红
    this.hitColor = info.head ? '#ffd23a' : (info.wasShielded ? armCol : '#ff453a');
  }
  draw(dt, p, show, weaponDef) {
    const c = this.ctx, W = this.cv.width, H = this.cv.height, d = this.d;
    c.clearRect(0, 0, W, H);
    this.hit = Math.max(0, this.hit - dt);
    this.breakT = Math.max(0, this.breakT - dt);
    this.killT = Math.max(0, this.killT - dt);
    this.meleeT = Math.max(0, this.meleeT - dt);
    this.hurtT = Math.max(0, this.hurtT - dt);
    this.bloom *= Math.pow(0.0008, dt);
    if (!show) return;
    const cx = W / 2, cy = H / 2;
    const ads = p.ads;

    // 滑铲 / 高速跳板边缘风速线
    const targetWind = (p.sliding || p.moveSpeed > 8.6) ? Math.min(1, (p.moveSpeed - 7.0) / 5.0 + (p.sliding ? 0.35 : 0)) : 0;
    this.speedLines += (targetWind - this.speedLines) * Math.min(1, dt * 10);
    if (this.speedLines > 0.04) {
      c.save();
      c.strokeStyle = `rgba(255,255,255,${this.speedLines * 0.28})`;
      c.lineWidth = 1.8 * d;
      const t = performance.now() * 0.012;
      for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2 + Math.sin(i * 1.7) * 0.08;
        const jitter = ((t + i * 3.1) % 1) * 0.08;
        const r0 = Math.min(W, H) * (0.43 - jitter * 0.35);
        const r1 = Math.max(W, H) * 0.64;
        c.beginPath();
        c.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
        c.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
        c.stroke();
      }
      c.restore();
    }

    if (!(ads > 0.6 && weaponDef.optic === 'dot') && !(ads > 0.6 && weaponDef.optic === 'iron')) {
      const gap = (6 + p.moveSpeed * 0.85 + (weaponDef.hipSpread * 3) * (1 - ads) + this.bloom * (1 - ads * 0.55)) * d * (1 - ads * 0.7);
      const len = 9 * d;
      c.strokeStyle = p.assistTarget ? '#ffb27a' : '#ffffff'; c.lineWidth = 2.4 * d;
      c.shadowColor = 'rgba(0,0,0,0.75)'; c.shadowBlur = 3 * d;
      c.beginPath();
      c.moveTo(cx - gap - len, cy); c.lineTo(cx - gap, cy); c.moveTo(cx + gap, cy); c.lineTo(cx + gap + len, cy);
      c.moveTo(cx, cy + gap); c.lineTo(cx, cy + gap + len);
      if (weaponDef.id !== 'v8') { c.moveTo(cx, cy - gap - len); c.lineTo(cx, cy - gap); }
      c.stroke();
      c.fillStyle = p.assistTarget ? '#ff7a33' : '#fff'; c.beginPath(); c.arc(cx, cy, 1.7 * d, 0, Math.PI * 2); c.fill();
      c.shadowBlur = 0;
    }

    // 2x 战术镜：倒 V 形；3x 中距镜：长距测距刻线；1x 热感红框镜：热成像红色外框
    if (ads > 0.65 && p.scope === 1) {
      c.strokeStyle = '#ff3b30'; c.lineWidth = 3 * d; c.beginPath();
      c.moveTo(cx - 16 * d, cy + 14 * d); c.lineTo(cx, cy - 2 * d); c.lineTo(cx + 16 * d, cy + 14 * d); c.stroke();
      c.fillStyle = '#ff3b30'; c.beginPath(); c.arc(cx, cy - 2 * d, 2 * d, 0, Math.PI * 2); c.fill();
    } else if (ads > 0.65 && p.scope === 2) {
      c.strokeStyle = '#38bdf8'; c.lineWidth = 2.4 * d; c.beginPath();
      c.moveTo(cx - 14 * d, cy + 12 * d); c.lineTo(cx, cy - 2 * d); c.lineTo(cx + 14 * d, cy + 12 * d);
      c.moveTo(cx - 32 * d, cy); c.lineTo(cx - 10 * d, cy); c.moveTo(cx + 10 * d, cy); c.lineTo(cx + 32 * d, cy);
      c.moveTo(cx, cy + 14 * d); c.lineTo(cx, cy + 44 * d);
      c.moveTo(cx - 8 * d, cy + 24 * d); c.lineTo(cx + 8 * d, cy + 24 * d);
      c.moveTo(cx - 5 * d, cy + 36 * d); c.lineTo(cx + 5 * d, cy + 36 * d);
      c.stroke();
    } else if (ads > 0.65 && p.scope === 3) {
      c.strokeStyle = 'rgba(255, 59, 48, 0.85)'; c.lineWidth = 2.6 * d;
      const bw = 64 * d, bh = 46 * d, cl = 14 * d;
      c.beginPath();
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
        c.moveTo(cx + sx * bw, cy + sy * (bh - cl)); c.lineTo(cx + sx * bw, cy + sy * bh); c.lineTo(cx + sx * (bw - cl), cy + sy * bh);
      }
      c.stroke();
      c.fillStyle = '#ff3b30'; c.beginPath(); c.arc(cx, cy, 2.5 * d, 0, Math.PI * 2); c.fill();
    }

    // G9-星爆蓄能收束框
    if (weaponDef.id === 'g9') {
      const k = p.choke, half = (90 - 70 * k) * d;
      c.strokeStyle = k >= 1 ? '#ffd23a' : 'rgba(255,255,255,0.85)'; c.lineWidth = (k >= 1 ? 3.5 : 2.8) * d;
      const L = 16 * d;
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
        c.beginPath(); c.moveTo(cx + sx * half, cy + sy * (half - L)); c.lineTo(cx + sx * half, cy + sy * half); c.lineTo(cx + sx * (half - L), cy + sy * half); c.stroke();
      }
    }

    // 准星下方轻量化弧形换弹进度条
    if (p.reloading && p.reloadTotal > 0) {
      const prog = Math.min(1, p.reloadT / p.reloadTotal);
      const rr = 26 * d;
      const a0 = Math.PI * 0.22, a1 = Math.PI * 0.78;
      c.save();
      c.lineCap = 'round';
      c.strokeStyle = 'rgba(0,0,0,0.45)'; c.lineWidth = 4 * d;
      c.beginPath(); c.arc(cx, cy, rr, a0, a1); c.stroke();
      c.strokeStyle = p.tacticalReload ? '#38bdf8' : '#F55B00'; c.lineWidth = 3 * d;
      c.beginPath(); c.arc(cx, cy, rr, a0, a0 + (a1 - a0) * prog); c.stroke();
      c.restore();
    }

    // 高冲击力四态命中准星（护甲色 / 打肉猩红 / 爆头亮金加粗弹跳 + 闪光环）
    if (this.hit > 0) {
      const maxT = this.hitType === 'head' ? 0.25 : 0.18;
      const u = 1 - this.hit / maxT;
      const pop = (1 - u) * (this.hitType === 'head' ? 8 : 4);
      const g = (10 + u * 11) * d, l = ((this.hitType === 'head' ? 14 : 11) + pop) * d;
      c.save();
      c.lineCap = 'round';
      // 深色底描边确保在任何亮暗背景下都极清晰
      c.strokeStyle = 'rgba(0,0,0,0.72)';
      c.lineWidth = (this.hitType === 'head' ? 6.8 : 5.4) * d;
      c.beginPath();
      for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        c.moveTo(cx + sx * g, cy + sy * g); c.lineTo(cx + sx * (g + l), cy + sy * (g + l));
      }
      c.stroke();
      c.strokeStyle = this.hitColor;
      c.lineWidth = (this.hitType === 'head' ? 4.4 : 3.4) * d;
      c.stroke();
      if (this.hitType === 'head' && u < 0.5) {
        c.strokeStyle = `rgba(255,225,90,${(1 - u / 0.5) * 0.92})`;
        c.lineWidth = 2.6 * d;
        c.beginPath(); c.arc(cx, cy, (15 + u * 34) * d, 0, Math.PI * 2); c.stroke();
      }
      c.restore();
    }

    // 破甲碎裂大冲击：护甲色扩散双环 + 10 片飞散晶体裂片 + 瞬时中心亮闪
    if (this.breakT > 0) {
      const a = this.breakT / 0.52, u = 1 - a;
      const r = (22 + u * 105) * d;
      c.save();
      if (u < 0.18) {
        c.fillStyle = `rgba(255,255,255,${(1 - u / 0.18) * 0.22})`;
        c.beginPath(); c.arc(cx, cy, (34 + u * 70) * d, 0, Math.PI * 2); c.fill();
      }
      c.strokeStyle = this.breakColor;
      c.globalAlpha = Math.min(1, a * 1.15);
      c.lineWidth = 5.2 * d;
      c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = '#ffffff';
      c.globalAlpha = a * 0.95;
      c.lineWidth = 2.8 * d;
      c.beginPath(); c.arc(cx, cy, (14 + u * 64) * d, 0, Math.PI * 2); c.stroke();
      // 10 片护甲菱形碎片向四周炸裂
      for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2 + 0.22;
        const dist = (22 + u * 86 + (i % 2) * 16) * d;
        const sz = (9 - u * 5) * d;
        const px = cx + Math.cos(ang) * dist, py = cy + Math.sin(ang) * dist;
        c.save();
        c.translate(px, py);
        c.rotate(ang + u * 2.5);
        c.fillStyle = i % 2 === 0 ? this.breakColor : '#ffffff';
        c.beginPath();
        c.moveTo(sz, 0); c.lineTo(0, sz * 0.48); c.lineTo(-sz, 0); c.lineTo(0, -sz * 0.48);
        c.closePath(); c.fill();
        c.restore();
      }
      c.restore();
    }

    // 击杀双环红金确认
    if (this.killT > 0) {
      const a = this.killT / 0.56, u = 1 - a;
      const g = (14 + u * 22) * d, l = (19 - u * 4) * d;
      c.save();
      c.strokeStyle = `rgba(255,210,70,${a * 0.92})`; c.lineWidth = 4.2 * d;
      c.beginPath(); c.arc(cx, cy, (22 + u * 72) * d, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = `rgba(255,48,36,${a})`; c.lineWidth = 5.6 * d; c.lineCap = 'round'; c.beginPath();
      for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { c.moveTo(cx + sx * g, cy + sy * g); c.lineTo(cx + sx * (g + l), cy + sy * (g + l)); }
      c.stroke();
      c.strokeStyle = `rgba(255,255,255,${a})`; c.lineWidth = 2.4 * d; c.stroke();
      c.restore();
    }

    // 受击来弹方向提示红弧
    if (this.hurtT > 0 && this.hurtFrom) {
      const dx = this.hurtFrom.x - p.pos.x, dz = this.hurtFrom.z - p.pos.z;
      const worldAng = Math.atan2(-dx, -dz);
      let rel = worldAng - p.yaw;
      while (rel > Math.PI) rel -= Math.PI * 2;
      while (rel < -Math.PI) rel += Math.PI * 2;
      const scrAng = -Math.PI / 2 - rel;
      c.save();
      c.strokeStyle = `rgba(255,45,45,${(this.hurtT / 0.65) * 0.88})`;
      c.lineWidth = 8 * d; c.lineCap = 'round';
      c.beginPath(); c.arc(cx, cy, 108 * d, scrAng - 0.36, scrAng + 0.36); c.stroke();
      c.restore();
    }

    // 近战刀光 / 速度线 / 命中冲击星芒
    if (this.meleeT > 0) {
      const a = this.meleeT / 0.38, u = 1 - a;
      c.save();
      c.strokeStyle = `rgba(255,255,255,${a * 0.48})`; c.lineWidth = 2.2 * d;
      for (let i = 0; i < 14; i++) {
        const ang = (i / 14) * Math.PI * 2 + 0.2;
        const r0 = Math.min(W, H) * (0.38 - u * 0.05), r1 = Math.max(W, H) * 0.65;
        c.beginPath(); c.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0); c.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1); c.stroke();
      }
      c.globalAlpha = Math.min(1, a * 1.4);
      c.shadowColor = this.meleeColor; c.shadowBlur = 18 * d;
      c.strokeStyle = this.meleeColor; c.lineWidth = (this.meleeHit ? 12 : 8) * d * a; c.lineCap = 'round';
      c.beginPath();
      if (this.meleeKind === 'kick' || this.meleeKind === 'fist') {
        c.arc(cx, cy, (48 + u * 95) * d, 0, Math.PI * 2);
      } else {
        c.moveTo(cx + 185 * d, cy - 115 * d);
        c.quadraticCurveTo(cx - 25 * d, cy + 45 * d, cx - 210 * d, cy + 125 * d);
      }
      c.stroke();
      c.strokeStyle = '#ffffff'; c.lineWidth = 3 * d * a; c.stroke();
      if (this.meleeHit) {
        const r = (24 + u * 78) * d;
        c.strokeStyle = '#ffffff'; c.lineWidth = 3.5 * d * a;
        c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke();
        for (let i = 0; i < 8; i++) {
          const ang = (i / 8) * Math.PI * 2;
          c.beginPath(); c.moveTo(cx + Math.cos(ang) * (12 * d), cy + Math.sin(ang) * (12 * d));
          c.lineTo(cx + Math.cos(ang) * (36 + u * 45) * d, cy + Math.sin(ang) * (36 + u * 45) * d); c.stroke();
        }
      }
      c.restore();
    }
  }
}

// ———————— 伤害飘字（微弧弹跳 + 暴击/破甲高亮放大） ————————
export class DamageNumbers {
  constructor(layer) { this.layer = layer; this.items = []; this.stacks = new Map(); this.v = new THREE.Vector3(); }
  add(info, camera) {
    const stack = settings.stackDamage;
    const shieldCls = info.wasShielded && info.armor >= 2 ? ' s' + info.armor : '';
    const cls = 'dmg' + (info.head ? ' head' : '') + shieldCls;
    const val = Math.round(info.dealt);
    const popScale = info.head || info.broke ? 1.52 : 1.28;
    if (stack) {
      const s = this.stacks.get(info.enemy);
      if (s && s.t > 0) {
        s.total += val; s.t = 1.1; s.el.textContent = s.total; s.el.className = cls;
        s.el.style.transform = `translate(-50%,-50%) scale(${popScale})`;
        s.point.copy(info.point); s.age = 0; return;
      }
    }
    const el = document.createElement('div'); el.className = cls; el.textContent = val;
    el.style.transform = `translate(-50%,-50%) scale(${popScale})`;
    this.layer.appendChild(el);
    const driftX = (Math.random() - 0.5) * 26;
    const it = { el, point: info.point.clone(), t: 1.1, age: 0, total: val, enemy: info.enemy, driftX };
    this.items.push(it); if (stack) this.stacks.set(info.enemy, it);
  }
  update(dt, camera) {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i]; it.t -= dt; it.age += dt;
      if (it.t <= 0) { it.el.remove(); this.items.splice(i, 1); if (this.stacks.get(it.enemy) === it) this.stacks.delete(it.enemy); continue; }
      this.v.copy(it.point);
      this.v.y += Math.min(0.85, it.age * 0.95 - it.age * it.age * 0.25) + 0.18;
      this.v.project(camera);
      if (this.v.z > 1) { it.el.style.display = 'none'; continue; }
      it.el.style.display = 'block';
      it.el.style.left = ((this.v.x * 0.5 + 0.5) * innerWidth + 24 + it.driftX * Math.min(1, it.age * 2)) + 'px';
      it.el.style.top = ((-this.v.y * 0.5 + 0.5) * innerHeight) + 'px';
      it.el.style.opacity = Math.min(1, it.t / 0.35);
      if (it.age > 0.09) it.el.style.transform = 'translate(-50%,-50%) scale(1)';
    }
  }
  clear() { this.items.forEach(i => i.el.remove()); this.items = []; this.stacks.clear(); }
}

// ———————— 菜单 ————————
export class Menu {
  constructor(listEl) {
    this.el = listEl;
    this.items = [];
    this.focus = 0;
    this.stickRepeat = 0;
    this.stickHeld = false;
    this.dpadRepeat = 0;
    this.dpadCool = 0;
    this.onBack = null;
  }
  setItems(items) {
    this.items = items;
    this.focus = this.items.findIndex(i => i.type !== 'sep');
    this.dpadRepeat = 0.25;
    this.stickRepeat = 0.25;
    this.dpadCool = 0;
    this.render();
  }
  _val(it) {
    if (it.type === 'choice') { const o = it.options.find(o => o.v === it.get()); return o ? o.t : ''; }
    if (it.type === 'slider') return it.fmt ? it.fmt(it.get()) : String(it.get());
    if (it.type === 'toggle') return it.get() ? '开' : '关';
    return '';
  }
  render() {
    this.el.innerHTML = '';
    this.items.forEach((it, i) => {
      const d = document.createElement('div');
      d.className = 'mi ' + (it.type === 'action' ? 'action ' : '') + (it.type === 'sep' ? 'sep ' : '') + (i === this.focus ? 'focus' : '');
      if (it.type === 'sep') d.textContent = it.label;
      else if (it.type === 'action') d.innerHTML = `<span>${it.label}</span>`;
      else d.innerHTML = `<span>${it.label}</span><span class="v">${i === this.focus ? '◀ ' : ''}${this._val(it)}${i === this.focus ? ' ▶' : ''}</span>`;
      d.onclick = () => { if (it.type === 'sep') return; this.focus = i; if (it.type === 'action') this.activate(); else this.adjust(1); this.render(); };
      this.el.appendChild(d);
    });
    const f = this.el.querySelector('.focus');
    if (f) f.scrollIntoView({ block: 'nearest' });
  }
  move(dir) {
    let n = this.focus;
    do { n = (n + dir + this.items.length) % this.items.length; } while (this.items[n].type === 'sep');
    this.focus = n; sfx.ui(); this.render();
  }
  adjust(dir) {
    const it = this.items[this.focus];
    if (it.type === 'choice') { const idx = it.options.findIndex(o => o.v === it.get()); const n = (idx + dir + it.options.length) % it.options.length; it.set(it.options[n].v); sfx.ui(); }
    else if (it.type === 'slider') { const v = Math.max(it.min, Math.min(it.max, +(it.get() + dir * it.step).toFixed(3))); it.set(v); sfx.ui(); }
    else if (it.type === 'toggle') { it.set(!it.get()); sfx.ui(); }
    else if (it.type === 'action' && dir !== 0) { /* 无 */ }
    this.render();
  }
  activate() {
    const it = this.items[this.focus];
    if (it.type === 'action') { sfx.uiOk(); it.run(); }
    else if (it.type === 'toggle' || it.type === 'choice') this.adjust(1);
  }
  /** 每帧调用：读取手柄/键盘导航 */
  update(dt) {
    const P = kb.pressed;
    this.dpadCool = Math.max(0, this.dpadCool - dt);
    let ud = 0, lr = 0;
    if (pad.pressed[BTN.UP] || P.has('ArrowUp')) ud = -1;
    if (pad.pressed[BTN.DOWN] || P.has('ArrowDown')) ud = 1;
    if (P.has('ArrowLeft')) lr = -1;
    if (P.has('ArrowRight')) lr = 1;
    if (!lr && this.dpadCool <= 0) {
      if (pad.pressed[BTN.LEFT]) lr = -1;
      else if (pad.pressed[BTN.RIGHT]) lr = 1;
      if (lr) { this.dpadCool = 0.06; this.dpadRepeat = 0.42; }
    }

    const cur = this.items[this.focus];
    const heldLr = (pad.down[BTN.LEFT] ? -1 : 0) + (pad.down[BTN.RIGHT] ? 1 : 0);
    if (!heldLr) {
      this.dpadRepeat = 0;
    } else if (cur && cur.type === 'slider' && !lr) {
      this.dpadRepeat -= dt;
      if (this.dpadRepeat <= 0) { lr = heldLr; this.dpadRepeat = 0.08; }
    }

    const sy = pad.connected ? pad.ly : 0, sx = pad.connected ? pad.lx : 0;
    const sActive = Math.abs(sy) > 0.6 || Math.abs(sx) > 0.6;
    if (!sActive) {
      this.stickRepeat = 0;
      this.stickHeld = false;
    } else {
      this.stickRepeat -= dt;
      if (this.stickRepeat <= 0 && !ud && !lr) {
        if (Math.abs(sy) >= Math.abs(sx)) ud = sy > 0 ? 1 : -1;
        else lr = sx > 0 ? 1 : -1;
        const isChoiceOrToggle = !ud && cur && (cur.type === 'choice' || cur.type === 'toggle');
        this.stickRepeat = !this.stickHeld ? 0.36 : (isChoiceOrToggle ? 0.36 : 0.18);
        this.stickHeld = true;
      }
    }

    if (ud) this.move(ud);
    if (lr) this.adjust(lr);
    if (pad.pressed[BTN.A] || P.has('Enter')) this.activate();
    if ((pad.pressed[BTN.B] || P.has('Backspace')) && this.onBack) this.onBack();
  }
}
