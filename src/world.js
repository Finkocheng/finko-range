// 阳光峡谷靶场：场景、碰撞、斜坡、跳板、翻牌靶
import * as THREE from 'three';

function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  t.anisotropy = 4;
  return t;
}

function concrete(ctx, w, h, base, noise) {
  ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 3500; i++) {
    const a = Math.random() * noise / 255;
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(95,86,74,${a})` : `rgba(240,232,218,${a})`;
    ctx.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }
  ctx.strokeStyle = 'rgba(60,52,44,0.28)'; ctx.lineWidth = 3; ctx.strokeRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(60,52,44,0.10)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();
}

function labelSprite(text) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128;
  const x = c.getContext('2d');
  x.fillStyle = '#F55B00'; x.font = 'bold 84px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(text, 128, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createWorld(scene) {
  const W = { boxes: [], ramps: [], pads: [], flips: [], pickups: [], lootVisible: false, startSignVisible: false, campaignArena: false, activeBounds: null, bounds: { minX: -44, maxX: 44, minZ: -104, maxZ: 26 } };

  // 天空
  scene.background = new THREE.Color(0xbfdcf0);
  scene.fog = new THREE.Fog(0xcfe3f0, 90, 240);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 24, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {},
    vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader: 'varying vec3 vP; void main(){ float h = clamp(normalize(vP).y*1.4+0.1,0.0,1.0); vec3 top=vec3(0.25,0.52,0.86); vec3 hor=vec3(0.98,0.86,0.70); gl_FragColor=vec4(mix(hor,top,pow(h,0.6)),1.0);}',
  }));
  scene.add(sky); W.sky = sky;

  scene.add(new THREE.HemisphereLight(0xcfe6ff, 0xb59a7a, 1.05));
  const sun = new THREE.DirectionalLight(0xfff0d0, 2.2); sun.position.set(-40, 60, 30); scene.add(sun);

  // 地面
  const gTex = canvasTex(512, 512, (c, w, h) => concrete(c, w, h, '#b9b2a6', 70), [34, 34]);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ map: gTex, roughness: 0.95, metalness: 0 }));
  ground.rotation.x = -Math.PI / 2; scene.add(ground);

  // 距离标线
  const lineMat = new THREE.MeshBasicMaterial({ color: 0xF55B00 });
  [15, 30, 50, 75].forEach(d => {
    const l = new THREE.Mesh(new THREE.PlaneGeometry(80, 0.25), lineMat);
    l.rotation.x = -Math.PI / 2; l.position.set(0, 0.02, -d); scene.add(l);
    const s = new THREE.Mesh(new THREE.PlaneGeometry(5, 2.5), new THREE.MeshBasicMaterial({ map: labelSprite(d + 'm'), transparent: true }));
    s.rotation.x = -Math.PI / 2; s.position.set(-4, 0.03, -d + 1.6); scene.add(s);
  });
  const lane = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 110), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 }));
  lane.rotation.x = -Math.PI / 2; lane.position.set(0, 0.02, -50); scene.add(lane);

  // 掩体箱
  const crateTex = canvasTex(256, 256, (c, w, h) => {
    concrete(c, w, h, '#e8e6e1', 40);
    c.fillStyle = '#F55B00'; c.fillRect(0, h * 0.42, w, h * 0.16);
    c.strokeStyle = '#555'; c.lineWidth = 6; c.strokeRect(3, 3, w - 6, h - 6);
  });
  const darkTex = canvasTex(256, 256, (c, w, h) => { concrete(c, w, h, '#4a4f57', 50); c.strokeStyle = '#2c3036'; c.lineWidth = 8; c.strokeRect(4, 4, w - 8, h - 8); });
  const crateMat = new THREE.MeshStandardMaterial({ map: crateTex, roughness: 0.8 });
  const darkMat = new THREE.MeshStandardMaterial({ map: darkTex, roughness: 0.7, metalness: 0.2 });

  function addBox(cx, cz, w, d, h, mat, y0 = 0) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(cx, y0 + h / 2, cz); scene.add(m);
    W.boxes.push({ minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2, minY: y0, maxY: y0 + h, mesh: m });
    return m;
  }
  addBox(10, -13, 3, 1.6, 1.4, crateMat);
  addBox(-11, -13, 2, 2, 1.2, crateMat);
  addBox(-11, -13, 2, 2, 1.2, crateMat, 1.2);
  addBox(15, -26, 4, 1.4, 2.4, darkMat);
  addBox(-14, -34, 1.6, 6, 2.2, darkMat);
  addBox(3, -44, 5, 1.6, 1.6, crateMat);
  addBox(-24, -52, 3, 3, 1.4, crateMat);
  addBox(24, -58, 6, 1.6, 2.8, darkMat);
  addBox(8, -66, 2.4, 2.4, 1.4, crateMat);
  addBox(-4, -78, 8, 1.4, 1.8, darkMat);

  // 高台 + 滑铲斜坡（放在 baseBoxCount 之前，避免切换对枪布局时丢失高台碰撞盒）
  const platTex = canvasTex(256, 256, (c, w, h) => concrete(c, w, h, '#8c929a', 40), null);
  addBox(-22, -2, 12, 16, 3.2, new THREE.MeshStandardMaterial({ map: platTex, roughness: 0.85 }));
  // 栏杆（装饰，无碰撞）
  const rail = new THREE.Mesh(new THREE.BoxGeometry(12, 0.08, 0.08), new THREE.MeshStandardMaterial({ color: 0xF55B00 }));
  rail.position.set(-22, 4.2, -9.9); scene.add(rail);
  // 斜坡：沿 z 从 6（高 3.2）降到 22（高 0）
  const ramp = { minX: -28, maxX: -16, z0: 6, z1: 22, h0: 3.2, h1: 0 };
  W.ramps.push(ramp);
  const rl = Math.hypot(ramp.z1 - ramp.z0, ramp.h0 - ramp.h1);
  const rm = new THREE.Mesh(new THREE.BoxGeometry(12, 0.3, rl), new THREE.MeshStandardMaterial({ map: platTex, roughness: 0.85 }));
  rm.position.set(-22, (ramp.h0 + ramp.h1) / 2 - 0.15, (ramp.z0 + ramp.z1) / 2);
  rm.rotation.x = Math.atan2(ramp.h0 - ramp.h1, ramp.z1 - ramp.z0);
  scene.add(rm);
  const rampStripe = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.02, rl), new THREE.MeshBasicMaterial({ color: 0xF55B00 }));
  rampStripe.position.copy(rm.position); rampStripe.position.y += 0.17; rampStripe.rotation.copy(rm.rotation); scene.add(rampStripe);

  const baseBoxCount = W.boxes.length;
  // 对枪训练专用多掩体群（17 座，默认隐藏）
  const duelSpecs = [
    // 玩家前线掩体（半高矮墙蹲下挡弹，左右高柱可闪身对枪）
    [-3.8, -5.5, 3.2, 1.1, 1.22, crateMat], [3.8, -5.5, 3.2, 1.1, 1.22, crateMat],
    [-9.5, -8.5, 2.2, 2.0, 2.4, darkMat], [9.5, -8.5, 2.2, 2.0, 2.4, darkMat],
    // 中场拉扯掩体
    [0, -16.5, 3.6, 1.3, 1.25, crateMat], [2.6, -16.5, 1.8, 1.8, 2.3, darkMat],
    [-15.5, -19.5, 3.4, 1.4, 2.2, darkMat], [15.5, -19.5, 3.4, 1.4, 2.2, darkMat],
    [-5.5, -24.8, 3.6, 1.3, 1.3, crateMat], [5.5, -24.8, 3.6, 1.3, 1.3, crateMat],
    // 敌方掩体阵（对枪奶娃探头位）
    [-9.5, -20.5, 2.8, 1.4, 2.1, darkMat], [9.5, -21.5, 2.8, 1.4, 2.1, darkMat],
    [0, -29.0, 3.8, 1.4, 2.2, darkMat], [-19.2, -33.0, 3.2, 1.4, 2.2, darkMat],
    [16.0, -33.0, 3.2, 1.4, 2.2, darkMat],
    [-8.5, -38.0, 3.6, 1.4, 2.2, darkMat], [8.5, -38.0, 3.6, 1.4, 2.2, darkMat],
  ];
  const duelBoxes = duelSpecs.map(([cx, cz, w, d, h, mt]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mt);
    m.position.set(cx, h / 2, cz); m.visible = false; scene.add(m);
    return { minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2, minY: 0, maxY: h, mesh: m };
  });
  // 闯关模式第 2 关起精选战术掩体索引（不挡出生与中轴跑动）
  const stageCoverIndices = new Set([0, 1, 4, 6, 7, 10, 11, 12]);
  W.setDuelLayout = (on) => {
    W.boxes.length = baseBoxCount;
    for (const b of duelBoxes) {
      b.mesh.visible = !!on;
      if (on) W.boxes.push(b);
    }
  };
  W.setStageCovers = (on) => {
    W.boxes.length = baseBoxCount;
    duelBoxes.forEach((b, i) => {
      const show = !!on && stageCoverIndices.has(i);
      b.mesh.visible = show;
      if (show) W.boxes.push(b);
    });
  };

  // —— 地面枪械配件展台与「射击开始闯关」靶牌（位于出生点前方 -Z） ——
  const TIER_HEX = [0x94a3b8, 0xe2e8f0, 0x3b82f6, 0xa855f7, 0xf59e0b];
  const TIER_CSS = ['#94a3b8', '#f1f5f9', '#3b82f6', '#a855f7', '#f59e0b'];
  function signTex(title, sub, accentHex) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 192;
    const g = c.getContext('2d');
    g.fillStyle = '#181c22'; g.fillRect(0, 0, 512, 192);
    g.fillStyle = accentHex; g.fillRect(0, 0, 512, 22); g.fillRect(0, 170, 512, 22);
    g.fillStyle = '#ffffff'; g.font = 'bold 54px "Microsoft YaHei", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(title, 256, 80);
    g.fillStyle = '#ffd27a'; g.font = 'bold 28px "Microsoft YaHei", sans-serif';
    g.fillText(sub, 256, 136);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  function miniLabelTex(text, col) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 72;
    const g = c.getContext('2d');
    g.fillStyle = 'rgba(20, 24, 30, 0.88)'; g.fillRect(8, 8, 240, 56);
    g.fillStyle = col; g.fillRect(8, 8, 10, 56);
    g.fillStyle = '#ffffff'; g.font = 'bold 30px "Microsoft YaHei", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, 134, 36);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  const lootGroup = new THREE.Group();
  lootGroup.visible = false;
  scene.add(lootGroup);
  function addLootDesk(cx, cz, title) {
    const legMat = new THREE.MeshStandardMaterial({ color: 0x3b4048, metalness: 0.4, roughness: 0.6 });
    const topMat = new THREE.MeshStandardMaterial({ color: 0xedeae2, roughness: 0.75 });
    const top = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.12, 2.0), topMat);
    top.position.set(cx, 0.78, cz); lootGroup.add(top);
    const edge = new THREE.Mesh(new THREE.BoxGeometry(4.44, 0.05, 2.04), new THREE.MeshBasicMaterial({ color: 0xF55B00 }));
    edge.position.set(cx, 0.75, cz); lootGroup.add(edge);
    for (const sx of [-1.85, 1.85]) for (const sz of [-0.75, 0.75]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.74, 0.14), legMat);
      leg.position.set(cx + sx, 0.37, cz + sz); lootGroup.add(leg);
    }
    const board = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.65), new THREE.MeshBasicMaterial({ map: miniLabelTex(title, '#F55B00'), transparent: true, side: THREE.DoubleSide }));
    board.position.set(cx, 1.72, cz); lootGroup.add(board);
  }
  addLootDesk(-5.2, -6.0, '弹匣 & 枪口配件台');
  addLootDesk(5.2, -6.0, '枪托 & 瞄具配件台');

  function addPickup(x, y, z, opts) {
    const colHex = TIER_HEX[opts.tier] || 0xf59e0b;
    const colCss = TIER_CSS[opts.tier] || '#f59e0b';
    const root = new THREE.Group();
    root.position.set(x, y, z);
    const padRing = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.03, 8, 22), new THREE.MeshBasicMaterial({ color: colHex }));
    padRing.rotation.x = Math.PI / 2; root.add(padRing);
    const item = new THREE.Group();
    item.position.y = 0.24;
    const iMat = new THREE.MeshStandardMaterial({ color: colHex, emissive: colHex, emissiveIntensity: 0.45, metalness: 0.35, roughness: 0.35 });
    let geo;
    if (opts.kind === 'mag') geo = new THREE.BoxGeometry(0.16, 0.26, 0.12);
    else if (opts.kind === 'muzzle') geo = new THREE.CylinderGeometry(0.08, 0.09, 0.28, 12);
    else if (opts.kind === 'stock') geo = new THREE.BoxGeometry(0.28, 0.14, 0.12);
    else if (opts.kind === 'scope') geo = new THREE.CylinderGeometry(0.09, 0.09, 0.24, 14);
    else geo = new THREE.BoxGeometry(0.38, 0.24, 0.28);
    const mesh = new THREE.Mesh(geo, iMat);
    if (opts.kind === 'muzzle' || opts.kind === 'scope') mesh.rotation.z = Math.PI / 2;
    item.add(mesh);
    root.add(item);
    const lbl = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.24), new THREE.MeshBasicMaterial({ map: miniLabelTex(opts.short, colCss), transparent: true, side: THREE.DoubleSide }));
    lbl.position.set(0, 0.56, 0); root.add(lbl);
    lootGroup.add(root);
    W.pickups.push({ ...opts, x, y: y + 0.24, z, r: 0.44, root, item, lbl });
  }

  // 左桌（-5.2, -6.0）：上排扩容弹匣，下排枪口稳定器
  for (let t = 1; t <= 4; t++) {
    const px = -5.2 + (t - 2.5) * 1.02;
    const tn = ['', '白', '蓝', '紫', '金'][t];
    addPickup(px, 0.85, -6.45, { kind: 'mag', tier: t, label: `${tn}·扩容弹匣`, short: `${tn}弹匣` });
    addPickup(px, 0.85, -5.55, { kind: 'muzzle', tier: t, label: `${tn}·枪口稳定器`, short: `${tn}枪口` });
  }
  // 右桌（+5.2, -6.0）：上排战术枪托，下排 4 种瞄具
  const scopeDefs = [
    { scopeIdx: 0, tier: 1, label: '1x 红点镜', short: '1x红点' },
    { scopeIdx: 1, tier: 2, label: '2x 战术镜', short: '2x战术' },
    { scopeIdx: 2, tier: 3, label: '3x 中距镜', short: '3x中距' },
    { scopeIdx: 3, tier: 4, label: '1x 热感红框镜', short: '1x热感' },
  ];
  for (let t = 1; t <= 4; t++) {
    const px = 5.2 + (t - 2.5) * 1.02;
    const tn = ['', '白', '蓝', '紫', '金'][t];
    addPickup(px, 0.85, -6.45, { kind: 'stock', tier: t, label: `${tn}·战术枪托`, short: `${tn}枪托` });
    const sc = scopeDefs[t - 1];
    addPickup(px, 0.85, -5.55, { kind: 'scope', tier: sc.tier, scopeIdx: sc.scopeIdx, label: sc.label, short: sc.short });
  }
  // 快捷金箱：一键全金满配
  const cratePedestal = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.55, 0.9), new THREE.MeshStandardMaterial({ color: 0x2b3038, roughness: 0.7 }));
  cratePedestal.position.set(-2.4, 0.275, -4.4); lootGroup.add(cratePedestal);
  addPickup(-2.4, 0.56, -4.4, { kind: 'fullGold', tier: 4, label: '全套金色满配', short: '一键金配' });

  W.setLootTables = (on) => {
    W.lootVisible = !!on;
    lootGroup.visible = !!on;
  };

  // 正前方「射击此牌 · 开始闯关」机关靶牌
  const signRoot = new THREE.Group();
  signRoot.position.set(0, 0, -7.2);
  signRoot.visible = false;
  scene.add(signRoot);
  for (const sx of [-1.25, 1.25]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.15, 0.14), darkMat);
    leg.position.set(sx, 0.575, 0); signRoot.add(leg);
  }
  const signPivot = new THREE.Group();
  signPivot.position.set(0, 1.15, 0);
  signRoot.add(signPivot);
  const signBoard = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.25, 0.12), new THREE.MeshStandardMaterial({
    map: signTex('射击此牌 · 开始闯关', '可先到两侧挑配件 / 快捷箱取满配', '#F55B00'),
    roughness: 0.45,
  }));
  signBoard.position.set(0, 0.62, 0);
  signPivot.add(signBoard);
  const signState = { hit: false, anim: 0, x: 0, y: 1.77, z: -7.2, halfW: 1.65, halfH: 0.68 };
  W.setStartSign = (on) => {
    W.startSignVisible = !!on;
    signRoot.visible = !!on;
    signState.hit = false;
    signState.anim = 0;
    signPivot.rotation.x = 0;
  };
  W.rayStartSign = (o, d, max) => {
    if (!W.startSignVisible || signState.hit) return null;
    if (Math.abs(d.z) < 1e-5) return null;
    const t = (signState.z - o.z) / d.z;
    if (t <= 0 || t > max) return null;
    const hx = o.x + d.x * t, hy = o.y + d.y * t;
    if (Math.abs(hx - signState.x) <= signState.halfW && Math.abs(hy - signState.y) <= signState.halfH) {
      return { dist: t, point: new THREE.Vector3(hx, hy, signState.z) };
    }
    return null;
  };
  W.triggerStartSign = () => { signState.hit = true; };

  W.rayPickups = (o, d, max) => {
    if (!W.lootVisible) return null;
    let best = null;
    for (const p of W.pickups) {
      const ox = o.x - p.x, oy = o.y - p.y, oz = o.z - p.z;
      const b = ox * d.x + oy * d.y + oz * d.z;
      const cc = ox * ox + oy * oy + oz * oz - p.r * p.r;
      const disc = b * b - cc;
      if (disc < 0) continue;
      const t = -b - Math.sqrt(disc);
      if (t > 0 && t < max && (!best || t < best.dist)) best = { pickup: p, dist: t };
    }
    return best;
  };
  W.findNearPickup = (pos, fwd) => {
    if (!W.lootVisible) return null;
    let best = null, bestScore = 0.72;
    for (const p of W.pickups) {
      const dx = p.x - pos.x, dy = p.y - pos.y, dz = p.z - pos.z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist > 3.2 || dist < 0.2) continue;
      const dot = (dx * fwd.x + dy * fwd.y + dz * fwd.z) / dist;
      if (dot > bestScore) { bestScore = dot; best = p; }
    }
    return best;
  };

  // 动力跳板（360° 全向弹射）
  function addPad(x, z, up, boost) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.5, 0.18, 24), new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.9 }));
    m.position.set(x, 0.09, z); scene.add(m);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.065, 8, 28), new THREE.MeshBasicMaterial({ color: 0xff8a3d }));
    ring.rotation.x = Math.PI / 2; ring.position.set(x, 0.22, z); scene.add(ring);
    const cross1 = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.02, 0.18), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    cross1.position.set(x, 0.19, z); scene.add(cross1);
    const cross2 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 1.4), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    cross2.position.set(x, 0.19, z); scene.add(cross2);
    W.pads.push({ x, z, r: 1.4, up, boost, ring, cd: 0 });
  }
  addPad(12, -4, 14.2, 13.5);
  addPad(-8, -22, 13.5, 14.5);

  // 翻牌靶（远处）
  [[-12, -70], [-4, -72], [4, -72], [12, -70], [-20, -62], [20, -62]].forEach(([x, z], i) => {
    const pivot = new THREE.Group(); pivot.position.set(x, 0, z); scene.add(pivot);
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.0, 0.14), darkMat); post.position.y = 0.5; pivot.add(post);
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.06, 20), new THREE.MeshStandardMaterial({ color: 0xF55B00, metalness: 0.5, roughness: 0.4 }));
    plate.rotation.x = Math.PI / 2; plate.position.set(0, 1.5, 0); pivot.add(plate);
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.07, 16), new THREE.MeshStandardMaterial({ color: 0xffffff }));
    inner.rotation.x = Math.PI / 2; inner.position.set(0, 1.5, 0); pivot.add(inner);
    W.flips.push({ pivot, plate, x, y: 1.5, z, r: 0.55, state: 0, target: 0, t: 0 });
  });

  // 峡谷岩壁 + 远景山脊
  // 混凝土矮围墙 + 警示带 + 立柱
  const wallMat = new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, (c, w, h) => { concrete(c, w, h, '#cfc8bb', 45); c.fillStyle = '#F55B00'; c.fillRect(0, h * 0.78, w, h * 0.1); c.fillStyle = '#fff'; for (let i = 0; i < 8; i++) c.fillRect(i * 32 + 8, h * 0.78, 14, h * 0.1); }, [14, 1]), roughness: 0.9 });
  const postMat = new THREE.MeshStandardMaterial({ color: 0x4a4f57, metalness: 0.5, roughness: 0.5 });
  function lowWall(x, z, w, d) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 3.5, d), wallMat); m.position.set(x, 1.75, z); scene.add(m);
    const n = Math.floor(Math.max(w, d) / 12);
    for (let i = 0; i <= n; i++) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.6, 4.6, 0.6), postMat);
      if (w > d) p.position.set(x - w / 2 + (w / n) * i, 2.3, z); else p.position.set(x, 2.3, z - d / 2 + (d / n) * i);
      scene.add(p);
    }
  }
  lowWall(-46, -40, 1.4, 150); lowWall(46, -40, 1.4, 150); lowWall(0, -108, 94, 1.4); lowWall(0, 30, 94, 1.4);
  // 龙门钢架（装饰，不挡射击）
  [-30, -62].forEach((gz, gi) => {
    for (const sx of [-1, 1]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.7, 9, 0.7), postMat); l.position.set(sx * 40, 4.5, gz); scene.add(l); }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(81, 0.9, 0.9), postMat); beam.position.set(0, 9, gz); scene.add(beam);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(10, 2.6), new THREE.MeshBasicMaterial({ map: labelSprite(gi === 0 ? '30m' : '62m'), transparent: true, side: THREE.DoubleSide }));
    sign.position.set(0, 7.6, gz + 0.5); scene.add(sign);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(81, 0.25, 0.95), new THREE.MeshBasicMaterial({ color: 0xF55B00 })); strip.position.set(0, 8.5, gz); scene.add(strip);
  });
  // 峡谷台地（层叠砂岩）
  const rockCols = [0xc88a5a, 0xb57446, 0xd8a476];
  function mesa(x, z, w, d, h, ci) {
    for (let k = 0; k < 3; k++) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w - k * 9, h / 3, d - k * 7), new THREE.MeshStandardMaterial({ color: rockCols[(ci + k) % 3], roughness: 1, flatShading: true }));
      m.position.set(x, (h / 3) * (k + 0.5) - 0.5, z); scene.add(m);
    }
  }
  for (let i = 0; i < 7; i++) { mesa(-66 - (i % 2) * 6, 20 - i * 24, 30, 30, 30 + (i % 3) * 8, i); mesa(66 + (i % 2) * 6, 20 - i * 24, 30, 30, 30 + ((i + 1) % 3) * 8, i + 1); }
  mesa(-20, -130, 50, 26, 34, 0); mesa(28, -134, 56, 26, 42, 2); mesa(0, 48, 60, 20, 20, 1);
  const ridgeMat = new THREE.MeshBasicMaterial({ color: 0x9fb0c4, fog: true });
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2, r = 280 + Math.random() * 30;
    const h = 40 + Math.random() * 70;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(40 + Math.random() * 30, h, 5), ridgeMat);
    cone.position.set(Math.cos(a) * r, h / 2 - 2, Math.sin(a) * r); scene.add(cone);
  }

  // —— 查询 ——
  W.rampHeight = (x, z) => {
    for (const r of W.ramps) {
      if (x >= r.minX && x <= r.maxX && z >= r.z0 && z <= r.z1) {
        const t = (z - r.z0) / (r.z1 - r.z0);
        return r.h0 + (r.h1 - r.h0) * t;
      }
    }
    return -1;
  };
  /** 地面高度：只考虑脚下 stepUp 以内的表面 */
  W.groundAt = (x, z, feetY, radius = 0.35) => {
    let h = 0;
    for (const b of W.boxes) {
      if (x > b.minX - radius * 0.6 && x < b.maxX + radius * 0.6 && z > b.minZ - radius * 0.6 && z < b.maxZ + radius * 0.6 && b.maxY <= feetY + 0.45) h = Math.max(h, b.maxY);
    }
    const rh = W.rampHeight(x, z);
    if (rh > h && rh <= feetY + 0.6) h = rh;
    return h;
  };
  // 闯关模式专属交战区激光边界（x: ±21, z: -48..+6，含高台禁区挡板）
  const arenaGroup = new THREE.Group();
  arenaGroup.visible = false;
  scene.add(arenaGroup);
  const laserMat = new THREE.MeshBasicMaterial({ color: 0xff4500, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false });
  const laserLineMat = new THREE.MeshBasicMaterial({ color: 0xff6b1a });
  function addLaserWall(x1, z1, x2, z2, h = 2.0) {
    const len = Math.hypot(x2 - x1, z2 - z1), cx = (x1 + x2) / 2, cz = (z1 + z2) / 2;
    const rotY = -Math.atan2(z2 - z1, x2 - x1);
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(len, h), laserMat);
    panel.position.set(cx, h / 2, cz); panel.rotation.y = rotY; arenaGroup.add(panel);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(len, 0.06, 0.06), laserLineMat);
    strip.position.set(cx, 0.05, cz); strip.rotation.y = rotY;
    arenaGroup.add(strip);
    const topStrip = strip.clone(); topStrip.position.y = h; arenaGroup.add(topStrip);
  }
  // 交战区围栏（绕过左侧高台禁区 x < -15.2, z > -10.8）
  addLaserWall(-21, -48, 21, -48);
  addLaserWall(21, -48, 21, 6);
  addLaserWall(21, 6, -15.2, 6);
  addLaserWall(-15.2, 6, -15.2, -10.8, 3.6);
  addLaserWall(-15.2, -10.8, -21, -10.8, 3.6);
  addLaserWall(-21, -10.8, -21, -48);
  W.setCampaignArena = (on) => {
    W.campaignArena = !!on;
    W.activeBounds = on ? { minX: -21, maxX: 21, minZ: -48, maxZ: 6 } : null;
    arenaGroup.visible = !!on;
  };

  /** 水平碰撞，原地修正 pos(Vector3)，返回是否发生碰撞 */
  W.collide = (pos, radius, height) => {
    let hit = false;
    for (const b of W.boxes) {
      if (pos.y >= b.maxY - 0.4 || pos.y + height <= b.minY) continue;
      const cx = Math.max(b.minX, Math.min(pos.x, b.maxX));
      const cz = Math.max(b.minZ, Math.min(pos.z, b.maxZ));
      const dx = pos.x - cx, dz = pos.z - cz;
      const d2 = dx * dx + dz * dz;
      if (d2 < radius * radius) {
        hit = true;
        if (d2 > 1e-6) { const d = Math.sqrt(d2); pos.x = cx + (dx / d) * radius; pos.z = cz + (dz / d) * radius; }
        else { // 在盒内：沿最短轴推出
          const l = pos.x - b.minX, r = b.maxX - pos.x, f = pos.z - b.minZ, k = b.maxZ - pos.z;
          const m = Math.min(l, r, f, k);
          if (m === l) pos.x = b.minX - radius; else if (m === r) pos.x = b.maxX + radius; else if (m === f) pos.z = b.minZ - radius; else pos.z = b.maxZ + radius;
        }
      }
    }
    if (W.campaignArena) {
      const hx = -15.2 + radius, hz = -10.8 - radius;
      if (pos.x < hx && pos.z > hz) {
        hit = true;
        if ((hx - pos.x) <= (pos.z - hz)) pos.x = hx;
        else pos.z = hz;
      }
    }
    const B = W.activeBounds || W.bounds;
    if (pos.x < B.minX + radius) { pos.x = B.minX + radius; hit = true; }
    else if (pos.x > B.maxX - radius) { pos.x = B.maxX - radius; hit = true; }
    if (pos.z < B.minZ + radius) { pos.z = B.minZ + radius; hit = true; }
    else if (pos.z > B.maxZ - radius) { pos.z = B.maxZ - radius; hit = true; }
    return hit;
  };
  /** 射线：返回到最近世界几何的距离（盒子 + 地面 + 斜坡近似），未命中返回 max */
  W.raycast = (o, d, max) => {
    let best = max;
    if (d.y < -1e-5) { const t = -o.y / d.y; if (t > 0 && t < best) best = t; }
    for (const b of W.boxes) {
      let tmin = 0, tmax = best, ok = true;
      for (const ax of ['X', 'Y', 'Z']) {
        const lo = b['min' + ax], hi = b['max' + ax], oo = o[ax.toLowerCase()], dd = d[ax.toLowerCase()];
        if (Math.abs(dd) < 1e-8) { if (oo < lo || oo > hi) { ok = false; break; } }
        else {
          let t1 = (lo - oo) / dd, t2 = (hi - oo) / dd; if (t1 > t2) { const s = t1; t1 = t2; t2 = s; }
          tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
          if (tmin > tmax) { ok = false; break; }
        }
      }
      if (ok && tmin < best && tmin > 0) best = tmin;
    }
    // 斜坡：按步进采样
    for (const r of W.ramps) {
      for (let t = 0.5; t < Math.min(best, 80); t += 0.5) {
        const px = o.x + d.x * t, py = o.y + d.y * t, pz = o.z + d.z * t;
        const h = W.rampHeight(px, pz);
        if (h >= 0 && py <= h) { best = Math.min(best, t); break; }
      }
    }
    return best;
  };
  /** 翻牌靶射线检测：返回 {flip,dist} */
  W.rayFlips = (o, d, max) => {
    let res = null;
    for (const f of W.flips) {
      if (f.target === 1) continue;
      const cx = f.x - o.x, cy = f.y - o.y, cz = f.z - o.z;
      const t = cx * d.x + cy * d.y + cz * d.z;
      if (t < 0 || t > max) continue;
      const px = o.x + d.x * t - f.x, py = o.y + d.y * t - f.y, pz = o.z + d.z * t - f.z;
      if (px * px + py * py + pz * pz < f.r * f.r && (!res || t < res.dist)) res = { flip: f, dist: t };
    }
    return res;
  };
  W.update = (dt, time) => {
    for (const f of W.flips) {
      if (f.target === 1) { f.t += dt; if (f.t > 3) { f.target = 0; f.t = 0; } }
      f.state += (f.target - f.state) * Math.min(1, dt * 12);
      f.pivot.rotation.x = -f.state * Math.PI / 2 * 0.98;
    }
    for (const p of W.pads) { p.ring.scale.setScalar(1 + Math.sin(time * 4) * 0.06); p.cd = Math.max(0, p.cd - dt); }
    if (W.lootVisible) {
      for (let i = 0; i < W.pickups.length; i++) {
        const pk = W.pickups[i];
        pk.item.rotation.y = time * 1.6 + i * 0.4;
        pk.item.position.y = 0.24 + Math.sin(time * 3.0 + i) * 0.035;
      }
    }
    if (W.startSignVisible && signState.hit && signState.anim < 1) {
      signState.anim = Math.min(1, signState.anim + dt * 6);
      signPivot.rotation.x = -signState.anim * Math.PI / 2;
    }
  };
  W.spawn = { x: 0, z: 0, yaw: 0 };
  return W;
}

