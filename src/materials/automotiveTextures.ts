import * as THREE from 'three';

export interface ProceduralAutomotiveTextures {
  metallicFlakeNormal: THREE.CanvasTexture;
  carbonWeaveAlbedo: THREE.CanvasTexture;
  carbonWeaveRoughness: THREE.CanvasTexture;
  carbonWeaveNormal: THREE.CanvasTexture;
  tireRubberNormal: THREE.CanvasTexture;
  studioFloorRoughness: THREE.CanvasTexture;
  chassisContactShadow: THREE.CanvasTexture;
  brakeDiscBrushed: THREE.CanvasTexture;
  brakeDiscRoughness: THREE.CanvasTexture;
  pcmTelemetryScreen: THREE.CanvasTexture;
  clusterDigitalScreen: THREE.CanvasTexture;
  sportChronoDial: THREE.CanvasTexture;
  dispose: () => void;
}

function hash2D(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

/**
 * Fine metallic flake tangent-space normal map giving Porsche metallic paint
 * subtle micro-glint under grazing studio softboxes without noisy aliasing.
 */
function createMetallicFlakeNormalMap(size = 256): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const img = ctx.createImageData(size, size);
    const data = img.data;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const idx = (y * size + x) * 4;
        const n1 = hash2D(x, y) * 2 - 1;
        const n2 = hash2D(x + 73, y + 151) * 2 - 1;
        data[idx] = Math.round(128 + n1 * 18);
        data[idx + 1] = Math.round(128 + n2 * 18);
        data[idx + 2] = 250;
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(28, 28);
  texture.colorSpace = THREE.NoColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Authentic 2x2 diagonal twill carbon fiber PBR texture triplet (albedo, roughness, normal)
 * calibrated to the 20x20 UV scale of the Porsche 911 GT3 RS Weissach hood, roof, and DRS wing.
 * Delivers unmistakable diagonal woven charcoal-to-graphite tow sheen right down to the front crest.
 */
function createCarbonWeaveMaps(size = 256): {
  albedo: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
  normal: THREE.CanvasTexture;
} {
  const aCanvas = document.createElement('canvas');
  aCanvas.width = size;
  aCanvas.height = size;
  const actx = aCanvas.getContext('2d');

  const rCanvas = document.createElement('canvas');
  rCanvas.width = size;
  rCanvas.height = size;
  const rctx = rCanvas.getContext('2d');

  const nCanvas = document.createElement('canvas');
  nCanvas.width = size;
  nCanvas.height = size;
  const nctx = nCanvas.getContext('2d');

  if (actx && rctx && nctx) {
    const aImg = actx.createImageData(size, size);
    const rImg = rctx.createImageData(size, size);
    const nImg = nctx.createImageData(size, size);
    const aData = aImg.data;
    const rData = rImg.data;
    const nData = nImg.data;
    const cell = size / 8; // 8x8 twill cells (two full 2x2 twill periods per tile)

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const cx = Math.floor(x / cell);
        const cy = Math.floor(y / cell);
        const fx = (x % cell) / cell;
        const fy = (y % cell) / cell;
        const phase = (cx + cy) & 3;
        const isWarp = phase < 2;

        // Smooth cylindrical fiber bundle curvature + subtle edge darkening between tows
        const along = isWarp ? fx : fy;
        const across = isWarp ? fy : fx;
        const arch = Math.sin(along * Math.PI);
        const rib = 0.72 + 0.28 * Math.sin(across * Math.PI);
        const strand = 0.94 + 0.06 * Math.sin(across * Math.PI * 10.0);

        // Distinct anisotropic weave contrast: warp bundles catch satin silver-graphite light,
        // weft bundles stay deep rich charcoal so the diagonal 2x2 weave reads clearly at hero distance
        const baseLum = isWarp
          ? 24 + 54 * Math.pow(arch, 0.75) * rib * strand
          : 15 + 22 * Math.pow(arch, 0.85) * rib * strand;

        const rCol = Math.max(10, Math.min(115, Math.round(baseLum * 0.98)));
        const gCol = Math.max(10, Math.min(118, Math.round(baseLum * 1.0)));
        const bCol = Math.max(12, Math.min(126, Math.round(baseLum * 1.05)));

        // Roughness contrast: warp crown is sleeker (lower roughness) than weft valleys
        const roughVal = isWarp
          ? Math.round(92 + (1 - arch) * 76)
          : Math.round(142 + (1 - arch) * 74);

        const nx = isWarp ? Math.cos(fx * Math.PI) * 38 : Math.cos(fy * Math.PI) * 10;
        const ny = isWarp ? Math.cos(fy * Math.PI) * 10 : Math.cos(fx * Math.PI) * 38;

        const idx = (y * size + x) * 4;
        aData[idx] = rCol;
        aData[idx + 1] = gCol;
        aData[idx + 2] = bCol;
        aData[idx + 3] = 255;

        rData[idx] = roughVal;
        rData[idx + 1] = roughVal;
        rData[idx + 2] = roughVal;
        rData[idx + 3] = 255;

        nData[idx] = Math.max(0, Math.min(255, Math.round(128 + nx)));
        nData[idx + 1] = Math.max(0, Math.min(255, Math.round(128 + ny)));
        nData[idx + 2] = 242;
        nData[idx + 3] = 255;
      }
    }

    actx.putImageData(aImg, 0, 0);
    rctx.putImageData(rImg, 0, 0);
    nctx.putImageData(nImg, 0, 0);
  }

  const albedo = new THREE.CanvasTexture(aCanvas);
  const roughness = new THREE.CanvasTexture(rCanvas);
  const normal = new THREE.CanvasTexture(nCanvas);

  // Hood/Roof GLB UVs span ~20x20 units -> repeat 2.4 yields ~48 crisp 2x2 weave periods across the hood
  for (const tex of [albedo, roughness, normal]) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2.4, 2.4);
    tex.anisotropy = 8;
    tex.needsUpdate = true;
  }
  albedo.colorSpace = THREE.SRGBColorSpace;
  roughness.colorSpace = THREE.NoColorSpace;
  normal.colorSpace = THREE.NoColorSpace;

  return { albedo, roughness, normal };
}

/**
 * Fine satin vulcanized track-rubber micro-grain normal map for Michelin tires.
 */
function createTireRubberNormalMap(size = 256): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const img = ctx.createImageData(size, size);
    const data = img.data;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const idx = (y * size + x) * 4;
        const fine1 = (hash2D(x, y) - 0.5) * 26;
        const fine2 = (hash2D(x + 41, y + 97) - 0.5) * 26;
        const rib = Math.sin((y / size) * Math.PI * 32) * 10;
        data[idx] = Math.max(0, Math.min(255, Math.round(128 + fine1)));
        data[idx + 1] = Math.max(0, Math.min(255, Math.round(128 + fine2 + rib)));
        data[idx + 2] = 246;
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(10, 10);
  texture.colorSpace = THREE.NoColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Honed architectural studio floor micro-roughness texture.
 */
function createStudioFloorRoughnessMap(size = 512): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#747474';
    ctx.fillRect(0, 0, size, size);

    for (let i = 0; i < 160; i++) {
      const rx = hash2D(i, 1.3) * size;
      const ry = hash2D(i, 7.9) * size;
      const radius = 26 + hash2D(i, 19.7) * 84;
      const lum = Math.round(114 + (hash2D(i, 41.1) - 0.5) * 52);
      const grad = ctx.createRadialGradient(rx, ry, 2, rx, ry, radius);
      grad.addColorStop(0, `rgba(${lum}, ${lum}, ${lum}, 0.24)`);
      grad.addColorStop(1, `rgba(${lum}, ${lum}, ${lum}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(rx, ry, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    const img = ctx.getImageData(0, 0, size, size);
    const data = img.data;
    for (let i = 0; i < data.length; i += 4) {
      const grain = (hash2D(i * 0.13, i * 0.29) - 0.5) * 14;
      const val = Math.max(78, Math.min(156, Math.round(data[i] + grain)));
      data[i] = val;
      data[i + 1] = val;
      data[i + 2] = val;
    }
    ctx.putImageData(img, 0, 0);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(5, 5);
  texture.colorSpace = THREE.NoColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Fallback procedural elliptical contact shadow decal (superseded by the Cycles
 * ray-traced floor shadow map in StudioEnvironment).
 */
function createChassisContactShadowMap(width = 512, height = 1024): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.translate(width * 0.5, height * 0.5);
    ctx.scale(1, height / width);
    const bodyGrad = ctx.createRadialGradient(0, 0, width * 0.08, 0, 0, width * 0.43);
    bodyGrad.addColorStop(0.0, 'rgba(0, 0, 0, 0.94)');
    bodyGrad.addColorStop(0.52, 'rgba(0, 0, 0, 0.74)');
    bodyGrad.addColorStop(0.78, 'rgba(0, 0, 0, 0.24)');
    bodyGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.arc(0, 0, width * 0.44, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * High-resolution 1024x1024 Porsche 410mm Cross-Drilled PCCB Brake Rotor maps
 * (diffuse + roughness) matched to our Blender-projected concentric circular rotor UVs.
 * Renders unmistakable radial machined grooves, dark aluminum central hat,
 * floating bobbin bolts, and sweeping spiral cross-drilled ventilation holes!
 */
function createCrossDrilledBrakeRotorMaps(size = 1024): {
  diffuse: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
} {
  const diffCanvas = document.createElement('canvas');
  diffCanvas.width = size;
  diffCanvas.height = size;
  const dctx = diffCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rctx = roughCanvas.getContext('2d');

  const cx = size * 0.5;
  const cy = size * 0.5;
  const maxR = size * 0.49;

  if (dctx && rctx) {
    // Base brushed steel-ceramic metallic tone (high-contrast legible behind dark forged spokes)
    dctx.fillStyle = '#aeb5c0';
    dctx.fillRect(0, 0, size, size);
    rctx.fillStyle = '#5a5a5a';
    rctx.fillRect(0, 0, size, size);

    // Concentric lathe-turned pad wear rings across the swept braking surface
    for (let r = maxR * 0.46; r < maxR * 0.99; r += 1.5) {
      const jitter = (hash2D(r * 0.7, 5.1) - 0.5) * 44;
      const band = Math.sin(r * 0.16) * 16;
      const shade = Math.max(115, Math.min(228, Math.round(172 + jitter + band)));
      dctx.strokeStyle = `rgb(${shade}, ${shade + 2}, ${shade + 6})`;
      dctx.lineWidth = 1.6;
      dctx.beginPath();
      dctx.arc(cx, cy, r, 0, Math.PI * 2);
      dctx.stroke();

      const rShade = Math.max(54, Math.min(132, Math.round(84 - jitter * 0.55)));
      rctx.strokeStyle = `rgb(${rShade}, ${rShade}, ${rShade})`;
      rctx.lineWidth = 1.6;
      rctx.beginPath();
      rctx.arc(cx, cy, r, 0, Math.PI * 2);
      rctx.stroke();
    }

    // Subtle radial thermal sheen variations across rotor circumference
    for (let i = 0; i < 16; i++) {
      const a0 = (i / 16) * Math.PI * 2;
      const a1 = ((i + 0.55) / 16) * Math.PI * 2;
      dctx.fillStyle = i % 2 === 0 ? 'rgba(255, 255, 255, 0.045)' : 'rgba(18, 20, 26, 0.05)';
      dctx.beginPath();
      dctx.moveTo(cx, cy);
      dctx.arc(cx, cy, maxR, a0, a1);
      dctx.closePath();
      dctx.fill();
    }

    // 14 curved motorsport cross-drilled cooling hole groups (5 holes per swept arc = 70 holes)
    const groups = 14;
    for (let g = 0; g < groups; g++) {
      const baseAngle = (g / groups) * Math.PI * 2;
      for (let h = 0; h < 5; h++) {
        const frac = h / 4;
        const rad = maxR * (0.55 + frac * 0.36);
        const angle = baseAngle + frac * 0.24;
        const hx = cx + Math.cos(angle) * rad;
        const hy = cy + Math.sin(angle) * rad;
        const holeR = size * 0.0085;

        // Chamfered metallic rim around each drill hole
        dctx.fillStyle = '#c4cbd6';
        dctx.beginPath();
        dctx.arc(hx, hy, holeR * 1.28, 0, Math.PI * 2);
        dctx.fill();

        // Deep dark recessed ventilation bore
        dctx.fillStyle = '#090a0d';
        dctx.beginPath();
        dctx.arc(hx, hy, holeR, 0, Math.PI * 2);
        dctx.fill();

        rctx.fillStyle = '#e8e8e8';
        rctx.beginPath();
        rctx.arc(hx, hy, holeR * 1.05, 0, Math.PI * 2);
        rctx.fill();
      }
    }

    // Floating anodized dark gunmetal inner bell hat + machined bobbin pins
    const hatR = maxR * 0.48;
    const hatGrad = dctx.createRadialGradient(cx, cy, hatR * 0.2, cx, cy, hatR);
    hatGrad.addColorStop(0, '#1e2127');
    hatGrad.addColorStop(0.84, '#2c3038');
    hatGrad.addColorStop(1, '#101216');
    dctx.fillStyle = hatGrad;
    dctx.beginPath();
    dctx.arc(cx, cy, hatR, 0, Math.PI * 2);
    dctx.fill();

    rctx.fillStyle = '#9a9a9a';
    rctx.beginPath();
    rctx.arc(cx, cy, hatR, 0, Math.PI * 2);
    rctx.fill();

    // 10 stainless floating rotor bobbins around hat perimeter
    for (let b = 0; b < 10; b++) {
      const ba = (b / 10) * Math.PI * 2;
      const bx = cx + Math.cos(ba) * (hatR * 0.94);
      const by = cy + Math.sin(ba) * (hatR * 0.94);
      dctx.fillStyle = '#adb4bf';
      dctx.beginPath();
      dctx.arc(bx, by, size * 0.012, 0, Math.PI * 2);
      dctx.fill();
      dctx.fillStyle = '#191c22';
      dctx.beginPath();
      dctx.arc(bx, by, size * 0.0055, 0, Math.PI * 2);
      dctx.fill();
    }

    // Outer edge bevel ring
    dctx.strokeStyle = '#3c4048';
    dctx.lineWidth = size * 0.012;
    dctx.beginPath();
    dctx.arc(cx, cy, maxR * 0.99, 0, Math.PI * 2);
    dctx.stroke();
  }

  const diffuse = new THREE.CanvasTexture(diffCanvas);
  diffuse.colorSpace = THREE.SRGBColorSpace;
  diffuse.anisotropy = 8;
  diffuse.needsUpdate = true;

  const roughness = new THREE.CanvasTexture(roughCanvas);
  roughness.colorSpace = THREE.NoColorSpace;
  roughness.anisotropy = 8;
  roughness.needsUpdate = true;

  return { diffuse, roughness };
}

/**
 * 1024x384 Crisp Dark-Mode Porsche 911 GT3 RS 10.9" PCM Track Telemetry OLED UI:
 * Left: 4-corner tire pressure & temperature telemetry (2.0 BAR / 88°C)
 * Center: Nürburgring Nordschleife track silhouette + LAP 1 · 6:49.328 split
 * Right: Live circular motorsport G-Force radar (1.72 G) + DRS ACTIVE indicator
 */
function createPcmTelemetryTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 384;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep pure OLED black with faint top status header
    ctx.fillStyle = '#040609';
    ctx.fillRect(0, 0, w, h);

    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, '#0a0f18');
    bgGrad.addColorStop(0.18, '#05070b');
    bgGrad.addColorStop(1, '#030406');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle hairline top bar & vertical column dividers
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(28, 62);
    ctx.lineTo(w - 28, 62);
    ctx.moveTo(318, 82);
    ctx.lineTo(318, h - 30);
    ctx.moveTo(712, 82);
    ctx.lineTo(712, h - 30);
    ctx.stroke();

    // Top telemetry status header
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillStyle = '#8cbef5';
    ctx.textAlign = 'left';
    ctx.fillText('TRACK PRECISION · WEISSACH', 34, 42);

    ctx.font = '700 26px "JetBrains Mono", monospace';
    ctx.fillStyle = '#f5f8fc';
    ctx.textAlign = 'center';
    ctx.fillText('LAP 01   6:49.328', w * 0.5, 44);

    ctx.font = '600 17px "JetBrains Mono", monospace';
    ctx.fillStyle = '#ff3d3d';
    ctx.textAlign = 'right';
    ctx.fillText('DRS ACTIVE', w - 34, 42);

    // --- LEFT PANEL: 4-CORNER TIRE PRESSURES & TEMPERATURES ---
    ctx.strokeStyle = 'rgba(180, 206, 240, 0.34)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(126, 118, 88, 186, 26);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.beginPath();
    ctx.roundRect(142, 158, 56, 84, 14);
    ctx.stroke();

    const corners = [
      { x: 108, y: 152, bar: '2.0', temp: '88°C', align: 'right' as CanvasTextAlign },
      { x: 232, y: 152, bar: '2.0', temp: '87°C', align: 'left' as CanvasTextAlign },
      { x: 108, y: 274, bar: '2.1', temp: '92°C', align: 'right' as CanvasTextAlign },
      { x: 232, y: 274, bar: '2.1', temp: '91°C', align: 'left' as CanvasTextAlign },
    ];
    for (const c of corners) {
      ctx.fillStyle = '#3890f5';
      ctx.fillRect(c.align === 'right' ? 115 : 217, c.y - 24, 9, 44);
      ctx.textAlign = c.align;
      ctx.font = '700 24px "JetBrains Mono", monospace';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(c.bar, c.x - (c.align === 'right' ? 6 : -6), c.y - 4);
      ctx.font = '500 16px "JetBrains Mono", monospace';
      ctx.fillStyle = '#89c0ff';
      ctx.fillText(c.temp, c.x - (c.align === 'right' ? 6 : -6), c.y + 18);
    }
    ctx.textAlign = 'center';
    ctx.font = '500 14px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(220, 230, 245, 0.58)';
    ctx.fillText('MICHELIN CUP 2 R · BAR / °C', 170, 344);

    // --- CENTER PANEL: NÜRBURGRING NORDSCHLEIFE TRACK MAP ---
    const trackPts: [number, number][] = [
      [412, 296], [374, 266], [362, 224], [386, 178], [438, 152],
      [486, 122], [546, 108], [608, 122], [652, 156], [662, 198],
      [626, 222], [588, 206], [562, 246], [526, 274], [472, 294],
      [412, 296],
    ];
    ctx.strokeStyle = 'rgba(232, 240, 252, 0.88)';
    ctx.lineWidth = 4.5;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    trackPts.forEach(([tx, ty], i) => (i === 0 ? ctx.moveTo(tx, ty) : ctx.lineTo(tx, ty)));
    ctx.stroke();

    // Hot active sector trace + glowing car position beacon
    ctx.strokeStyle = '#ff3838';
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    for (let i = 4; i <= 8; i++) {
      const [tx, ty] = trackPts[i];
      if (i === 4) ctx.moveTo(tx, ty);
      else ctx.lineTo(tx, ty);
    }
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(608, 122, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ff3838';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.font = '600 15px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(220, 232, 248, 0.72)';
    ctx.fillText('NÜRBURGRING NORDSCHLEIFE · 20.8 KM', 515, 344);

    // --- RIGHT PANEL: LIVE G-FORCE RADAR ---
    const gx = 868;
    const gy = 204;
    for (const rad of [34, 68, 100]) {
      ctx.strokeStyle = rad === 100 ? 'rgba(255, 255, 255, 0.34)' : 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(gx, gy, rad, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.beginPath();
    ctx.moveTo(gx - 106, gy);
    ctx.lineTo(gx + 106, gy);
    ctx.moveTo(gx, gy - 106);
    ctx.lineTo(gx, gy + 106);
    ctx.stroke();

    // Active G-vector dot + subtle crimson peak arc
    ctx.fillStyle = 'rgba(255, 56, 56, 0.24)';
    ctx.beginPath();
    ctx.arc(gx + 42, gy - 26, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff3838';
    ctx.beginPath();
    ctx.arc(gx + 42, gy - 26, 7.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '700 20px "JetBrains Mono", monospace';
    ctx.fillStyle = '#f5f8fc';
    ctx.fillText('1.72 G  MAX', gx, 344);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

/**
 * 1024x288 Crisp Dark-Mode Porsche 992 GT3 RS Flanking Instrument Cluster Displays:
 * Left screen: Oil/Water temp, Oil pressure & Track mode
 * Center region: Clean matte black recess behind the real physical 9,000 RPM analog tach
 * Right screen: Digital 284 KM/H speed, bold red PDK 4 gear, DRS & shift-light strip
 */
function createClusterDigitalTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 288;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#030508';
    ctx.fillRect(0, 0, w, h);

    // --- LEFT DIAL CLUSTER (x: 24..340) ---
    ctx.strokeStyle = 'rgba(235, 242, 255, 0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(178, 152, 98, Math.PI * 0.78, Math.PI * 2.22);
    ctx.stroke();

    ctx.strokeStyle = '#5eb0ff';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(178, 152, 98, Math.PI * 0.78, Math.PI * 1.72);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.font = '700 44px "JetBrains Mono", monospace';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('94°C', 178, 158);
    ctx.font = '600 15px "JetBrains Mono", monospace';
    ctx.fillStyle = '#8cc2ff';
    ctx.fillText('OIL TEMP', 178, 186);
    ctx.fillStyle = 'rgba(230, 238, 250, 0.65)';
    ctx.fillText('H2O 89°C · 4.2 BAR', 178, 224);

    // Shift-light LED strip across top of right screen
    const shiftColors = ['#3ad96a', '#3ad96a', '#3ad96a', '#f2c94c', '#f2c94c', '#ff3b30', '#ff3b30', '#ff3b30'];
    shiftColors.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.roundRect(708 + i * 32, 34, 22, 10, 4);
      ctx.fill();
    });

    // --- RIGHT DIAL CLUSTER (x: 684..1000) ---
    ctx.strokeStyle = 'rgba(235, 242, 255, 0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(844, 158, 98, Math.PI * 0.78, Math.PI * 2.22);
    ctx.stroke();

    ctx.strokeStyle = '#ff3838';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(844, 158, 98, Math.PI * 0.78, Math.PI * 1.94);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.font = '800 54px "JetBrains Mono", monospace';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('284', 844, 162);
    ctx.font = '600 16px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(220, 232, 248, 0.72)';
    ctx.fillText('KM/H · PDK 4', 844, 192);
    ctx.fillStyle = '#ff4646';
    ctx.font = '700 16px "JetBrains Mono", monospace';
    ctx.fillText('TRACK · DRS', 844, 224);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

/**
 * 512x512 Porsche Sport Chrono Dash-Top Lap Stopwatch Face
 */
function createSportChronoDialTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size * 0.5;
  const cy = size * 0.5;

  if (ctx) {
    ctx.fillStyle = '#08090c';
    ctx.fillRect(0, 0, size, size);

    // Subtle dark satin dial ring
    ctx.strokeStyle = 'rgba(235, 240, 248, 0.35)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, 220, 0, Math.PI * 2);
    ctx.stroke();

    // 60 crisp watchmaker indices + red 12 o'clock marker
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const major = i % 5 === 0;
      const r0 = major ? 176 : 196;
      const r1 = 214;
      ctx.strokeStyle = i === 0 ? '#ff3232' : major ? '#f4f7fc' : 'rgba(220, 228, 240, 0.48)';
      ctx.lineWidth = i === 0 ? 8 : major ? 5 : 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.stroke();
    }

    // Red motorsport stopwatch sweep needle
    ctx.strokeStyle = '#ff3030';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 28, cy + 16);
    ctx.lineTo(cx + 148, cy - 86);
    ctx.stroke();

    ctx.fillStyle = '#d8dee8';
    ctx.beginPath();
    ctx.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

export function createProceduralAutomotiveTextures(): ProceduralAutomotiveTextures {
  const metallicFlakeNormal = createMetallicFlakeNormalMap();
  const carbon = createCarbonWeaveMaps();
  const tireRubberNormal = createTireRubberNormalMap();
  const studioFloorRoughness = createStudioFloorRoughnessMap();
  const chassisContactShadow = createChassisContactShadowMap();
  const rotor = createCrossDrilledBrakeRotorMaps();
  const pcmTelemetryScreen = createPcmTelemetryTexture();
  const clusterDigitalScreen = createClusterDigitalTexture();
  const sportChronoDial = createSportChronoDialTexture();

  return {
    metallicFlakeNormal,
    carbonWeaveAlbedo: carbon.albedo,
    carbonWeaveRoughness: carbon.roughness,
    carbonWeaveNormal: carbon.normal,
    tireRubberNormal,
    studioFloorRoughness,
    chassisContactShadow,
    brakeDiscBrushed: rotor.diffuse,
    brakeDiscRoughness: rotor.roughness,
    pcmTelemetryScreen,
    clusterDigitalScreen,
    sportChronoDial,
    dispose: () => {
      metallicFlakeNormal.dispose();
      carbon.albedo.dispose();
      carbon.roughness.dispose();
      carbon.normal.dispose();
      tireRubberNormal.dispose();
      studioFloorRoughness.dispose();
      chassisContactShadow.dispose();
      rotor.diffuse.dispose();
      rotor.roughness.dispose();
      pcmTelemetryScreen.dispose();
      clusterDigitalScreen.dispose();
      sportChronoDial.dispose();
    },
  };
}
