// 玩家：移动物理、瞄准（ALC / 辅助瞄准）、射击、后坐力、技能
import * as THREE from 'three';
import { pad, BTN, applyCurve } from './gamepad.js';
import { settings, getAimProfile } from './settings.js';
import { WEAPONS, SCOPES, ATTACH_TIERS, MAG_TABLE, MUZZLE_RECOIL, MUZZLE_SPREAD, STOCK_SWAP, STOCK_RELOAD, STOCK_ADS } from './weapons.js';
import { sfx } from './audio.js';

export const kb = { keys: new Set(), pressed: new Set(), mdx: 0, mdy: 0, mb: [false, false, false], lastActive: 0, wheel: 0 };

const D2R = Math.PI / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export class Player {
  constructor(world, enemies, fx, gunView) {
    this.world = world; this.enemies = enemies; this.fx = fx; this.gun = gunView;
    this.pos = new THREE.Vector3(); this.vel = new THREE.Vector3();
    this.camQuat = new THREE.Quaternion();
    this.camPos = new THREE.Vector3();
    this.eye = 1.65; this.radius = 0.4;
    this.ev = {};
    this.device = 'pad';
    this.reset();
  }

  reset() {
    const s = this.world.spawn;
    this.pos.set(s.x, 0, s.z); this.vel.set(0, 0, 0);
    this.yaw = 0; this.pitch = 0; this.pendYaw = 0; this.pendPitch = 0;
    this.hp = 100; this.shield = 100; this.shieldRegenCap = 100; this.alive = true; this.sinceHurt = 99;
    this.grounded = true; this.sliding = false; this.slideT = 0; this.crouching = false; this.sprinting = false; this.sprintOff = 0;
    this.eye = 1.65;
    this.attach = { mag: 0, muzzle: 0, stock: 0 };
    this.weapon = 0; this.lastWeapon = 1; this.ammo = WEAPONS.map((w, i) => this.getMag(i));
    this.goldReloadT = WEAPONS.map(() => 0);
    this.fireCd = 0; this.shotIdx = 0; this.sinceShot = 9; this.semiBuf = 0; this.trigPrev = false;
    this.reloading = false; this.tacticalReload = false; this.reloadT = 0; this.reloadTotal = 1; this.swapT = 0.3;
    this.ads = 0; this.scope = 0; this.choke = 0;
    this.meleeCd = 0;
    this.meleeT = 0; this.meleeKind = 'blade'; this.shakeT = 0; this.shakeMag = 0; this.rollKick = 0; this.hitstopT = 0;
    this.moveSpeed = 0; this.outerHoldT = 0; this.nearPickup = null;
    this.assistTarget = null; this.assistOn = false; this.slowZone = false;
    this.magId = 0; this.stats = this.newStats();
    this.streak = 0; this.lastKillT = -99;
    this.crouchLatch = false; this._crouchReleaseWait = false; this.sprintLatch = false; this._yawRateDeg = 0;
    if (this.gun) { this.gun.setWeapon(0); this.gun.meleeT = 0; }
  }
  newStats() {
    return {
      shots: 0, hits: 0, damage: 0, kills: 0, oneClips: 0, heads: 0,
      padShots: 0, kbShots: 0, mouseAimPx: 0, kbMoveT: 0, padActiveT: 0, padName: '',
    };
  }

  getInputAudit() {
    const s = this.stats;
    const kbTouched = s.kbShots > 0 || s.mouseAimPx > 45 || s.kbMoveT > 0.25;
    const padUsed = s.padShots > 0 || s.padActiveT > 0.25;
    if (padUsed && !kbTouched) {
      return { status: 'pure_pad', code: 'P', label: '纯手柄认证', short: '纯手柄', detail: s.padName || 'XInput 标准手柄', cls: 'pure' };
    }
    if (padUsed && kbTouched) {
      return { status: 'mixed', code: 'M', label: '检测到键鼠介入', short: '键鼠介入', detail: '对局中检测到鼠标/键盘操作，不计入纯手柄榜', cls: 'mixed' };
    }
    return { status: 'kb', code: 'K', label: '键鼠游玩', short: '键鼠', detail: '未检测到手柄操作，不计入纯手柄榜', cls: 'kb' };
  }

  get def() { return WEAPONS[this.weapon]; }

  getMag(idx = this.weapon) {
    const w = WEAPONS[idx];
    return (MAG_TABLE[w.id] && MAG_TABLE[w.id][this.attach.mag]) || w.mag;
  }

  setPresetLoadout(att = { mag: 0, muzzle: 0, stock: 0 }, scopeIdx = 0) {
    this.attach = { mag: att.mag || 0, muzzle: att.muzzle || 0, stock: att.stock || 0 };
    this.scope = scopeIdx || 0;
    this.ammo = WEAPONS.map((w, i) => this.getMag(i));
    this.reloading = false;
  }

  equipAttachment(pick) {
    if (!pick) return;
    if (pick.kind === 'fullGold') {
      this.attach = { mag: 4, muzzle: 4, stock: 4 };
      this.scope = 3;
      this.ammo = WEAPONS.map((w, i) => this.getMag(i));
      this.reloading = false;
    } else if (pick.kind === 'mag') {
      this.attach.mag = pick.tier;
      this.ammo = WEAPONS.map((w, i) => this.getMag(i));
      this.reloading = false;
    } else if (pick.kind === 'muzzle') {
      this.attach.muzzle = pick.tier;
    } else if (pick.kind === 'stock') {
      this.attach.stock = pick.tier;
    } else if (pick.kind === 'scope') {
      this.scope = pick.scopeIdx;
      if (this.ev.onScope) this.ev.onScope(SCOPES[this.scope]);
    }
    sfx.pickup(pick.tier || 1);
    pad.rumble(0.25, 0.35, 70);
    if (this.ev.onPickup) this.ev.onPickup(pick);
  }

  /** tan(vfov/2) 缩放：腰射 1，开镜 = scope.mul */
  fovFactor() {
    const z = 1 + (SCOPES[this.scope].mul - 1) * this.ads;
    const meleeZoom = this.meleeT > 0.30 ? 1.05 : 1;
    return z * (this.sprinting ? 1.03 : 1) * meleeZoom;
  }

  hurt(dmg, from) {
    if (!this.alive) return;
    this.sinceHurt = 0;
    let rest = dmg;
    if (this.shield > 0) { const a = Math.min(this.shield, rest); this.shield -= a; rest -= a; }
    this.hp -= rest;
    sfx.hurt();
    pad.rumble(0.6, 0.3, 120);
    if (this.ev.onHurt) this.ev.onHurt(dmg, from);
    if (this.hp <= 0) { this.hp = 0; this.alive = false; if (this.ev.onDeath) this.ev.onDeath(); }
  }

  readIntent() {
    const I = { mx: 0, my: 0, rx: 0, ry: 0, lookMag: 0, rAtOuter: false, fire: false, ads: false, jump: false, crouchP: false, crouchH: false,
      reload: false, swapLast: false, next: 0, melee: false, sprintBtn: false, scope: false, num: -1 };
    this.device = kb.lastActive > pad.lastActive ? 'kb' : (pad.connected ? 'pad' : 'kb');
    if (pad.connected) {
      I.mx += pad.lx; I.my += -pad.ly;
      I.rx = pad.rx; I.ry = pad.ry; I.lookMag = pad.rmag; I.rAtOuter = pad.rAtOuter;
      I.fire = I.fire || pad.down[BTN.RT]; I.ads = I.ads || pad.down[BTN.LT];
      I.jump = I.jump || pad.pressed[BTN.A]; I.crouchP = I.crouchP || pad.pressed[BTN.B]; I.crouchH = I.crouchH || pad.down[BTN.B];
      I.reload = I.reload || pad.pressed[BTN.X]; I.swapLast = I.swapLast || pad.pressed[BTN.Y];
      if (pad.pressed[BTN.LB]) I.next = -1;
      if (pad.pressed[BTN.RB]) I.next = 1;
      I.melee = I.melee || pad.pressed[BTN.R3]; I.sprintBtn = I.sprintBtn || pad.pressed[BTN.L3];
      I.scope = I.scope || pad.pressed[BTN.UP];
      if (pad.pressed[BTN.RIGHT]) I.next = 1;
      if (pad.pressed[BTN.LEFT]) I.next = -1;
    }
    const K = kb.keys, P = kb.pressed;
    const kx = (K.has('KeyD') ? 1 : 0) - (K.has('KeyA') ? 1 : 0), ky = (K.has('KeyW') ? 1 : 0) - (K.has('KeyS') ? 1 : 0);
    if (kx || ky) { const m = Math.hypot(kx, ky); I.mx += kx / m; I.my += ky / m; }
    const m2 = Math.hypot(I.mx, I.my); if (m2 > 1) { I.mx /= m2; I.my /= m2; }
    if (kb.mdx || kb.mdy) {
      const ms = this.ads > 0.5 ? 0.045 : 0.07;
      this.yaw -= kb.mdx * ms * D2R; this.pitch -= kb.mdy * ms * D2R;
    }
    I.fire = I.fire || kb.mb[0]; I.ads = I.ads || kb.mb[2];
    I.jump = I.jump || P.has('Space');
    I.crouchP = I.crouchP || P.has('KeyC') || P.has('ControlLeft'); I.crouchH = I.crouchH || K.has('KeyC');
    I.reload = I.reload || P.has('KeyR'); I.swapLast = I.swapLast || P.has('KeyX');
    if (P.has('KeyQ')) I.next = -1;
    if (P.has('KeyE')) I.next = 1;
    I.melee = I.melee || P.has('KeyF');
    I.sprintBtn = I.sprintBtn || P.has('ShiftLeft');
    I.scope = I.scope || P.has('KeyZ');
    for (let i = 1; i <= 5; i++) if (P.has('Digit' + i)) I.num = i - 1;
    if (kb.wheel) { I.next = kb.wheel > 0 ? 1 : -1; }
    return I;
  }

  findAssistTarget(cp, fwd) {
    const cone = (this.ads > 0.5 ? 7.5 : 5.5) * D2R;
    let best = null, bestA = cone;
    for (const e of this.enemies.list) {
      if (!e.alive) continue;
      const cy = e.y + 1.2 * (1 - e.crouch * 0.28);
      const dx = e.x - cp.x, dy = cy - cp.y, dz = e.z - cp.z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist > 55 || dist < 1) continue;
      const a = Math.acos(clamp((dx * fwd.x + dy * fwd.y + dz * fwd.z) / dist, -1, 1));
      if (a < bestA) {
        const dir = new THREE.Vector3(dx / dist, dy / dist, dz / dist);
        if (this.world.raycast(cp, dir, dist) < dist - 0.6) continue;
        best = { e, dist, angle: a }; bestA = a;
      }
    }
    return best;
  }

  update(dt, I) {
    this.sinceShot += dt; this.sinceHurt += dt;
    this.meleeCd = Math.max(0, this.meleeCd - dt);
    this.meleeT = Math.max(0, this.meleeT - dt); this.shakeT = Math.max(0, this.shakeT - dt);
    this.rollKick *= Math.pow(0.002, dt); this.hitstopT = Math.max(0, this.hitstopT - dt);
    this.swapT = Math.max(0, this.swapT - dt);
    if (!this.alive) I = { mx: 0, my: 0, rx: 0, ry: 0, lookMag: 0, rAtOuter: false, fire: false, ads: false, jump: false, crouchP: false, crouchH: false, reload: false, swapLast: false, next: 0, melee: false, sprintBtn: false, scope: false, num: -1 };

    const cam0 = new THREE.Vector3(this.pos.x, this.pos.y + this.eye, this.pos.z);
    const fwd0 = new THREE.Vector3(-Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch), -Math.cos(this.yaw) * Math.cos(this.pitch));
    this.nearPickup = this.alive ? this.world.findNearPickup(cam0, fwd0) : null;

    if (I.swapLast) this.switchTo(this.lastWeapon);
    if (I.next) this.switchTo((this.weapon + I.next + WEAPONS.length) % WEAPONS.length);
    if (I.num >= 0) this.switchTo(I.num);
    if (I.scope) { this.scope = (this.scope + 1) % SCOPES.length; sfx.ui(); if (this.ev.onScope) this.ev.onScope(SCOPES[this.scope]); }
    if (I.reload) {
      if (this.nearPickup) this.equipAttachment(this.nearPickup);
      else this.startReload();
    }
    if (I.melee && this.meleeCd <= 0) this.melee();

    const wantAds = I.ads && this.swapT <= 0.1;
    this.ads += ((wantAds ? 1 : 0) - this.ads) * Math.min(1, dt * 12 * STOCK_ADS[this.attach.stock]);
    if (this.ads < 0.003) this.ads = 0;
    if (this.weapon === 4 && wantAds && !this.reloading) this.choke = Math.min(1, this.choke + dt / WEAPONS[4].choke);
    else this.choke = Math.max(0, this.choke - dt * 3);

    this.enemies.setThreatHighlight(!!(SCOPES[this.scope].threat && this.ads > 0.35 && this.alive));

    // 全程输入设备实时审计（区分纯手柄 / 混用键鼠 / 纯键鼠）
    if (this.alive) {
      if (pad.connected) {
        if (!this.stats.padName) {
          this.stats.padName = (pad.id || '')
            .replace(/\s*\(XInput\s+STANDARD\s+GAMEPAD\)/i, ' · XInput')
            .replace(/\s*\(STANDARD\s+GAMEPAD.*?\)/i, '')
            .trim()
            .slice(0, 34) || 'XInput 标准手柄';
        }
        if (pad.lmag > 0.15 || pad.rmag > 0.15 || pad.down[BTN.RT] || pad.down[BTN.LT] || pad.anyPressed) {
          this.stats.padActiveT += dt;
        }
      }
      const mDelta = Math.hypot(kb.mdx || 0, kb.mdy || 0);
      if (mDelta > 0) this.stats.mouseAimPx += mDelta;
      const K = kb.keys;
      if (K.has('KeyW') || K.has('KeyA') || K.has('KeyS') || K.has('KeyD') || K.has('Space') || K.has('ShiftLeft') || K.has('KeyC') || K.has('KeyR') || K.has('KeyF')) {
        this.stats.kbMoveT += dt;
      }
    }

    // 视角（标准 1~8 档 / 5 大响应曲线 / ALC 独立纵向 & 外圈加速滞后）
    const aim = getAimProfile();
    if (I.rAtOuter) this.outerHoldT += dt; else this.outerHoldT = 0;
    let yawRate = 0, pitchRate = 0;
    const padLook = pad.connected && I.lookMag > 0;
    if (padLook) {
      const n = I.lookMag;
      const cv = applyCurve(n, aim.curveType, aim.alcCurve);
      const scale = cv / n;
      const cx = (I.rx || 0) * scale, cy = (I.ry || 0) * scale;
      const tAds = this.ads;
      const scopeComp = 1 + (SCOPES[this.scope].mul - 1) * tAds * 0.35;
      const baseYaw = aim.yaw + (aim.adsYaw - aim.yaw) * tAds;
      const basePitch = aim.pitch + (aim.adsPitch - aim.pitch) * tAds;
      const exYaw = aim.extraYaw + (aim.adsExtraYaw - aim.extraYaw) * tAds;
      const exPitch = aim.extraPitch + (aim.adsExtraPitch - aim.extraPitch) * tAds;
      const rDelay = aim.rampDelay + (aim.adsRampDelay - aim.rampDelay) * tAds;
      const rTime = aim.rampTime + (aim.adsRampTime - aim.rampTime) * tAds;
      let ramp = 0;
      if (I.rAtOuter && this.outerHoldT >= rDelay) {
        ramp = rTime > 0 ? clamp((this.outerHoldT - rDelay) / rTime, 0, 1) : 1;
      }
      const dirX = (I.rx || 0) / n, dirY = (I.ry || 0) / n;
      yawRate = (-cx * baseYaw - dirX * exYaw * ramp) * scopeComp;
      pitchRate = (-cy * basePitch - dirY * exPitch * ramp) * (settings.invertY ? -1 : 1) * scopeComp;
    }

    this.assistOn = pad.connected && this.device === 'pad' && settings.assist !== 'off' && this.alive;
    this.assistTarget = null; this.slowZone = false;
    if (this.assistOn) {
      const tg = this.findAssistTarget(cam0, fwd0);
      this.assistTarget = tg;
      if (tg) {
        const k = settings.assist === 'console' ? 0.6 : 0.4;
        const coneAng = (this.ads > 0.5 ? 7.5 : 5.5) * D2R;
        const inner = 1 - clamp(tg.angle / coneAng, 0, 1);
        const slow = 1 - (settings.assist === 'console' ? 0.42 : 0.32) * Math.min(1, inner * 1.6);
        if (padLook) { yawRate *= slow; pitchRate *= slow; this.slowZone = true; }
        if (pad.lmag > 0.15 || padLook) {
          const e = tg.e;
          const relVx = e.vx - this.vel.x, relVz = -this.vel.z, relVy = (e.jumpV || 0) - this.vel.y;
          const rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw);
          const lat = relVx * rx + relVz * rz;
          const w = -lat / tg.dist;       // rad/s，正 = 向左转
          const wy = relVy / tg.dist;
          const gate = pad.lmag > 0.15 ? 1 : 0.7;
          this.pendYaw += w * k * gate * dt;
          this.pendPitch += wy * k * 0.3 * gate * dt;
        }
      }
    }
    this.yaw += yawRate * D2R * dt;
    this.pitch += pitchRate * D2R * dt;
    this._yawRateDeg = Math.abs(yawRate);

    this.updateMovement(dt, I);
    this.updateWeapon(dt, I);

    const ap = Math.min(1, dt * 26);
    this.yaw += this.pendYaw * ap; this.pendYaw -= this.pendYaw * ap;
    this.pitch += this.pendPitch * ap; this.pendPitch -= this.pendPitch * ap;
    this.pitch = clamp(this.pitch, -85 * D2R, 85 * D2R);

    if (this.alive && this.sinceHurt > 5 && this.shield < this.shieldRegenCap) this.shield = Math.min(this.shieldRegenCap, this.shield + 12 * dt);

    this.camPos.set(this.pos.x, this.pos.y + this.eye, this.pos.z);
    const sh = this.shakeT > 0 ? this.shakeMag * (this.shakeT / 0.22) : 0;
    const sp = sh ? (Math.random() - 0.5) * sh : 0, sy = sh ? (Math.random() - 0.5) * sh : 0;
    this.camQuat.setFromEuler(new THREE.Euler(clamp(this.pitch + sp, -85 * D2R, 85 * D2R), this.yaw + sy, this.rollKick, 'YXZ'));
  }

  switchTo(i) {
    if (i === this.weapon || i < 0 || i >= WEAPONS.length) return;
    this.lastWeapon = this.weapon; this.weapon = i;
    this.reloading = false; this.tacticalReload = false;
    this.swapT = 0.35 * STOCK_SWAP[this.attach.stock];
    this.fireCd = Math.max(0, this.fireCd);
    this.shotIdx = 0; this.choke = 0;
    this.gun.setWeapon(i); sfx.swap();
    if (this.ev.onSwitch) this.ev.onSwitch(WEAPONS[i]);
  }

  startReload() {
    const d = this.def;
    const cur = this.ammo[this.weapon], maxMag = this.getMag();
    if (this.reloading || cur >= maxMag || this.swapT > 0 || !this.alive) return;
    const tactical = cur > 0;
    const base = Math.max(0.55, d.reload - (tactical ? 0.6 : 0));
    this.tacticalReload = tactical;
    this.reloading = true; this.reloadT = 0;
    this.reloadTotal = Math.max(0.55, base * STOCK_RELOAD[this.attach.stock]);
    sfx.reload(tactical);
  }

  melee() {
    this.meleeCd = 0.70;
    this.meleeT = 0.50;
    this.meleeKind = !this.grounded ? 'kick' : (settings.meleeStyle || 'blade');
    const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw);
    // 1. 吸附目标搜索（4.4m 锥形范围）
    let lungeTarget = null, bestD = 4.4;
    for (const e of this.enemies.list) {
      if (!e.alive) continue;
      const dx = e.x - this.pos.x, dz = e.z - this.pos.z, d = Math.hypot(dx, dz);
      if (d < bestD && (dx * fx + dz * fz) / (d || 1) > 0.62) { bestD = d; lungeTarget = e; }
    }
    let lx = fx, lz = fz;
    if (lungeTarget) {
      const dx = lungeTarget.x - this.pos.x, dz = lungeTarget.z - this.pos.z, l = Math.hypot(dx, dz) || 1;
      lx = dx / l; lz = dz / l;
      const spd = l > 1.8 ? 11.5 : 4.2;
      this.vel.x = lx * spd; this.vel.z = lz * spd;
    } else {
      this.vel.x += fx * 7.5; this.vel.z += fz * 7.5;
    }
    this.rollKick = (Math.random() < 0.5 ? -1 : 1) * 0.05;
    const hColor = this.meleeKind === 'blade' ? 0xff7a1a : this.meleeKind === 'neon' ? 0x38bdf8 : 0xff9a3c;
    const hitPtFront = this.camPos.clone().add(new THREE.Vector3(0, 0, -1.35).applyQuaternion(this.camQuat));
    this.fx.slashArc(hitPtFront, this.camQuat, hColor);

    // 2. 命中判定（3.6m）
    let hitEnemy = null, bestHitD = 3.6;
    for (const e of this.enemies.list) {
      if (!e.alive) continue;
      const dx = e.x - this.pos.x, dz = e.z - this.pos.z, d = Math.hypot(dx, dz);
      if (d < bestHitD && (dx * lx + dz * lz) / (d || 1) > 0.55) { bestHitD = d; hitEnemy = e; }
    }
    let didHit = false;
    if (hitEnemy) {
      didHit = true;
      const hitPt = new THREE.Vector3(hitEnemy.x, hitEnemy.y + 1.25, hitEnemy.z);
      this.registerHit(hitEnemy, 'body', 30, hitPt, false, true);
      this.enemies.knockback(hitEnemy, lx, lz, 10.5, 4.2);
      this.fx.shockwave(hitPt, hColor, 1.9, 0.38);
      this.fx.burst(hitPt, hColor, 20, 6.5, 1.35, 0.55);
      this.fx.burst(hitPt, 0xffffff, 10, 4.8, 1.1, 0.45);
      this.shakeT = 0.22; this.shakeMag = 0.045;
      this.rollKick = (Math.random() < 0.5 ? -1 : 1) * 0.09;
      this.hitstopT = 0.035;
      sfx.meleeHit(this.meleeKind);
      pad.rumble(1.0, 0.9, 190);
    } else {
      sfx.meleeSwing(this.meleeKind);
      pad.rumble(0.22, 0.45, 90);
    }
    if (this.gun) this.gun.triggerMelee(this.meleeKind, didHit);
    if (this.ev.onMelee) this.ev.onMelee({ kind: this.meleeKind, hit: didHit, color: hColor });
  }

  updateMovement(dt, I) {
    const world = this.world;
    const wasGrounded = this.grounded;
    const speedH = Math.hypot(this.vel.x, this.vel.z);
    const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw), rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw);
    let wx = fx * I.my + rx * I.mx, wz = fz * I.my + rz * I.mx;
    const wishMag = Math.min(1, Math.hypot(wx, wz));
    if (wishMag > 0) { const l = Math.hypot(wx, wz); wx /= l; wz /= l; }

    if (I.sprintBtn) this.sprintLatch = !this.sprintLatch;
    if (wishMag < 0.2) this.sprintLatch = false;
    const wantSprint = (settings.autoSprint ? wishMag > 0.85 : this.sprintLatch) && I.my > 0.3;
    if (I.fire || this.ads > 0.4) this.sprintOff = 0.35;
    this.sprintOff = Math.max(0, this.sprintOff - dt);
    this.sprinting = wantSprint && this.sprintOff <= 0 && !this.reloading && !this.sliding && this.alive;

    if (I.crouchP && this.alive) {
      if (this.grounded && speedH > 5.5 && !this.sliding && (this.sprinting || this.moveSpeed > 6)) {
        this.sliding = true; this.slideT = 0;
        const boost = Math.max(speedH, 9.5), k = boost / (speedH || 1);
        this.vel.x *= k; this.vel.z *= k; sfx.slide(); pad.rumble(0.2, 0.3, 250);
      } else if (this.sliding && this.slideT > 0.25) this.sliding = false;
      else if (!this.sliding && settings.crouchMode !== 'hold') this.crouchLatch = !this.crouchLatch;
    }
    if (!I.crouchH) this._crouchReleaseWait = false;
    this.crouching = (settings.crouchMode === 'hold' ? (I.crouchH && !this._crouchReleaseWait) : this.crouchLatch) && !this.sliding;

    if (this.sliding) {
      this.slideT += dt;
      const sp = Math.hypot(this.vel.x, this.vel.z);
      if (sp > 0.1) {
        let dx = this.vel.x / sp, dz = this.vel.z / sp;
        const h0 = world.groundAt(this.pos.x, this.pos.z, this.pos.y + 0.5), h1 = world.groundAt(this.pos.x + dx * 0.8, this.pos.z + dz * 0.8, this.pos.y + 0.5);
        const slope = (h0 - h1) / 0.8;
        const ns = clamp(sp + (slope > 0.05 ? slope * 38 * dt : -3.2 * dt), 0, 22);
        dx += rx * I.mx * dt * 1.6; dz += rz * I.mx * dt * 1.6;
        const l = Math.hypot(dx, dz) || 1;
        this.vel.x = dx / l * ns; this.vel.z = dz / l * ns;
      }
      if (Math.hypot(this.vel.x, this.vel.z) < 3.2) this.sliding = false;
    }

    let maxSpeed = this.sprinting ? 7.6 : (this.crouching ? 3.0 : 5.4);
    if (this.ads > 0.3) maxSpeed *= 0.72;
    if (!this.sliding) {
      const tx = wx * maxSpeed * wishMag, tz = wz * maxSpeed * wishMag;
      let dvx = tx - this.vel.x, dvz = tz - this.vel.z;
      const dl = Math.hypot(dvx, dvz);
      const acc = this.grounded ? 42 : 9;
      if (dl > 0) { const s = Math.min(dl, acc * dt) / dl; dvx *= s; dvz *= s; }
      if (this.grounded) { this.vel.x += dvx; this.vel.z += dvz; }
      else {
        const cur = Math.hypot(this.vel.x, this.vel.z);
        this.vel.x += dvx * 0.5; this.vel.z += dvz * 0.5;
        const nw = Math.hypot(this.vel.x, this.vel.z), cap = Math.max(cur, maxSpeed);
        if (nw > cap) { this.vel.x *= cap / nw; this.vel.z *= cap / nw; }
      }
    }

    if (I.jump && this.grounded && this.alive) {
      if (this.crouching && !this.sliding) {
        // 下蹲状态下按跳：先起身站立，不直接起跳（保留滑铲跳身法）
        this.crouchLatch = false;
        this.crouching = false;
        if (settings.crouchMode === 'hold') this._crouchReleaseWait = true;
      } else {
        this.vel.y = 7.4; this.grounded = false;
        if (this.sliding) { this.sliding = false; this.vel.x *= 1.1; this.vel.z *= 1.1; }
        sfx.jump();
      }
    }
    this.vel.y -= 18 * dt;
    const oldY = this.pos.y;
    this.pos.x += this.vel.x * dt; this.pos.z += this.vel.z * dt;
    const bx = this.pos.x, bz = this.pos.z;
    if (world.collide(this.pos, this.radius, this.eye + 0.1)) {
      const nx = this.pos.x - bx, nz = this.pos.z - bz, nl = Math.hypot(nx, nz);
      if (nl > 1e-6) { const ux = nx / nl, uz = nz / nl, vn = this.vel.x * ux + this.vel.z * uz; if (vn < 0) { this.vel.x -= ux * vn; this.vel.z -= uz * vn; } }
    }
    // 与活体奶娃防穿模推离
    for (const e of this.enemies.list) {
      if (!e.alive || Math.abs(this.pos.y - e.y) > 1.7) continue;
      const dx = this.pos.x - e.x, dz = this.pos.z - e.z, d = Math.hypot(dx, dz), minD = 0.85;
      if (d < minD) {
        const ux = d > 1e-4 ? dx / d : 0, uz = d > 1e-4 ? dz / d : 1;
        this.pos.x = e.x + ux * minD; this.pos.z = e.z + uz * minD;
        const vn = this.vel.x * ux + this.vel.z * uz; if (vn < 0) { this.vel.x -= ux * vn; this.vel.z -= uz * vn; }
      }
    }
    this.pos.y += this.vel.y * dt;
    const gh = world.groundAt(this.pos.x, this.pos.z, oldY);
    if (this.vel.y <= 0 && this.pos.y <= gh + (wasGrounded ? 0.55 : 0)) {
      this.pos.y = gh; this.vel.y = 0; this.grounded = true;
      if (!wasGrounded) { sfx.land(); pad.rumble(0.35, 0.1, 90); }
    } else this.grounded = false;

    // 360° 全向弹射跳板
    if (this.alive && this.pos.y <= 0.65 && this.vel.y <= 1.5) {
      for (const p of world.pads) {
        if (p.cd <= 0 && Math.hypot(this.pos.x - p.x, this.pos.z - p.z) < p.r) {
          p.cd = 0.55;
          let lx, lz, hSpd, vy;
          if (speedH > 1.0) {
            lx = this.vel.x / speedH; lz = this.vel.z / speedH;
            hSpd = this.sliding ? Math.max(p.boost * 1.30, speedH * 1.25) : Math.max(p.boost, speedH * 1.15);
            vy = this.sliding ? p.up * 0.80 : p.up;
          } else if (wishMag > 0.15) {
            lx = wx; lz = wz;
            hSpd = p.boost; vy = p.up;
          } else {
            lx = fx; lz = fz;
            hSpd = 4.0; vy = p.up + 1.5;
          }
          this.vel.set(lx * hSpd, vy, lz * hSpd);
          this.grounded = false; this.sliding = false;
          sfx.pad(); pad.rumble(0.8, 0.5, 200);
          break;
        }
      }
    }
    if (this.pos.y < -20) { this.pos.set(0, 0, 0); this.vel.set(0, 0, 0); }

    const tEye = (this.sliding || this.crouching) ? 1.05 : 1.65;
    this.eye += (tEye - this.eye) * Math.min(1, dt * 14);
    this.moveSpeed = Math.hypot(this.vel.x, this.vel.z);
  }

  updateWeapon(dt, I) {
    const d = this.def;
    let reloadJustFinished = false;
    if (this.reloading) {
      this.reloadT += dt;
      if (this.reloadT >= this.reloadTotal) {
        this.reloading = false; this.tacticalReload = false;
        this.ammo[this.weapon] = this.getMag(); this.magId++;
        this.fireCd = Math.max(0, this.fireCd);
        reloadJustFinished = true;
      }
    }
    // 金扩容弹匣：收起的枪后台 2.4 秒自动装填满
    if (this.attach.mag >= 4) {
      for (let i = 0; i < WEAPONS.length; i++) {
        if (i === this.weapon) { this.goldReloadT[i] = 0; continue; }
        if (this.ammo[i] < this.getMag(i)) {
          this.goldReloadT[i] += dt;
          if (this.goldReloadT[i] >= 2.4) { this.ammo[i] = this.getMag(i); this.goldReloadT[i] = 0; }
        } else this.goldReloadT[i] = 0;
      }
    }
    const trig = I.fire && this.alive;
    if (trig && !this.trigPrev) this.semiBuf = 0.15;
    this.semiBuf = Math.max(0, this.semiBuf - dt);
    this.trigPrev = trig;
    const canFireNow = !this.reloading && this.swapT <= 0 && this.alive;
    const wantFire = d.auto ? trig : this.semiBuf > 0;
    if (canFireNow && wantFire && !reloadJustFinished) {
      this.fireCd = Math.max(this.fireCd - dt, -dt);
    } else {
      this.fireCd = Math.max(0, this.fireCd - dt);
    }
    if (this.sinceShot > 0.32) this.shotIdx = 0;

    const interval = 60 / d.rpm;
    let guard = 0;
    while (!this.reloading && this.swapT <= 0 && this.alive && this.fireCd <= 0 && guard++ < 6) {
      const want = d.auto ? trig : this.semiBuf > 0;
      if (!want) break;
      if (this.ammo[this.weapon] <= 0) {
        if (!this._emptyPlayed) { sfx.empty(); this._emptyPlayed = true; }
        this.semiBuf = 0;
        this.startReload(); break;
      }
      this._emptyPlayed = false;
      this.shoot(d);
      this.fireCd += interval;
      if (!d.auto) this.semiBuf = 0;
    }
    if (!trig) this._emptyPlayed = false;
  }

  shoot(d) {
    this.ammo[this.weapon]--; this.sinceShot = 0; this.stats.shots++;
    if (kb.mb[0] && !pad.down[BTN.RT]) this.stats.kbShots++;
    else if (pad.connected && (pad.down[BTN.RT] || this.device === 'pad')) this.stats.padShots++;
    else this.stats.kbShots++;
    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camQuat);
    const rightV = new THREE.Vector3(1, 0, 0).applyQuaternion(this.camQuat);
    const upV = new THREE.Vector3(0, 1, 0).applyQuaternion(this.camQuat);
    const origin = this.camPos;
    const moveK = 1 + Math.min(1.2, this.moveSpeed / 7) * (this.grounded ? 0.5 : 1.2);
    const muzSpread = MUZZLE_SPREAD[this.attach.muzzle];
    let spread = (this.ads > 0.5 ? d.adsSpread * (1 + this.moveSpeed * 0.02) : d.hipSpread * moveK * muzSpread) * D2R;
    if (d.id === 'g9') spread *= (1 - 0.92 * this.choke);
    let anyHit = false;
    const muzzle = origin.clone().addScaledVector(fwd, 0.7).addScaledVector(rightV, 0.15 * (1 - this.ads)).addScaledVector(upV, -0.12 * (1 - this.ads));
    for (let i = 0; i < d.pellets; i++) {
      let sx = 0, sy = 0;
      if (d.pellets > 1) {
        if (i > 0) { const a = (i - 1) * Math.PI / 4 + (Math.random() - 0.5) * 0.3, r = spread * (0.65 + Math.random() * 0.35); sx = Math.cos(a) * r; sy = Math.sin(a) * r; }
      } else { const a = Math.random() * Math.PI * 2, r = spread * Math.sqrt(Math.random()); sx = Math.cos(a) * r; sy = Math.sin(a) * r; }
      const dir = fwd.clone().addScaledVector(rightV, Math.tan(sx)).addScaledVector(upV, Math.tan(sy)).normalize();
      const wd = this.world.raycast(origin, dir, d.range);
      const sh = this.world.rayStartSign(origin, dir, wd);
      const pk = this.world.rayPickups(origin, dir, wd);
      const eh = this.enemies.raycast(origin, dir, wd);
      const fh = this.world.rayFlips(origin, dir, wd);
      let endDist = wd;
      if (sh && (!eh || sh.dist < eh.dist) && (!pk || sh.dist < pk.dist)) {
        endDist = sh.dist;
        this.world.triggerStartSign();
        sfx.startGong();
        this.fx.burst(sh.point, 0xff8a3d, 16, 6, 1.3, 0.6);
        anyHit = true;
        if (this.ev.onStartCampaign && i === 0) this.ev.onStartCampaign();
      } else if (pk && (!eh || pk.dist < eh.dist) && (!fh || pk.dist < fh.dist)) {
        endDist = pk.dist;
        const hitPt = origin.clone().addScaledVector(dir, endDist);
        this.fx.burst(hitPt, ATTACH_TIERS[pk.pickup.tier || 4].hex, 10, 4, 1.1, 0.45);
        if (i === 0) this.equipAttachment(pk.pickup);
        anyHit = true;
      } else if (fh && (!eh || fh.dist < eh.dist)) {
        endDist = fh.dist; fh.flip.target = 1; fh.flip.t = 0; sfx.flip(); anyHit = true;
        this.fx.burst(origin.clone().addScaledVector(dir, endDist), 0xffaa33, 6, 3, 1, 0.4);
      } else if (eh) {
        endDist = eh.dist;
        const pt = origin.clone().addScaledVector(dir, endDist);
        let dmg = eh.part === 'head' ? d.head : d.dmg;
        if (d.id === 'g9') dmg *= 1 - clamp((endDist - 12) / 40, 0, 0.5);
        const r = this.registerHit(eh.enemy, eh.part, dmg, pt, eh.part === 'head', false);
        if (r) anyHit = true;
      } else if (endDist < d.range) {
        this.fx.burst(origin.clone().addScaledVector(dir, endDist), 0xcfc6b0, 3, 2, 0.8, 0.3);
      }
      if (i < 3) this.fx.tracer(muzzle, origin.clone().addScaledVector(dir, Math.min(endDist, 120)));
    }
    const rec = d.recoil[this.shotIdx % d.recoil.length]; this.shotIdx++;
    const muzRec = MUZZLE_RECOIL[this.attach.muzzle];
    let ry = rec[0] * muzRec, rp = rec[1] * muzRec;
    if (this.ads > 0.5) { ry *= 0.85; rp *= 0.85; }
    const turn = this._yawRateDeg || 0;
    if (turn > 35) ry *= 1 - 0.75 * clamp((turn - 35) / 45, 0, 1); // 后坐力平滑
    this.pendYaw -= ry * D2R; this.pendPitch += rp * D2R;
    this.gun.fire();
    sfx.shoot(d.kind);
    const heavy = d.kind === 'shotgun' ? 1 : d.kind === 'pistol' ? 0.75 : d.kind === 'smg' ? 0.3 : 0.45;
    pad.rumble(heavy, d.kind === 'smg' ? 0.5 : 0.3, d.kind === 'shotgun' ? 160 : 70);
    if (this.ev.onShoot) this.ev.onShoot(d);
    if (anyHit) this.stats.hits++;
    if (this.ammo[this.weapon] <= 0) this.startReload();
  }

  registerHit(e, part, dmg, point, head, isMelee) {
    if (e.firstMag === undefined) e.firstMag = this.magId; else if (e.firstMag !== this.magId) e.multi = true;
    const res = this.enemies.damage(e, part, dmg);
    if (!res) return null;
    this.stats.damage += res.dealt;
    if (head) this.stats.heads++;
    sfx.hit(head);
    if (res.shieldBroken) { sfx.shieldBreak(); pad.rumble(1, 0.8, 140); this.fx.burst(point, 0xffffff, 14, 5, 1.4, 0.7); this.fx.burst(point, 0x9fd0ff, 10, 4, 1.2, 0.7); }
    else this.fx.burst(point, head ? 0xffe14a : 0xffffff, 4, 3, 0.8, 0.3);
    if (res.killed) {
      this.stats.kills++;
      const now = performance.now() / 1000;
      this.streak = (now - this.lastKillT < 4.5) ? this.streak + 1 : 1;
      this.lastKillT = now;
      sfx.kill(this.streak);
      pad.rumble(0.75, 0.75, 140);
      if (e.armor >= 3 && !e.multi && !isMelee) this.stats.oneClips++;
    }
    if (this.ev.onHit) this.ev.onHit({ enemy: e, dealt: res.dealt, head, broke: res.shieldBroken, killed: res.killed, point, armor: e.armor, isMelee, streak: this.streak, pose: e.pose });
    return res;
  }
}
