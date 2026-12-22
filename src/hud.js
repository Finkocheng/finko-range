// HUD：准星、遥测、伤害飘字、手柄可导航菜单
import * as THREE from 'three';
import { pad, BTN } from './gamepad.js';
import { settings, getAimProfile } from './settings.js';
import { kb } from './player.js';
import { sfx } from './audio.js';

const $ = (id) => document.getElementById(id);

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
    c.fillStyle = v > 0.15 ? '#F55B00' : '#9aa1ab'; const h = (H - 36) * v; c.fillRect(x - 8, 10 + (H - 36) - h, 16, h);
    c.fillStyle = '#5b6470'; c.fillText(n, x, H - 8);
  });
  // 辅助瞄准灯
  c.fillStyle = aaOn ? '#1f9d55' : '#c3c8cf'; c.beginPath(); c.arc(W * 0.08, 14, 5, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#5b6470'; c.textAlign = 'left'; c.fillText('辅助', W * 0.08 + 9, 18);
  if (!pad.connected) { c.fillStyle = 'rgba(255,255,255,0.8)'; c.fillRect(0, 0, W, H); c.fillStyle = '#5b6470'; c.textAlign = 'center'; c.font = '14px "Microsoft YaHei"'; c.fillText('未检测到手柄，按任意键唤醒', W / 2, H / 2); }
}

// ———————— 准星 ————————
export class Crosshair {
  constructor(canvas) { this.cv = canvas; this.ctx = canvas.getContext('2d'); this.hit = 0; this.hitType = 'body'; this.pulse = 0; this.breakT = 0; this.killT = 0; this.meleeT = 0; this.meleeHit = false; this.meleeKind = 'blade'; this.meleeColor = '#ff7a1a'; this.hurtT = 0; this.hurtFrom = null; this.resize(); }
  resize() { const d = Math.min(window.devicePixelRatio || 1, 2); this.cv.width = innerWidth * d; this.cv.height = innerHeight * d; this.d = d; }
  onHurt(from) { if (from) { this.hurtT = 0.65; this.hurtFrom = from.clone(); } }
  onMelee(info) {
    this.meleeT = 0.38;
    this.meleeHit = !!(info && info.hit);
    this.meleeKind = (info && info.kind) || 'blade';
    this.meleeColor = this.meleeKind === 'blade' ? '#ff7a1a' : this.meleeKind === 'neon' ? '#38bdf8' : '#ff9a3c';
  }
  onHit(info) {
    if (info.killed) { this.killT = 0.48; }
    else if (info.broke) { this.breakT = 0.4; }
    this.hit = 0.18; this.hitType = info.head ? 'head' : 'body';
  }
  draw(dt, p, show, weaponDef) {
    const c = this.ctx, W = this.cv.width, H = this.cv.height, d = this.d;
    c.clearRect(0, 0, W, H);
    this.hit = Math.max(0, this.hit - dt); this.breakT = Math.max(0, this.breakT - dt); this.killT = Math.max(0, this.killT - dt); this.meleeT = Math.max(0, this.meleeT - dt); this.hurtT = Math.max(0, this.hurtT - dt);
    if (!show) return;
    const cx = W / 2, cy = H / 2;
    const ads = p.ads;
    if (!(ads > 0.6 && weaponDef.optic === 'dot') && !(ads > 0.6 && weaponDef.optic === 'iron')) {
      const gap = (6 + p.moveSpeed * 0.9 + (weaponDef.hipSpread * 3) * (1 - ads) + (p.sinceShot < 0.1 ? 6 : 0)) * d * (1 - ads * 0.7);
      const len = 9 * d;
      c.strokeStyle = p.assistTarget ? '#ffb27a' : '#ffffff'; c.lineWidth = 2.4 * d;
      c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 2 * d;
      c.beginPath();
      c.moveTo(cx - gap - len, cy); c.lineTo(cx - gap, cy); c.moveTo(cx + gap, cy); c.lineTo(cx + gap + len, cy);
      c.moveTo(cx, cy + gap); c.lineTo(cx, cy + gap + len);
      if (weaponDef.id !== 'v8') { c.moveTo(cx, cy - gap - len); c.lineTo(cx, cy - gap); }
      c.stroke();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(cx, cy, 1.6 * d, 0, Math.PI * 2); c.fill();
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
      c.strokeStyle = k >= 1 ? '#ffd23a' : 'rgba(255,255,255,0.85)'; c.lineWidth = 3 * d;
      const L = 16 * d;
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
        c.beginPath(); c.moveTo(cx + sx * half, cy + sy * (half - L)); c.lineTo(cx + sx * half, cy + sy * half); c.lineTo(cx + sx * (half - L), cy + sy * half); c.stroke();
      }
    }
    // 命中标记
    if (this.hit > 0) {
      const g = (12 + (0.18 - this.hit) * 40) * d, l = 9 * d;
      c.strokeStyle = this.hitType === 'head' ? '#ffd23a' : '#ffffff'; c.lineWidth = 3 * d;
      c.beginPath();
      for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { c.moveTo(cx + sx * g, cy + sy * g); c.lineTo(cx + sx * (g + l), cy + sy * (g + l)); }
      c.stroke();
    }
    if (this.breakT > 0) {
      const r = (22 + (0.4 - this.breakT) * 70) * d;
      c.strokeStyle = `rgba(110,190,255,${this.breakT / 0.4})`; c.lineWidth = 4 * d; c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke();
    }
    if (this.killT > 0) {
      const a = this.killT / 0.48, u = 1 - a;
      const g = (14 + u * 18) * d, l = 15 * d;
      c.save();
      c.strokeStyle = `rgba(255,210,70,${a * 0.85})`; c.lineWidth = 3.5 * d;
      c.beginPath(); c.arc(cx, cy, (22 + u * 58) * d, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = `rgba(255,55,40,${a})`; c.lineWidth = 4.5 * d; c.beginPath();
      for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { c.moveTo(cx + sx * g, cy + sy * g); c.lineTo(cx + sx * (g + l), cy + sy * (g + l)); }
      c.stroke();
      c.strokeStyle = `rgba(255,255,255,${a})`; c.lineWidth = 2 * d; c.stroke();
      c.restore();
    }
    // 受击来弹方向提示红弧
    if (this.hurtT > 0 && this.hurtFrom) {
      const dx = this.hurtFrom.x - p.pos.x, dz = this.hurtFrom.z - p.pos.z;
      const worldAng = Math.atan2(-dx, -dz); // 面朝 -Z 为 0，顺时针? 核对：player fwd = (-sin(yaw), -cos(yaw))
      let rel = worldAng - p.yaw;
      while (rel > Math.PI) rel -= Math.PI * 2;
      while (rel < -Math.PI) rel += Math.PI * 2;
      const scrAng = -Math.PI / 2 - rel; // 正前方在屏幕正上方(-PI/2)，右侧来源向右转
      c.save();
      c.strokeStyle = `rgba(255,45,45,${(this.hurtT / 0.65) * 0.88})`;
      c.lineWidth = 8 * d; c.lineCap = 'round';
      c.beginPath(); c.arc(cx, cy, 108 * d, scrAng - 0.36, scrAng + 0.36); c.stroke();
      c.restore();
    }
    // 近战刀光 / 速度线 / 命中冲击星芒
    if (this.meleeT > 0) {
      const a = this.meleeT / 0.38, u = 1 - a;
      // 冲刺速度线
      c.save();
      c.strokeStyle = `rgba(255,255,255,${a * 0.48})`; c.lineWidth = 2.2 * d;
      for (let i = 0; i < 14; i++) {
        const ang = (i / 14) * Math.PI * 2 + 0.2;
        const r0 = Math.min(W, H) * (0.38 - u * 0.05), r1 = Math.max(W, H) * 0.65;
        c.beginPath(); c.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0); c.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1); c.stroke();
      }
      // 弧形刀光 / 飞踢冲击气浪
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

// ———————— 伤害飘字 ————————
export class DamageNumbers {
  constructor(layer) { this.layer = layer; this.items = []; this.stacks = new Map(); this.v = new THREE.Vector3(); }
  add(info, camera) {
    const stack = settings.stackDamage;
    const cls = 'dmg' + (info.head ? ' head' : '') + (info.armor >= 2 ? ' s' + info.armor : '');
    const val = Math.round(info.dealt);
    if (stack) {
      const s = this.stacks.get(info.enemy);
      if (s && s.t > 0) { s.total += val; s.t = 1.1; s.el.textContent = s.total; s.el.className = cls; s.el.style.transform = 'translate(-50%,-50%) scale(1.25)'; s.point.copy(info.point); s.age = 0; return; }
    }
    const el = document.createElement('div'); el.className = cls; el.textContent = val; this.layer.appendChild(el);
    const it = { el, point: info.point.clone(), t: 1.1, age: 0, total: val, enemy: info.enemy };
    this.items.push(it); if (stack) this.stacks.set(info.enemy, it);
  }
  update(dt, camera) {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i]; it.t -= dt; it.age += dt;
      if (it.t <= 0) { it.el.remove(); this.items.splice(i, 1); if (this.stacks.get(it.enemy) === it) this.stacks.delete(it.enemy); continue; }
      this.v.copy(it.point); this.v.y += it.age * 0.6 + 0.2; this.v.project(camera);
      if (this.v.z > 1) { it.el.style.display = 'none'; continue; }
      it.el.style.display = 'block';
      it.el.style.left = ((this.v.x * 0.5 + 0.5) * innerWidth + 26) + 'px';
      it.el.style.top = ((-this.v.y * 0.5 + 0.5) * innerHeight) + 'px';
      it.el.style.opacity = Math.min(1, it.t / 0.4);
      if (it.age > 0.08) it.el.style.transform = 'translate(-50%,-50%) scale(1)';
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

    // 十字键按住连发：仅对 slider 滑条生效，choice/toggle 严格按一下切一格
    const cur = this.items[this.focus];
    const heldLr = (pad.down[BTN.LEFT] ? -1 : 0) + (pad.down[BTN.RIGHT] ? 1 : 0);
    if (!heldLr) {
      this.dpadRepeat = 0;
    } else if (cur && cur.type === 'slider' && !lr) {
      this.dpadRepeat -= dt;
      if (this.dpadRepeat <= 0) { lr = heldLr; this.dpadRepeat = 0.08; }
    }

    // 左摇杆独立连发（不干扰十字键计时器）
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
