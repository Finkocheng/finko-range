// XInput 输入引擎：径向死区、柔性外圈过渡、5 大标准响应曲线 + ALC 连续曲线、动态快扣、双马达优先级震动
import { settings, getAimProfile } from './settings.js';

export const BTN = { A: 0, B: 1, X: 2, Y: 3, LB: 4, RB: 5, LT: 6, RT: 7, BACK: 8, START: 9, L3: 10, R3: 11, UP: 12, DOWN: 13, LEFT: 14, RIGHT: 15 };

/** 缩放径向死区：返回 [x, y, normMag, atOuter, outerFactor]，无十字轴锁死，外圈带 6% 柔性过渡带 */
export function radialDeadzone(x, y, dz, outer = 0.98) {
  const mag = Math.hypot(x, y);
  if (mag <= dz) return [0, 0, 0, false, 0];
  const span = Math.max(0.05, outer - dz);
  const n = Math.min(1, (mag - dz) / span);
  const softStart = Math.max(dz + 0.05, outer - 0.06);
  const outerFactor = mag <= softStart ? 0 : Math.min(1, (mag - softStart) / Math.max(0.01, outer - softStart));
  const atOuter = outerFactor > 0.02;
  return [(x / mag) * n, (y / mag) * n, n, atOuter, outerFactor];
}

/** 响应曲线：输入 0..1 的模长，支持标准 5 曲线与 ALC 0..30 连续曲线 */
export function applyCurve(n, curveType, alcCurve = null) {
  if (n <= 0) return 0;
  if (alcCurve !== null && alcCurve !== undefined) {
    if (alcCurve <= 0) return n;
    const exp = 1 + (alcCurve / 10) * 1.15;
    return Math.pow(n, exp);
  }
  if (curveType === 'linear') return n;
  if (curveType === 'steady') return Math.pow(n, 2.65);
  if (curveType === 'fine') return 0.65 * Math.pow(n, 2.35) + 0.35 * Math.pow(n, 1.45);
  if (curveType === 'highVel') return Math.min(1, Math.pow(n, 1.15) * (1 + 0.06 * Math.max(0, (n - 0.85) / 0.15)));
  // classic：经典指数响应
  return Math.pow(n, 2.05);
}

class PadInput {
  constructor() {
    this.connected = false;
    this.id = '';
    this.index = -1;
    this.standard = false;
    this.lx = 0; this.ly = 0; this.rx = 0; this.ry = 0; // 已过死区
    this.rawLx = 0; this.rawLy = 0; this.rawRx = 0; this.rawRy = 0;
    this.lmag = 0; this.rmag = 0;
    this.rAtOuter = false;
    this.rOuterFactor = 0;
    this.lt = 0; this.rt = 0;
    this._rtPeak = 0; this._rtValley = 0;
    this._ltPeak = 0; this._ltValley = 0;
    this.down = new Array(17).fill(false);
    this.prev = new Array(17).fill(false);
    this.pressed = new Array(17).fill(false);
    this.released = new Array(17).fill(false);
    this.lastActive = 0;
    this.anyPressed = false;
    this.rumbleUntil = 0;
    this.rumblePriority = 0;
    this._gp = null;
    this.fake = null; // 测试注入
  }

  _pick() {
    if (this.fake) return this.fake;
    const list = (navigator.getGamepads && navigator.getGamepads()) || [];
    let best = null, bestScore = -1;
    for (const gp of list) {
      if (!gp || !gp.connected) continue;
      let score = gp.mapping === 'standard' ? 1000 : 0;
      if (gp.index === this.index) score += 500;
      score += gp.timestamp ? gp.timestamp % 100 / 1000 : 0;
      const act = gp.buttons.some(b => b.pressed) || gp.axes.some(a => Math.abs(a) > 0.3);
      if (act) score += 2000;
      if (score > bestScore) { bestScore = score; best = gp; }
    }
    return best;
  }

  /** 动态快扣（Hair Trigger）：半自动快点不吞枪，同时保留防抖滞回 */
  _hairTrigger(val, wasDown, peakKey, valleyKey) {
    if (wasDown) {
      if (val > this[peakKey]) this[peakKey] = val;
      const released = val < 0.07 || (this[peakKey] - val > 0.14 && val < 0.52);
      if (released) {
        this[valleyKey] = val;
        return false;
      }
      return true;
    }
    if (val < this[valleyKey]) this[valleyKey] = val;
    const fired = val > 0.14 || (val > 0.06 && val - this[valleyKey] > 0.09);
    if (fired) {
      this[peakKey] = val;
      return true;
    }
    return false;
  }

  update() {
    const gp = this._pick();
    this.anyPressed = false;
    if (!gp) {
      this.connected = false;
      this.lx = this.ly = this.rx = this.ry = 0; this.lmag = this.rmag = 0;
      this.rAtOuter = false; this.rOuterFactor = 0; this.lt = this.rt = 0;
      this._rtPeak = this._rtValley = this._ltPeak = this._ltValley = 0;
      for (let i = 0; i < 17; i++) { this.prev[i] = this.down[i]; this.down[i] = false; this.pressed[i] = false; this.released[i] = this.prev[i]; }
      return;
    }
    this._gp = gp;
    this.connected = true; this.index = gp.index; this.id = gp.id; this.standard = gp.mapping === 'standard' || !!this.fake;
    const ax = gp.axes;
    this.rawLx = ax[0] || 0; this.rawLy = ax[1] || 0; this.rawRx = ax[2] || 0; this.rawRy = ax[3] || 0;
    const aim = getAimProfile();
    const outer = Math.max(0.5, 1 - (aim.outerThreshold || 0.02));
    let r = radialDeadzone(this.rawLx, this.rawLy, aim.dzMove, 0.98);
    this.lx = r[0]; this.ly = r[1]; this.lmag = r[2];
    r = radialDeadzone(this.rawRx, this.rawRy, aim.dzLook, outer);
    this.rx = r[0]; this.ry = r[1]; this.rmag = r[2]; this.rAtOuter = r[3]; this.rOuterFactor = r[4];
    const b = gp.buttons;
    const val = (i) => (b[i] ? b[i].value : 0);
    this.lt = val(BTN.LT); this.rt = val(BTN.RT);
    for (let i = 0; i < 17; i++) {
      let d = b[i] ? !!b[i].pressed : false;
      if (i === BTN.LT) d = this._hairTrigger(this.lt, this.down[i], '_ltPeak', '_ltValley');
      if (i === BTN.RT) d = this._hairTrigger(this.rt, this.down[i], '_rtPeak', '_rtValley');
      this.prev[i] = this.down[i];
      this.down[i] = d;
      this.pressed[i] = d && !this.prev[i];
      this.released[i] = !d && this.prev[i];
      if (this.pressed[i]) this.anyPressed = true;
    }
    if (this.anyPressed || this.lmag > 0.2 || this.rmag > 0.2) this.lastActive = performance.now();
  }

  /**
   * 双马达优先级震动：
   * strong=低频重马达，weak=高频轻马达（0..1），ms=时长，priority=优先级（1开火 2爆头/重枪 3破甲/受击 4击杀/近战）
   * 高优先级震动在播放期间不会被低优先级普通连射打断，避免高射速糊手。
   */
  rumble(strong, weak, ms = 60, priority = 1) {
    const k = settings.rumble;
    if (k <= 0) return;
    const gp = this._gp;
    const act = gp && gp.vibrationActuator;
    if (!act || !act.playEffect) return;
    const now = performance.now();
    if (now < this.rumbleUntil && priority < this.rumblePriority) return;
    if (now < this.rumbleUntil - 10 && priority === 1 && ms <= 40) return;
    this.rumbleUntil = now + ms;
    this.rumblePriority = priority;
    try {
      const p = act.playEffect('dual-rumble', {
        startDelay: 0,
        duration: ms,
        strongMagnitude: Math.min(1, Math.max(0, strong * k)),
        weakMagnitude: Math.min(1, Math.max(0, weak * k)),
      });
      if (p && p.catch) p.catch(() => {});
    } catch (e) { /* 忽略 */ }
  }
}

export const pad = new PadInput();
