// 写实战术混凝土/钢结构射击训练场：PBR 纹理、实体阴影、复合掩体建模、斜坡、跳板、翻牌靶与闯关禁区
import * as THREE from 'three';

function canvasTex(w, h, draw, repeat, isColor = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (isColor) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  t.anisotropy = 4;
  return t;
}

/** 写实浇筑混凝土纹理（含骨料颗粒、水渍风化、板缝与微裂纹） */
function drawConcrete(ctx, w, h, baseHex, grain = 52, seams = true) {
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, w, h);
  // 大块风化色斑与水渍
  for (let i = 0; i < 42; i++) {
    const x = Math.random() * w, y = Math.random() * h;
    const r = 24 + Math.random() * 88;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    const dark = Math.random() > 0.35;
    g.addColorStop(0, dark ? 'rgba(20,23,28,0.14)' : 'rgba(200,206,214,0.09)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // 细密混凝土骨料噪点
  for (let i = 0; i < 5500; i++) {
    const a = (Math.random() * grain) / 255;
    ctx.fillStyle = Math.random() > 0.48 ? `rgba(18,20,24,${a})` : `rgba(218,222,228,${a * 0.72})`;
    ctx.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2.2, 1 + Math.random() * 2.2);
  }
  // 模板拉杆孔与板缝
  if (seams) {
    ctx.strokeStyle = 'rgba(18,20,24,0.42)'; ctx.lineWidth = 3;
    ctx.strokeRect(1.5, 1.5, w - 3, h - 3);
    ctx.strokeStyle = 'rgba(20,22,26,0.20)'; ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h);
    ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(16,18,22,0.45)';
    for (const px of [w * 0.14, w * 0.36, w * 0.64, w * 0.86]) {
      for (const py of [h * 0.25, h * 0.75]) {
        ctx.beginPath(); ctx.arc(px, py, 3, 0, Math.PI * 2); ctx.fill();
      }
    }
  }
}

/** 写实军用瓦楞防弹钢板纹理 */
function drawCorrugatedSteel(ctx, w, h, baseHex, bumpMode = false) {
  ctx.fillStyle = bumpMode ? '#808080' : baseHex;
  ctx.fillRect(0, 0, w, h);
  const ribs = 12;
  const rw = w / ribs;
  for (let i = 0; i < ribs; i++) {
    const x = i * rw;
    const g = ctx.createLinearGradient(x, 0, x + rw, 0);
    if (bumpMode) {
      g.addColorStop(0.0, '#444444');
      g.addColorStop(0.25, '#dcdcdc');
      g.addColorStop(0.65, '#c4c4c4');
      g.addColorStop(1.0, '#383838');
    } else {
      g.addColorStop(0.0, 'rgba(10,12,15,0.45)');
      g.addColorStop(0.22, 'rgba(255,255,255,0.12)');
      g.addColorStop(0.65, 'rgba(0,0,0,0.04)');
      g.addColorStop(1.0, 'rgba(8,10,12,0.52)');
    }
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, rw, h);
  }
  if (!bumpMode) {
    // 金属漆面磨损与划痕
    for (let i = 0; i < 1200; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(220,226,232,0.05)' : 'rgba(10,12,14,0.09)';
      ctx.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 3, 1 + Math.random() * 2);
    }
    // 顶部和底部铆钉横梁
    ctx.fillStyle = 'rgba(18,21,26,0.68)';
    ctx.fillRect(0, 0, w, h * 0.08);
    ctx.fillRect(0, h * 0.92, w, h * 0.08);
    ctx.fillStyle = 'rgba(180,190,200,0.35)';
    for (let i = 0; i < 10; i++) {
      const rx = (i + 0.5) * (w / 10);
      ctx.beginPath(); ctx.arc(rx, h * 0.04, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(rx, h * 0.96, 2.5, 0, Math.PI * 2); ctx.fill();
    }
  }
}

/** 地面战术距离喷漆标字（做旧工业喷漆，非卡通纯色） */
function labelSprite(text, col = '#d98a2b') {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128;
  const x = c.getContext('2d');
  x.fillStyle = col;
  x.font = '900 76px "Segoe UI", Arial, sans-serif';
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(text, 128, 64);
  // 喷漆做旧磨损
  x.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 320; i++) {
    x.fillStyle = `rgba(0,0,0,${0.12 + Math.random() * 0.28})`;
    x.fillRect(Math.random() * 256, Math.random() * 128, 2 + Math.random() * 6, 1 + Math.random() * 3);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createWorld(scene) {
  const W = { boxes: [], ramps: [], pads: [], flips: [], pickups: [], lootVisible: false, startSignVisible: false, campaignArena: false, activeBounds: null, bounds: { minX: -44, maxX: 44, minZ: -104, maxZ: 26 } };

  // 写实战术阴晴过渡天空与大气雾效（高对比度，突出奶娃与掩体轮廓）
  scene.background = new THREE.Color(0x8fa0b0);
  scene.fog = new THREE.Fog(0x97a6b4, 70, 260);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(420, 28, 18), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {},
    vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader: `
      varying vec3 vP;
      void main(){
        vec3 d = normalize(vP);
        float h = clamp(d.y * 1.35 + 0.08, 0.0, 1.0);
        vec3 zenith = vec3(0.28, 0.44, 0.62);
        vec3 midSky = vec3(0.50, 0.60, 0.70);
        vec3 hor    = vec3(0.72, 0.76, 0.79);
        vec3 col = mix(hor, mix(midSky, zenith, pow(h, 0.85)), pow(h, 0.45));
        vec3 sunDir = normalize(vec3(-0.48, 0.58, 0.34));
        float sunGlow = pow(max(dot(d, sunDir), 0.0), 12.0) * 0.28;
        col += vec3(1.0, 0.86, 0.68) * sunGlow;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  }));
  scene.add(sky); W.sky = sky;

  // 真实主光（开启软阴影）+ 冷色天光/地面反射 + 侧面补光
  scene.add(new THREE.HemisphereLight(0xd8e8f8, 0x626870, 1.22));
  const sun = new THREE.DirectionalLight(0xffe9cc, 2.55);
  sun.position.set(-48, 72, 34);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -58;
  sun.shadow.camera.right = 58;
  sun.shadow.camera.top = 75;
  sun.shadow.camera.bottom = -118;
  sun.shadow.camera.near = 10;
  sun.shadow.camera.far = 220;
  sun.shadow.bias = -0.00045;
  scene.add(sun);

  const fillLight = new THREE.DirectionalLight(0x9bc0e6, 0.78);
  fillLight.position.set(42, 30, -45);
  scene.add(fillLight);

  // 写实浇筑水泥靶场地面（带凹凸法线感 + 车辙/磨损痕 + 伸缩缝）
  const gTex = canvasTex(512, 512, (c, w, h) => {
    drawConcrete(c, w, h, '#787e85', 52, true);
    // 轮胎/鞋底摩擦暗痕
    c.strokeStyle = 'rgba(24,26,30,0.14)'; c.lineWidth = 8;
    for (let i = 0; i < 6; i++) {
      const y = Math.random() * h;
      c.beginPath(); c.moveTo(0, y); c.lineTo(w, y + (Math.random() - 0.5) * 40); c.stroke();
    }
  }, [36, 36], true);
  const gBump = canvasTex(512, 512, (c, w, h) => drawConcrete(c, w, h, '#808080', 85, true), [36, 36], false);
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(420, 420),
    new THREE.MeshStandardMaterial({ map: gTex, bumpMap: gBump, bumpScale: 0.035, roughness: 0.90, metalness: 0.04 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // 训练靶场专属场景容器（进入个人竞技大地图时隐藏，互不干扰）
  const rangeGroup = new THREE.Group();
  scene.add(rangeGroup);

  // 战术距离喷漆线与射道中线（低调写实工业黄白漆）
  const lineMat = new THREE.MeshBasicMaterial({ color: 0xc97b24, transparent: true, opacity: 0.72 });
  [15, 30, 50, 75].forEach(d => {
    const l = new THREE.Mesh(new THREE.PlaneGeometry(82, 0.22), lineMat);
    l.rotation.x = -Math.PI / 2; l.position.set(0, 0.018, -d); rangeGroup.add(l);
    const s = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 2.4), new THREE.MeshBasicMaterial({ map: labelSprite(d + 'M', '#d88b2e'), transparent: true }));
    s.rotation.x = -Math.PI / 2; s.position.set(-4.2, 0.025, -d + 1.6); rangeGroup.add(s);
  });
  const lane = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 110), new THREE.MeshBasicMaterial({ color: 0xcbd5e1, transparent: true, opacity: 0.28 }));
  lane.rotation.x = -Math.PI / 2; lane.position.set(0, 0.016, -50); rangeGroup.add(lane);

  // PBR 材质库：预制防弹混凝土 / 军用瓦楞防弹钢板 / 重型工业钢梁 / 警示斜纹
  const concCoverTex = canvasTex(256, 256, (c, w, h) => {
    drawConcrete(c, w, h, '#8f959c', 48, true);
    // 底部防撞警示斜纹（低调军工黄黑，不刺眼）
    c.save();
    c.beginPath(); c.rect(0, h * 0.80, w, h * 0.14); c.clip();
    c.fillStyle = '#25292e'; c.fillRect(0, h * 0.80, w, h * 0.14);
    c.fillStyle = '#b97722';
    for (let i = -4; i < 12; i++) {
      c.beginPath();
      c.moveTo(i * 34, h * 0.94); c.lineTo(i * 34 + 16, h * 0.94);
      c.lineTo(i * 34 + 34, h * 0.80); c.lineTo(i * 34 + 18, h * 0.80);
      c.closePath(); c.fill();
    }
    c.restore();
  }, null, true);
  const concBump = canvasTex(256, 256, (c, w, h) => drawConcrete(c, w, h, '#808080', 90, true), null, false);

  const steelTex = canvasTex(256, 256, (c, w, h) => drawCorrugatedSteel(c, w, h, '#4f5a66', false), null, true);
  const steelBump = canvasTex(256, 256, (c, w, h) => drawCorrugatedSteel(c, w, h, '#808080', true), null, false);

  const crateMat = new THREE.MeshStandardMaterial({ map: concCoverTex, bumpMap: concBump, bumpScale: 0.03, roughness: 0.86, metalness: 0.08 });
  const darkMat = new THREE.MeshStandardMaterial({ map: steelTex, bumpMap: steelBump, bumpScale: 0.045, roughness: 0.56, metalness: 0.52 });
  const frameSteelMat = new THREE.MeshStandardMaterial({ color: 0x3a414a, roughness: 0.48, metalness: 0.62 });
  const capConcMat = new THREE.MeshStandardMaterial({ color: 0x767d85, bumpMap: concBump, bumpScale: 0.02, roughness: 0.88, metalness: 0.05 });

  /**
   * 复合写实掩体生成器：
   * 碰撞盒严格保持原始 (cx, cz, w, d, h, y0) 不变，视觉上用底座+主体+钢梁包边+顶盖压条塑造硬核战术质感
   */
  function createCoverGroup(w, h, d, mat, isSteel) {
    const grp = new THREE.Group();
    const core = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    core.castShadow = true; core.receiveShadow = true;
    grp.add(core);

    if (isSteel) {
      // 军用集装箱/钢盾外框：上下钢轨 + 四角立柱加强筋
      const railH = Math.min(0.14, h * 0.08);
      const topRail = new THREE.Mesh(new THREE.BoxGeometry(w + 0.05, railH, d + 0.05), frameSteelMat);
      topRail.position.y = h / 2 - railH / 2 + 0.01;
      topRail.castShadow = true; topRail.receiveShadow = true;
      grp.add(topRail);

      const botRail = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, railH * 1.15, d + 0.06), frameSteelMat);
      botRail.position.y = -h / 2 + railH * 0.55;
      botRail.receiveShadow = true;
      grp.add(botRail);

      const postW = 0.11;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(postW, h + 0.02, postW), frameSteelMat);
        post.position.set(sx * (w / 2 - postW * 0.35), 0, sz * (d / 2 - postW * 0.35));
        post.castShadow = true;
        grp.add(post);
      }
    } else {
      // 预制混凝土防弹墩：加厚底部防撞台 + 顶部倒角压顶 + 金属吊耳/加固角铁
      const baseH = Math.min(0.20, h * 0.15);
      const base = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, baseH, d + 0.08), capConcMat);
      base.position.y = -h / 2 + baseH / 2;
      base.receiveShadow = true;
      grp.add(base);

      const capH = Math.min(0.11, h * 0.09);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, capH, d + 0.04), capConcMat);
      cap.position.y = h / 2 - capH / 2 + 0.015;
      cap.castShadow = true; cap.receiveShadow = true;
      grp.add(cap);

      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const strap = new THREE.Mesh(new THREE.BoxGeometry(0.09, h * 0.92, 0.09), frameSteelMat);
        strap.position.set(sx * (w / 2 - 0.02), 0, sz * (d / 2 - 0.02));
        grp.add(strap);
      }
    }
    return grp;
  }

  function addBox(cx, cz, w, d, h, mat, y0 = 0, raw = false) {
    let m;
    if (raw) {
      m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.castShadow = true; m.receiveShadow = true;
    } else {
      m = createCoverGroup(w, h, d, mat, mat === darkMat);
    }
    m.position.set(cx, y0 + h / 2, cz);
    rangeGroup.add(m);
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

  // 高台 + 工业防滑斜坡（保持 baseBoxCount 之前的顺序不变）
  const platTex = canvasTex(512, 512, (c, w, h) => drawConcrete(c, w, h, '#5b6169', 50, true), [2, 2], true);
  const platMat = new THREE.MeshStandardMaterial({ map: platTex, bumpMap: concBump, bumpScale: 0.025, roughness: 0.85, metalness: 0.1 });
  addBox(-22, -2, 12, 16, 3.2, platMat, 0, true);
  // 高台外缘工字钢包边 + 写实工业钢管护栏（无碰撞）
  const deckTrim = new THREE.Mesh(new THREE.BoxGeometry(12.16, 0.24, 16.16), frameSteelMat);
  deckTrim.position.set(-22, 3.12, -2); deckTrim.castShadow = true; deckTrim.receiveShadow = true; rangeGroup.add(deckTrim);
  const railTop = new THREE.Mesh(new THREE.BoxGeometry(12, 0.06, 0.06), frameSteelMat);
  railTop.position.set(-22, 4.2, -9.9); railTop.castShadow = true; rangeGroup.add(railTop);
  const railMid = new THREE.Mesh(new THREE.BoxGeometry(12, 0.04, 0.04), frameSteelMat);
  railMid.position.set(-22, 3.72, -9.9); rangeGroup.add(railMid);
  for (let i = 0; i <= 6; i++) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.05, 0.07), frameSteelMat);
    post.position.set(-28 + i * 2, 3.72, -9.9); post.castShadow = true; rangeGroup.add(post);
  }

  // 斜坡：沿 z 从 6（高 3.2）降到 22（高 0）
  const ramp = { minX: -28, maxX: -16, z0: 6, z1: 22, h0: 3.2, h1: 0 };
  W.ramps.push(ramp);
  const rl = Math.hypot(ramp.z1 - ramp.z0, ramp.h0 - ramp.h1);
  const rm = new THREE.Mesh(new THREE.BoxGeometry(12, 0.3, rl), platMat);
  rm.position.set(-22, (ramp.h0 + ramp.h1) / 2 - 0.15, (ramp.z0 + ramp.z1) / 2);
  rm.rotation.x = Math.atan2(ramp.h0 - ramp.h1, ramp.z1 - ramp.z0);
  rm.castShadow = true; rm.receiveShadow = true;
  rangeGroup.add(rm);
  const rampStripe = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.02, rl), new THREE.MeshBasicMaterial({ color: 0xc97b24 }));
  rampStripe.position.copy(rm.position); rampStripe.position.y += 0.17; rampStripe.rotation.copy(rm.rotation); rangeGroup.add(rampStripe);

  const baseBoxCount = W.boxes.length;
  // 对枪训练专用多掩体群（17 座，默认隐藏）
  const duelSpecs = [
    [-3.8, -5.5, 3.2, 1.1, 1.22, crateMat], [3.8, -5.5, 3.2, 1.1, 1.22, crateMat],
    [-9.5, -8.5, 2.2, 2.0, 2.4, darkMat], [9.5, -8.5, 2.2, 2.0, 2.4, darkMat],
    [0, -16.5, 3.6, 1.3, 1.25, crateMat], [2.6, -16.5, 1.8, 1.8, 2.3, darkMat],
    [-15.5, -19.5, 3.4, 1.4, 2.2, darkMat], [15.5, -19.5, 3.4, 1.4, 2.2, darkMat],
    [-5.5, -24.8, 3.6, 1.3, 1.3, crateMat], [5.5, -24.8, 3.6, 1.3, 1.3, crateMat],
    [-9.5, -20.5, 2.8, 1.4, 2.1, darkMat], [9.5, -21.5, 2.8, 1.4, 2.1, darkMat],
    [0, -29.0, 3.8, 1.4, 2.2, darkMat], [-19.2, -33.0, 3.2, 1.4, 2.2, darkMat],
    [16.0, -33.0, 3.2, 1.4, 2.2, darkMat],
    [-8.5, -38.0, 3.6, 1.4, 2.2, darkMat], [8.5, -38.0, 3.6, 1.4, 2.2, darkMat],
  ];
  const duelBoxes = duelSpecs.map(([cx, cz, w, d, h, mt]) => {
    const m = createCoverGroup(w, h, d, mt, mt === darkMat);
    m.position.set(cx, h / 2, cz); m.visible = false; rangeGroup.add(m);
    return { minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2, minY: 0, maxY: h, mesh: m };
  });
  const stageCoverIndices = new Set([0, 1, 4, 6, 7, 10, 11, 12]);
  const rangeBoxes = W.boxes;
  W.setDuelLayout = (on) => {
    rangeBoxes.length = baseBoxCount;
    for (const b of duelBoxes) {
      b.mesh.visible = !!on;
      if (on) rangeBoxes.push(b);
    }
  };
  W.setStageCovers = (on) => {
    rangeBoxes.length = baseBoxCount;
    duelBoxes.forEach((b, i) => {
      const show = !!on && stageCoverIndices.has(i);
      b.mesh.visible = show;
      if (show) rangeBoxes.push(b);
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
    const legMat = new THREE.MeshStandardMaterial({ color: 0x262b32, metalness: 0.65, roughness: 0.45 });
    const topMat = new THREE.MeshStandardMaterial({ color: 0x3b424b, metalness: 0.45, roughness: 0.55 });
    const top = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.12, 2.0), topMat);
    top.position.set(cx, 0.78, cz); top.castShadow = true; top.receiveShadow = true; lootGroup.add(top);
    const edge = new THREE.Mesh(new THREE.BoxGeometry(4.44, 0.05, 2.04), new THREE.MeshBasicMaterial({ color: 0xF55B00 }));
    edge.position.set(cx, 0.75, cz); lootGroup.add(edge);
    for (const sx of [-1.85, 1.85]) for (const sz of [-0.75, 0.75]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.74, 0.14), legMat);
      leg.position.set(cx + sx, 0.37, cz + sz); leg.castShadow = true; lootGroup.add(leg);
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
    const iMat = new THREE.MeshStandardMaterial({ color: colHex, emissive: colHex, emissiveIntensity: 0.45, metalness: 0.45, roughness: 0.3 });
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

  for (let t = 1; t <= 4; t++) {
    const px = -5.2 + (t - 2.5) * 1.02;
    const tn = ['', '白', '蓝', '紫', '金'][t];
    addPickup(px, 0.85, -6.45, { kind: 'mag', tier: t, label: `${tn}·扩容弹匣`, short: `${tn}弹匣` });
    addPickup(px, 0.85, -5.55, { kind: 'muzzle', tier: t, label: `${tn}·枪口稳定器`, short: `${tn}枪口` });
  }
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
  const cratePedestal = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.55, 0.9), frameSteelMat);
  cratePedestal.position.set(-2.4, 0.275, -4.4); cratePedestal.castShadow = true; cratePedestal.receiveShadow = true; lootGroup.add(cratePedestal);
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
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.15, 0.14), frameSteelMat);
    leg.position.set(sx, 0.575, 0); leg.castShadow = true; signRoot.add(leg);
  }
  const signPivot = new THREE.Group();
  signPivot.position.set(0, 1.15, 0);
  signRoot.add(signPivot);
  const signBoard = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.25, 0.12), new THREE.MeshStandardMaterial({
    map: signTex('射击此牌 · 开始闯关', '可先到两侧挑配件 / 快捷箱取满配', '#F55B00'),
    roughness: 0.45,
  }));
  signBoard.position.set(0, 0.62, 0); signBoard.castShadow = true;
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

  // 动力跳板（360° 全向弹射，升级金属底座包边）
  function addPad(x, z, up, boost, parent = rangeGroup, list = W.pads) {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.58, 1.72, 0.14, 24), frameSteelMat);
    base.position.set(x, 0.07, z); base.receiveShadow = true; parent.add(base);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(1.26, 1.38, 0.16, 24), new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.85, roughness: 0.35, metalness: 0.5 }));
    m.position.set(x, 0.11, z); parent.add(m);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.06, 8, 28), new THREE.MeshBasicMaterial({ color: 0xff8a3d }));
    ring.rotation.x = Math.PI / 2; ring.position.set(x, 0.22, z); parent.add(ring);
    const cross1 = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.02, 0.16), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    cross1.position.set(x, 0.20, z); parent.add(cross1);
    const cross2 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 1.3), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    cross2.position.set(x, 0.20, z); parent.add(cross2);
    list.push({ x, z, r: 1.4, up, boost, ring, cd: 0 });
  }
  addPad(12, -4, 14.2, 13.5);
  addPad(-8, -22, 13.5, 14.5);

  // 钢制翻牌靶（远处）
  [[-12, -70], [-4, -72], [4, -72], [12, -70], [-20, -62], [20, -62]].forEach(([x, z]) => {
    const pivot = new THREE.Group(); pivot.position.set(x, 0, z); rangeGroup.add(pivot);
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.0, 0.14), frameSteelMat); post.position.y = 0.5; post.castShadow = true; pivot.add(post);
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.06, 20), new THREE.MeshStandardMaterial({ color: 0xd95f18, metalness: 0.62, roughness: 0.38 }));
    plate.rotation.x = Math.PI / 2; plate.position.set(0, 1.5, 0); plate.castShadow = true; pivot.add(plate);
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.07, 16), new THREE.MeshStandardMaterial({ color: 0xe8edf2, metalness: 0.3, roughness: 0.5 }));
    inner.rotation.x = Math.PI / 2; inner.position.set(0, 1.5, 0); pivot.add(inner);
    W.flips.push({ pivot, plate, x, y: 1.5, z, r: 0.55, state: 0, target: 0, t: 0 });
  });

  // 写实预制防爆混凝土围墙 + 扶壁肋柱 + 顶盖梁
  const wallTex = canvasTex(512, 256, (c, w, h) => {
    drawConcrete(c, w, h, '#878e96', 50, true);
    // 底部防潮污渍渐变
    const g = c.createLinearGradient(0, h * 0.65, 0, h);
    g.addColorStop(0, 'rgba(18,20,24,0)');
    g.addColorStop(1, 'rgba(18,20,24,0.48)');
    c.fillStyle = g; c.fillRect(0, h * 0.65, w, h * 0.35);
    // 低调战术警戒细带
    c.fillStyle = 'rgba(205,128,32,0.75)';
    c.fillRect(0, h * 0.78, w, h * 0.045);
  }, [16, 1], true);
  const wallBump = canvasTex(512, 256, (c, w, h) => drawConcrete(c, w, h, '#808080', 92, true), [16, 1], false);
  const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, bumpMap: wallBump, bumpScale: 0.04, roughness: 0.88, metalness: 0.06 });

  function blastWall(x, z, w, d, parent = rangeGroup) {
    const H = 4.6;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, H, d), wallMat);
    m.position.set(x, H / 2, z); m.castShadow = true; m.receiveShadow = true; parent.add(m);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.25, 0.24, d + 0.25), capConcMat);
    cap.position.set(x, H + 0.12, z); cap.castShadow = true; parent.add(cap);
    const isX = w > d;
    const len = Math.max(w, d);
    const n = Math.max(4, Math.floor(len / 12));
    for (let i = 0; i <= n; i++) {
      const px = isX ? x - w / 2 + (w / n) * i : x;
      const pz = isX ? z : z - d / 2 + (d / n) * i;
      const post = new THREE.Mesh(new THREE.BoxGeometry(isX ? 0.55 : w + 0.55, H + 0.75, isX ? d + 0.55 : 0.55), frameSteelMat);
      post.position.set(px, (H + 0.75) / 2, pz); post.castShadow = true; post.receiveShadow = true;
      parent.add(post);
      const foot = new THREE.Mesh(new THREE.BoxGeometry(isX ? 0.75 : w + 1.0, 1.1, isX ? d + 1.0 : 0.75), capConcMat);
      foot.position.set(px, 0.55, pz); foot.receiveShadow = true;
      parent.add(foot);
    }
  }
  blastWall(-46, -40, 1.6, 150);
  blastWall(46, -40, 1.6, 150);
  blastWall(0, -108, 94, 1.6);
  blastWall(0, 30, 94, 1.6);

  // 工业钢桁架龙门 + 顶部泛光灯具（装饰，不挡射击）
  const floodLensMat = new THREE.MeshBasicMaterial({ color: 0xfff0d4 });
  [-30, -62].forEach((gz, gi) => {
    for (const sx of [-1, 1]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.85, 9.6, 0.85), frameSteelMat);
      col.position.set(sx * 40, 4.8, gz); col.castShadow = true; rangeGroup.add(col);
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.9, 1.5), capConcMat);
      base.position.set(sx * 40, 0.45, gz); rangeGroup.add(base);
    }
    // 上下双弦桁架横梁
    const topB = new THREE.Mesh(new THREE.BoxGeometry(81.5, 0.45, 0.75), frameSteelMat);
    topB.position.set(0, 9.5, gz); topB.castShadow = true; rangeGroup.add(topB);
    const botB = new THREE.Mesh(new THREE.BoxGeometry(81.5, 0.45, 0.75), frameSteelMat);
    botB.position.set(0, 8.35, gz); botB.castShadow = true; rangeGroup.add(botB);
    // 桁架竖腹杆
    for (let bx = -36; bx <= 36; bx += 6) {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.15, 0.45), frameSteelMat);
      strut.position.set(bx, 8.92, gz); rangeGroup.add(strut);
    }
    // 工业照明泛光灯
    for (const lx of [-24, -10, 10, 24]) {
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.35, 0.6), frameSteelMat);
      lamp.position.set(lx, 8.05, gz + 0.25); rangeGroup.add(lamp);
      const lens = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.26), floodLensMat);
      lens.position.set(lx, 7.87, gz + 0.28); lens.rotation.x = Math.PI / 2; rangeGroup.add(lens);
    }
    // 金属标牌
    const board = new THREE.Mesh(new THREE.BoxGeometry(7.2, 2.1, 0.16), frameSteelMat);
    board.position.set(0, 7.5, gz + 0.42); rangeGroup.add(board);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 1.8), new THREE.MeshBasicMaterial({ map: labelSprite(gi === 0 ? '30M' : '62M', '#e29634'), transparent: true, side: THREE.DoubleSide }));
    sign.position.set(0, 7.5, gz + 0.52); rangeGroup.add(sign);
  });

  // 远景写实深灰玄武岩山体与嶙峋山脊（彻底替换卡通堆叠橙色方块）
  const rockMats = [
    new THREE.MeshStandardMaterial({ color: 0x6d757e, roughness: 0.96, metalness: 0.04, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0x7b838c, roughness: 0.94, metalness: 0.05, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0x5e666f, roughness: 0.98, metalness: 0.03, flatShading: true }),
  ];
  function addCrag(x, z, sx, sy, sz, seed) {
    const geo = new THREE.DodecahedronGeometry(1, 1);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i), vy = pos.getY(i), vz = pos.getZ(i);
      const n = 0.78 + 0.42 * Math.abs(Math.sin(vx * 3.1 + seed) * Math.cos(vz * 2.7 + seed * 1.3));
      pos.setXYZ(i, vx * sx * n, Math.max(-0.2, vy) * sy * (0.85 + 0.25 * Math.sin(vx * 2 + seed)), vz * sz * n);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, rockMats[seed % rockMats.length]);
    m.position.set(x, -1.5, z);
    m.rotation.y = seed * 0.9;
    rangeGroup.add(m);
  }
  for (let i = 0; i < 8; i++) {
    addCrag(-76 - (i % 2) * 14, 24 - i * 24, 24 + (i % 3) * 6, 26 + (i % 3) * 10, 22 + (i % 2) * 8, i * 3 + 1);
    addCrag(76 + (i % 2) * 14, 24 - i * 24, 24 + ((i + 1) % 3) * 6, 28 + ((i + 1) % 3) * 10, 22 + (i % 2) * 8, i * 3 + 2);
  }
  addCrag(-26, -142, 42, 36, 24, 29);
  addCrag(30, -148, 46, 44, 26, 31);
  addCrag(0, 62, 52, 22, 20, 37);

  // 远景大气层叠山脉剪影
  const ridgeMat = new THREE.MeshBasicMaterial({ color: 0x7c8a98, fog: true });
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2, r = 275 + (i % 3) * 24;
    const h = 42 + ((i * 37) % 62);
    const w = 48 + ((i * 19) % 36);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(w, h, 6), ridgeMat);
    cone.position.set(Math.cos(a) * r, h * 0.42 - 4, Math.sin(a) * r);
    cone.scale.set(1.3, 1, 0.75);
    cone.rotation.y = a;
    scene.add(cone);
  }

  // —— 查询 ——
  W.rampHeight = (x, z) => {
    for (const r of W.ramps) {
      if (r.axis === 'x') {
        if (z >= r.minZ && z <= r.maxZ && x >= r.x0 && x <= r.x1) {
          const t = (x - r.x0) / (r.x1 - r.x0);
          return r.h0 + (r.h1 - r.h0) * t;
        }
      } else if (x >= r.minX && x <= r.maxX && z >= r.z0 && z <= r.z1) {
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
  addLaserWall(-21, -48, 21, -48);
  addLaserWall(21, -48, 21, 6);
  addLaserWall(21, 6, -15.2, 6);
  addLaserWall(-15.2, 6, -15.2, -10.8, 3.6);
  addLaserWall(-15.2, -10.8, -21, -10.8, 3.6);
  addLaserWall(-21, -10.8, -21, -48);
  W.setCampaignArena = (on) => {
    W.campaignArena = !!on;
    if (on) W.activeBounds = { minX: -21, maxX: 21, minZ: -48, maxZ: 6 };
    else if (!W.dmMode) W.activeBounds = null;
    arenaGroup.visible = !!on;
  };

  // ———— 个人竞技专属 116m × 116m 战术相遇战大地图（与训练靶场完全独立隔离） ————
  const rangeRamps = W.ramps;
  const rangePads = W.pads;
  const rangeFlips = W.flips;
  const dmGroup = new THREE.Group();
  dmGroup.visible = false;
  scene.add(dmGroup);
  const dmBoxes = [], dmRamps = [], dmPads = [];

  function addDmBox(cx, cz, w, d, h, isSteel = false, y0 = 0, raw = false) {
    const mat = isSteel ? darkMat : crateMat;
    let m;
    if (raw) {
      m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.castShadow = true; m.receiveShadow = true;
    } else {
      m = createCoverGroup(w, h, d, mat, isSteel);
    }
    m.position.set(cx, y0 + h / 2, cz);
    dmGroup.add(m);
    dmBoxes.push({ minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2, minY: y0, maxY: y0 + h, mesh: m });
    return m;
  }

  function addDmRampZ(cx, z0, z1, width, h0, h1) {
    const len = z1 - z0, dh = h1 - h0, slopeLen = Math.hypot(len, dh), ang = Math.atan2(dh, len);
    const m = new THREE.Mesh(new THREE.BoxGeometry(width, 0.28, slopeLen), capConcMat);
    m.position.set(cx, (h0 + h1) / 2 - 0.14, (z0 + z1) / 2);
    m.rotation.x = -ang;
    m.castShadow = true; m.receiveShadow = true;
    dmGroup.add(m);
    dmRamps.push({ axis: 'z', minX: cx - width / 2, maxX: cx + width / 2, z0, z1, h0, h1 });
  }

  function addDmRampX(cz, x0, x1, width, h0, h1) {
    const len = x1 - x0, dh = h1 - h0, slopeLen = Math.hypot(len, dh), ang = Math.atan2(dh, len);
    const m = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.28, width), capConcMat);
    m.position.set((x0 + x1) / 2, (h0 + h1) / 2 - 0.14, cz);
    m.rotation.z = ang;
    m.castShadow = true; m.receiveShadow = true;
    dmGroup.add(m);
    dmRamps.push({ axis: 'x', minZ: cz - width / 2, maxZ: cz + width / 2, x0, x1, h0, h1 });
  }

  // 外围 116m × 116m 防爆混凝土高墙
  blastWall(-58, 0, 1.8, 118, dmGroup);
  blastWall(58, 0, 1.8, 118, dmGroup);
  blastWall(0, -58, 118, 1.8, dmGroup);
  blastWall(0, 58, 118, 1.8, dmGroup);

  // 中央战术高台（12m × 12m，高 2.2m，四向缓坡可冲锋抢高点）
  addDmBox(0, 0, 12, 12, 2.2, false, 0, true);
  addDmRampZ(0, 6, 13, 4.4, 2.2, 0);
  addDmRampZ(0, -13, -6, 4.4, 0, 2.2);
  addDmRampX(0, 6, 13, 4.4, 2.2, 0);
  addDmRampX(0, -13, -6, 4.4, 0, 2.2);
  // 高台四角低矮半身掩体
  addDmBox(-4.6, -4.6, 2.6, 0.7, 1.15, true, 2.2);
  addDmBox(4.6, 4.6, 2.6, 0.7, 1.15, true, 2.2);
  addDmBox(-4.6, 4.6, 0.7, 2.6, 1.15, true, 2.2);
  addDmBox(4.6, -4.6, 0.7, 2.6, 1.15, true, 2.2);

  // 中环四向交火隔断墙（打断超远视距，制造 15~38m 爽快转角相遇战）
  addDmBox(-22, 0, 1.6, 12, 3.4, false);
  addDmBox(22, 0, 1.6, 12, 3.4, false);
  addDmBox(0, -22, 12, 1.6, 3.4, false);
  addDmBox(0, 22, 12, 1.6, 3.4, false);

  // 四大象限战术建筑与集装箱街区（对称中有变化，每区都有高低掩体与绕后通道）
  const quadSigns = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
  quadSigns.forEach(([sx, sz], qi) => {
    // 军用集装箱主掩体
    addDmBox(sx * 24, sz * 24, 9.2, 3.4, 3.1, true);
    addDmBox(sx * 24, sz * 24, 5.2, 3.2, 2.4, true, 3.1); // 叠放二层货箱
    // L 型混凝土回廊墙
    addDmBox(sx * 38, sz * 18, 1.6, 11, 3.6, false);
    addDmBox(sx * 43, sz * 12.8, 10, 1.6, 3.6, false);
    // 拐角钢制双盾与战术低矮防撞墩
    addDmBox(sx * 16, sz * 38, 10.5, 1.6, 3.4, false);
    addDmBox(sx * 32, sz * 39, 3.4, 8.6, 3.0, true);
    addDmBox(sx * 44, sz * 36, 4.2, 4.2, 2.2, false);
    addDmBox(sx * 14, sz * 15, 2.8, 1.1, 1.35, false); // 中场低矮对枪掩体
    addDmBox(sx * 34, sz * 28, 3.2, 1.2, 1.45, false);
    addDmBox(sx * 47, sz * 25, 2.6, 5.4, 2.6, true);
    addDmBox(sx * 25, sz * 47, 5.6, 2.6, 2.6, true);
    // 四象限侧翼动力跳板（快速拉高转点）
    addPad(sx * 34, sz * 8, 13.8, 14.0, dmGroup, dmPads);
    // 区域战术喷漆标识牌
    const sectorNames = ['A区 · 货柜', 'B区 · 走廊', 'C区 · 仓库', 'D区 · 广场'];
    const sBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 1.4),
      new THREE.MeshBasicMaterial({ map: labelSprite(sectorNames[qi], '#f0942d'), transparent: true, side: THREE.DoubleSide })
    );
    sBoard.position.set(sx * 24, 6.2, sz * 24);
    sBoard.rotation.y = Math.atan2(-sx, -sz);
    dmGroup.add(sBoard);
  });

  // 地面网格喷漆中线（增强大地图空间方向感）
  for (const pos of [-30, 0, 30]) {
    const lx = new THREE.Mesh(new THREE.PlaneGeometry(110, 0.16), lineMat);
    lx.rotation.x = -Math.PI / 2; lx.position.set(0, 0.017, pos); dmGroup.add(lx);
    const lz = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 110), lineMat);
    lz.rotation.x = -Math.PI / 2; lz.position.set(pos, 0.017, 0); dmGroup.add(lz);
  }

  // 28 个覆盖全图的安全出生/复活点（避开所有障碍物盒体，供玩家与 14 名 AI 动态挑最远离人群的点位）
  const rawDmSpawns = [
    [-50, -50], [-28, -50], [0, -50], [28, -50], [50, -50],
    [-50, -28], [-12, -45], [12, -45], [50, -28],
    [-50, 0],   [-27, -8],  [27, -8],  [50, 0],
    [-50, 28],  [-27, 8],   [27, 8],   [50, 28],
    [-50, 50],  [-28, 50],  [0, 50],   [28, 50],  [50, 50],
    [-12, 45],  [12, 45],   [-15, -28], [15, -28], [-15, 28], [15, 28],
  ];
  W.dmSpawns = rawDmSpawns.map(([x, z]) => ({ x, z }));
  W.dmMode = false;

  W.setDeathmatchArena = (on) => {
    const active = !!on;
    W.dmMode = active;
    rangeGroup.visible = !active;
    dmGroup.visible = active;
    W.boxes = active ? dmBoxes : rangeBoxes;
    W.ramps = active ? dmRamps : rangeRamps;
    W.pads = active ? dmPads : rangePads;
    W.flips = active ? [] : rangeFlips;
    if (active) W.activeBounds = { minX: -56, maxX: 56, minZ: -56, maxZ: 56 };
    else if (!W.campaignArena) W.activeBounds = null;
    if (active) {
      sun.shadow.camera.left = -66; sun.shadow.camera.right = 66;
      sun.shadow.camera.top = 66; sun.shadow.camera.bottom = -66;
    } else {
      sun.shadow.camera.left = -58; sun.shadow.camera.right = 58;
      sun.shadow.camera.top = 75; sun.shadow.camera.bottom = -118;
    }
    sun.shadow.camera.updateProjectionMatrix();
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
        else {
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
