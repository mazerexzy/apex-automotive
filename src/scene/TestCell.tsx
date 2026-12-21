import { useContext, useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as T from 'three';
import { paintSplashState } from '../animations/paintSplashBus';
import { scrollDirector } from '../animations/scrollDirector';
import { assetUrl } from '../config/assetUrl';
import { CellPalette } from './CellPalette';
import { TestFloor } from './TestFloor';

const HALL_RADIUS = 10.6;
const HALL_HEIGHT = 3.78;
const FLUTE_COUNT = 540;
const FLUTE_DEPTH = 0.036;
const BASEBOARD_GAP = 0.055;

/**
 * Builds genuine physical 3D fluted architectural concrete gallery wall geometry:
 * 420 real extruded vertical architectural ribs (inward relief = 4.2cm) rising from
 * a 5.5cm recessed floor-cove shadow gap cleanly up to the ceiling slab at y = 3.70m.
 * Stores exact cylindrical UV + rib depth (aRibDepth) and rib bevel side normal (aRibSide)
 * so Cycles GI, matte concrete micro-grain, and the painted "01" numeral physically
 * wrap across real 3D concrete flutes and recessed shadow valleys.
 */
function createFlutedWallGeometry(): T.BufferGeometry {
  const colsPerFlute = 4; // groove-L, crest-L, crest-R, groove-R
  const totalCols = FLUTE_COUNT * colsPerFlute;
  const vSegs = 2; // bottom, mid, top
  const stride = totalCols + 1;

  const positions = new Float32Array(stride * (vSegs + 1) * 3);
  const normals = new Float32Array(stride * (vSegs + 1) * 3);
  const uvs = new Float32Array(stride * (vSegs + 1) * 2);
  const ribDepth = new Float32Array(stride * (vSegs + 1));
  const ribSide = new Float32Array(stride * (vSegs + 1));

  const subOffsets = [0.0, 0.22, 0.78, 0.96];
  const subRadii = [
    HALL_RADIUS,
    HALL_RADIUS - FLUTE_DEPTH,
    HALL_RADIUS - FLUTE_DEPTH,
    HALL_RADIUS,
  ];
  const subDepth = [0.0, 1.0, 1.0, 0.0];
  const subSide = [-0.72, -0.18, 0.18, 0.72];

  let ptr3 = 0;
  let ptr2 = 0;
  let ptr1 = 0;

  for (let iv = 0; iv <= vSegs; iv++) {
    const v = iv / vSegs;
    const y = BASEBOARD_GAP + v * (HALL_HEIGHT - BASEBOARD_GAP);
    for (let ic = 0; ic <= totalCols; ic++) {
      const fluteIdx = Math.floor(ic / colsPerFlute);
      const sub = ic % colsPerFlute;
      const u = (fluteIdx + subOffsets[sub]) / FLUTE_COUNT;
      const theta = u * Math.PI * 2;
      const r = subRadii[sub];
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);

      positions[ptr3] = r * sinT;
      positions[ptr3 + 1] = y;
      positions[ptr3 + 2] = r * cosT;

      // Inward radial normal tilted cleanly by the rib side bevel
      const tx = cosT;
      const tz = -sinT;
      const sideTilt = subSide[sub] * 0.55;
      let nx = -sinT + tx * sideTilt;
      let nz = -cosT + tz * sideTilt;
      const nl = Math.hypot(nx, nz) || 1;
      nx /= nl;
      nz /= nl;

      normals[ptr3] = nx;
      normals[ptr3 + 1] = 0;
      normals[ptr3 + 2] = nz;
      ptr3 += 3;

      uvs[ptr2] = u;
      uvs[ptr2 + 1] = y / HALL_HEIGHT;
      ptr2 += 2;

      ribDepth[ptr1] = subDepth[sub];
      ribSide[ptr1] = subSide[sub];
      ptr1 += 1;
    }
  }

  const indices: number[] = [];
  for (let iv = 0; iv < vSegs; iv++) {
    for (let ic = 0; ic < totalCols; ic++) {
      const a = iv * stride + ic;
      const b = a + 1;
      const c = (iv + 1) * stride + ic;
      const d = c + 1;
      // Inward-facing winding (visible from showroom interior)
      indices.push(a, c, d, a, d, b);
    }
  }

  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new T.BufferAttribute(normals, 3));
  geo.setAttribute('uv', new T.BufferAttribute(uvs, 2));
  geo.setAttribute('aRibDepth', new T.BufferAttribute(ribDepth, 1));
  geo.setAttribute('aRibSide', new T.BufferAttribute(ribSide, 1));
  geo.setIndex(indices);
  return geo;
}

/**
 * Generates crisp matte architectural bay numeral stencil ("01") painted directly
 * onto the physical 3D concrete fluted ribs (so every vertical shadow groove cuts
 * authentically through the typography).
 */
function createBayStencilTexture(label: string): T.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 512);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 315px "Archivo", "Arial Black", sans-serif';
  ctx.fillText(label, 256, 266);

  const tex = new T.CanvasTexture(canvas);
  tex.colorSpace = T.NoColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Real 3D fluted matte concrete gallery wall textured with Blender 5.1 Cycles
 * multi-bounce GI lightmaps (`hall_wall_neutral_gi.jpg` + `hall_wall_cove_gi.jpg`)
 * + high-res concrete micro-grain + physically integrated "01" matte stencil.
 */
function FlutedGalleryWall({ bay01Angle, bay01Y }: { bay01Angle: number; bay01Y: number }) {
  const palette = useContext(CellPalette);
  const [concrete, rough, wallNeutralGi] = useTexture([
    assetUrl('/hall/concrete_wall_007_Diffuse.jpg'),
    assetUrl('/hall/concrete_wall_007_Rough.jpg'),
    assetUrl('/hall/hall_wall_neutral_gi.jpg'),
  ]);

  const wallGroupRef = useRef<T.Group>(null);
  const stencil01 = useMemo(() => createBayStencilTexture('01'), []);

  const wall = useMemo(() => {
    concrete.wrapS = concrete.wrapT = T.RepeatWrapping;
    rough.wrapS = rough.wrapT = T.RepeatWrapping;
    wallNeutralGi.wrapS = T.RepeatWrapping;
    wallNeutralGi.wrapT = T.ClampToEdgeWrapping;
    wallNeutralGi.colorSpace = T.SRGBColorSpace;

    const geo = createFlutedWallGeometry();
    const mat = new T.ShaderMaterial({
      side: T.FrontSide,
      uniforms: {
        ...palette,
        concrete: { value: concrete },
        rough: { value: rough },
        wallNeutralGi: { value: wallNeutralGi },
        stencil01: { value: stencil01 },
        uBayAngle: { value: bay01Angle },
        uBayY: { value: bay01Y },
        uCoveBright: { value: 1 },
      },
      vertexShader: `
        attribute float aRibDepth;
        attribute float aRibSide;
        varying vec2 vUv;
        varying vec3 vWorld;
        varying float vRibDepth;
        varying float vRibSide;
        void main() {
          vUv = uv;
          vRibDepth = aRibDepth;
          vRibSide = aRibSide;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorld = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 accent;
        uniform sampler2D concrete;
        uniform sampler2D rough;
        uniform sampler2D wallNeutralGi;
        uniform sampler2D stencil01;
        uniform float uBayAngle;
        uniform float uBayY;
        uniform float uCoveBright;
        varying vec2 vUv;
        varying vec3 vWorld;
        varying float vRibDepth;
        varying float vRibSide;

        void main() {
          float y = vWorld.y;
          float angle = atan(vWorld.x, vWorld.z);

          // Real 3D fluted rib depth + quiet understated architectural micro-flute contrast (never loud wooden slats!)
          float flutePhase = vUv.x * ${FLUTE_COUNT.toFixed(1)};
          float fluteAA = 1.0 - smoothstep(0.22, 0.65, fwidth(flutePhase));
          float ribCrevice = mix(0.56, 1.0, smoothstep(0.05, 0.92, vRibDepth));
          float ribBevel = 0.95 + 0.08 * (1.0 - abs(vRibSide));
          float fluteShade = mix(0.82, ribCrevice * ribBevel, fluteAA);

          // Real tactile matte cast-concrete grain & subtle architectural formwork variation
          vec2 texUv1 = vec2(vUv.x * 26.0, vUv.y * 2.4);
          vec2 texUv2 = vec2(vUv.x * 7.5 + 0.31, vUv.y * 0.85 + 0.17);
          float gritFine = texture2D(concrete, texUv1).r;
          float gritMacro = texture2D(concrete, texUv2).r;
          float matteGrain = texture2D(rough, texUv1).r;
          float concreteSurface = 0.72 + 0.24 * mix(gritFine, gritMacro, 0.45) + 0.08 * (matteGrain - 0.5);

          // Hero back-wall relative angle: relAngle > 0 is LEFT ("01"), relAngle < 0 is RIGHT (rear wing)
          float relAngle = atan(sin(angle + 2.526), cos(angle + 2.526));
          float edgeVignette = exp(-relAngle * relAngle * 3.15);

          // 1. Deep moody dark obsidian-charcoal architectural wall (matches reference dark upper flanks & center!)
          vec3 cyclesNeutral = texture2D(wallNeutralGi, vUv).rgb;
          float neutralLum = dot(cyclesNeutral, vec3(0.299, 0.587, 0.114));
          float topCoveSpill = exp(-max(0.0, 3.25 - y) * 1.95) * 0.0075 * exp(-relAngle * relAngle * 2.6);
          float midCharcoal = exp(-pow((y - 1.75) * 0.78, 2.0)) * 0.0048 * exp(-relAngle * relAngle * 2.1);
          vec3 neutralLight = vec3(0.88, 0.90, 0.94) * (neutralLum * 0.105 + topCoveSpill + midCharcoal)
            + vec3(0.0020, 0.0022, 0.0026);

          // 2. Dramatic sculpted asymmetric architectural floor-cove uplight matching reference:
          // - Crisp focused golden base pool low along floor seam under "01" (decays sharply so "01" sits on dark charcoal)
          // - Rich tall golden-amber column rising cleanly behind the rear quarter & wing (right)
          // - Far-left and far-right flanks plunge into deep obsidian charcoal!
          float centerGlow = exp(-relAngle * relAngle * 9.0);
          float leftPool = exp(-pow((relAngle - 0.34) * 5.8, 2.0));
          float rightCol = exp(-pow((relAngle + 0.25) * 5.2, 2.0));

          float leftMask = (0.14 * centerGlow + 0.72 * leftPool) * edgeVignette;
          float rightMask = (0.20 * centerGlow + 1.42 * rightCol) * edgeVignette;

          float lowSeam = exp(-max(0.0, y - 0.055) * 3.85) * (leftMask * 1.02 + rightMask * 0.96);
          float midRight = exp(-max(0.0, y - 0.055) * 1.28) * rightMask;
          float highRight = exp(-max(0.0, y - 0.055) * 0.78) * rightCol * edgeVignette;

          vec3 sceneAccent = accent * uCoveBright;
          vec3 warmCove = sceneAccent * (lowSeam * 1.15 + midRight * 0.58 + highRight * 0.20);

          // Crisp hot recessed architectural baseboard LED line tucked cleanly into the bottom reveal
          float seamHoriz = (0.28 * centerGlow + 0.74 * leftPool + 1.18 * rightCol) * edgeVignette;
          vec3 coveCore = mix(sceneAccent, vec3(1.0, 0.96, 0.88), 0.72)
            * exp(-max(0.0, y - 0.055) * 32.0) * 1.95 * seamHoriz * uCoveBright;

          // 3. Matte architectural "01" stenciled PHYSICALLY onto the 3D concrete ribs
          float targetAngle = uBayAngle - 3.14159265;
          float dAng = atan(sin(angle - targetAngle), cos(angle - targetAngle));
          // Decreasing dAng moves RIGHT across the back wall when viewed from showroom center
          vec2 stUv = vec2(0.5 - dAng / 0.185, (y - uBayY) / 2.42 + 0.5);
          float stencilMask = 0.0;
          if (stUv.x > 0.0 && stUv.x < 1.0 && stUv.y > 0.0 && stUv.y < 1.0) {
            stencilMask = texture2D(stencil01, stUv).r;
          }

          // Matte painted architectural numeral: reads clean light-graphite over deep obsidian flutes
          vec3 wallAlbedo = mix(vec3(1.0), vec3(6.8, 7.0, 7.3), stencilMask * 0.72);

          vec3 color = (neutralLight * wallAlbedo * (0.35 + 0.65 * uCoveBright) + warmCove * mix(1.0, 1.18, stencilMask * 0.25)) * fluteShade * concreteSurface;
          color += coveCore * (0.48 + 0.52 * fluteShade);

          // Deep velvety architectural shadow pocket where upper flutes tuck behind the ceiling soffit
          float topShadow = 1.0 - smoothstep(2.35, 3.55, y) * 0.80;
          color *= topShadow;

          gl_FragColor = vec4(color, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });

    return new T.Mesh(geo, mat);
  }, [concrete, rough, wallNeutralGi, stencil01, palette, bay01Angle, bay01Y]);

  useEffect(() => {
    const mat = wall.material as T.ShaderMaterial;
    mat.uniforms.uBayAngle.value = bay01Angle;
    mat.uniforms.uBayY.value = bay01Y;
  }, [wall, bay01Angle, bay01Y]);

  useFrame(() => {
    const showIntact = scrollDirector.intactStudioAlpha > 0.02;
    if (wallGroupRef.current) wallGroupRef.current.visible = showIntact;
    if (!showIntact) return;
    const mat = wall.material as T.ShaderMaterial;
    mat.uniforms.uCoveBright.value = scrollDirector.coveBrightness;
  });

  useEffect(() => {
    return () => {
      wall.geometry.dispose();
      (wall.material as T.Material).dispose();
      stencil01.dispose();
    };
  }, [wall, stencil01]);

  return (
    <group ref={wallGroupRef} name="fluted-concrete-wall">
      <primitive object={wall} />
      {/* Recessed dark architectural shadow trough behind the 5.5cm baseboard cove reveal */}
      <mesh position-y={0.045}>
        <cylinderGeometry args={[HALL_RADIUS + 0.06, HALL_RADIUS + 0.06, 0.12, 96, 1, true]} />
        <meshBasicMaterial color="#050507" side={T.BackSide} />
      </mesh>
    </group>
  );
}

/**
 * Complete real 3D architectural showroom ceiling system (replaces floating glowing ring):
 * 1. Solid suspended circular architectural ceiling canopy with matte concrete/plaster underside
 *    textured with real Blender 5.1 Cycles multi-bounce indirect cove light (`hall_ceiling_gi.jpg`).
 * 2. Real 3D stepped perimeter bulkhead lip (`LatheGeometry`) housing a flush recessed warm-white
 *    continuous linear LED cove diffuser — never a bare wire floating in empty space.
 * 3. Full upper structural showroom ceiling slab (`y = 3.70m`) connecting out to the 3D fluted wall,
 *    textured with Cycles-baked `hall_outer_ceiling_gi.jpg`.
 * All downward-facing (`FrontSide`) so overhead crane shots in Reveal Act 6 stay 100% unobstructed.
 */
function ArchitecturalCeiling() {
  const rootRef = useRef<T.Group>(null);
  const canopyRef = useRef<T.Group>(null);
  const outerRef = useRef<T.Mesh>(null);
  const { size } = useThree();
  const isPortrait = size.width / Math.max(1, size.height) < 0.85;
  const ringRadius = isPortrait ? 6.2 : 3.6;
  const baseHeight = isPortrait ? 3.55 : 2.4;
  const offsetX = isPortrait ? 0 : 0.2;
  const offsetZ = isPortrait ? 0 : -1.8;

  const [ceilingGi, outerCeilingGi, plasterDiff, plasterRough] = useTexture([
    assetUrl('/hall/hall_ceiling_gi.jpg'),
    assetUrl('/hall/hall_outer_ceiling_gi.jpg'),
    assetUrl('/hall/concrete_wall_007_Diffuse.jpg'),
    assetUrl('/hall/concrete_wall_007_Rough.jpg'),
  ]);

  const assets = useMemo(() => {
    ceilingGi.colorSpace = T.SRGBColorSpace;
    outerCeilingGi.colorSpace = T.SRGBColorSpace;
    plasterDiff.wrapS = plasterDiff.wrapT = T.RepeatWrapping;
    plasterRough.wrapS = plasterRough.wrapT = T.RepeatWrapping;

    // 1. Solid suspended circular canopy underside (faces DOWN toward showroom)
    // Custom disk UVs matching our Cycles bake: u = 0.5 + dx/(2R), v = 0.5 + dz/(2R)
    const canopyGeo = new T.CircleGeometry(ringRadius, 128);
    // Rotate +PI/2 around X makes circle face -Y (downward!), with local +X -> +X, local +Y -> +Z!
    canopyGeo.rotateX(Math.PI / 2);
    const cPos = canopyGeo.attributes.position;
    const cUv = canopyGeo.attributes.uv;
    for (let i = 0; i < cPos.count; i++) {
      const lx = cPos.getX(i);
      const lz = cPos.getZ(i);
      cUv.setXY(i, 0.5 + lx / (2 * ringRadius), 0.5 + lz / (2 * ringRadius));
    }
    cUv.needsUpdate = true;

    const canopyMat = new T.ShaderMaterial({
      side: T.FrontSide,
      uniforms: {
        ceilingGi: { value: ceilingGi },
        plaster: { value: plasterDiff },
        rough: { value: plasterRough },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vLocal;
        void main() {
          vUv = uv;
          vLocal = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D ceilingGi;
        uniform sampler2D plaster;
        uniform sampler2D rough;
        varying vec2 vUv;
        varying vec3 vLocal;

        void main() {
          // Sample real Cycles multi-bounce matte acoustic plaster ceiling GI
          vec3 gi = texture2D(ceilingGi, vUv).rgb;
          vec2 pUv = vLocal.xz * 0.55;
          float grain = texture2D(plaster, pUv).r;
          float micro = texture2D(rough, pUv * 2.1).r;
          float matteTex = 0.8 + 0.2 * grain + 0.06 * (micro - 0.5);

          // Radial distance inside canopy (0 = center, 1 = cove lip)
          float rNorm = clamp(length(vUv - 0.5) * 2.0, 0.0, 1.0);
          // Deep velvety obsidian matte plaster canopy — zero pale grey rim edge next to APEX
          vec3 basePlaster = vec3(0.0011, 0.0012, 0.0015) * matteTex;
          float softRimWash = pow(smoothstep(0.82, 0.98, rNorm), 3.6) * 0.007;
          // Crisp architectural recessed shadow reveal groove directly behind the glowing LED diffuser
          float shadowReveal = 1.0 - smoothstep(0.935, 0.995, rNorm) * 0.85;
          vec3 color = (basePlaster + gi * 0.024 * matteTex + vec3(1.0, 0.97, 0.91) * softRimWash * matteTex) * shadowReveal;

          gl_FragColor = vec4(color, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });

    // 2. Real 3D stepped perimeter architectural bulkhead fascia lip (LatheGeometry around canopy rim)
    const rimPoints = [
      new T.Vector2(ringRadius - 0.035, 0.03),
      new T.Vector2(ringRadius - 0.01, 0.0),
      new T.Vector2(ringRadius + 0.045, 0.0),
      new T.Vector2(ringRadius + 0.06, 0.04),
      new T.Vector2(ringRadius + 0.06, 0.34),
      new T.Vector2(ringRadius - 0.035, 0.34),
    ];
    const fasciaGeo = new T.LatheGeometry(rimPoints, 128);
    const fasciaMat = new T.MeshStandardMaterial({
      color: '#030305',
      roughness: 0.92,
      metalness: 0.04,
    });

    // 3. Flush recessed warm-white architectural linear LED cove diffuser embedded in the canopy lip
    const diffuserGeo = new T.TorusGeometry(ringRadius, 0.0165, 24, 240);
    diffuserGeo.rotateX(Math.PI / 2);
    const diffuserMat = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: {
        uRingColor: { value: new T.Color('#fff5e6') },
        uRingIntensity: { value: 1.0 },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uRingColor;
        uniform float uRingIntensity;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          float ndv = abs(dot(normalize(vNormal), normalize(vViewDir)));
          float alpha = pow(smoothstep(0.05, 0.88, ndv), 1.25);
          vec3 col = uRingColor * (6.1 * uRingIntensity) * alpha;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    // 4. Soft subtle outward/downward architectural cove glow skirt directly beneath the ceiling lip
    const haloGeo = new T.RingGeometry(ringRadius - 0.72, ringRadius + 1.05, 160);
    haloGeo.rotateX(Math.PI / 2);
    const haloMat = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      side: T.FrontSide,
      uniforms: {
        uRadius: { value: ringRadius },
        uRingColor: { value: new T.Color('#fff5e6') },
        uRingIntensity: { value: 1.0 },
      },
      vertexShader: `
        varying vec3 vPos;
        void main() {
          vPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uRadius;
        uniform vec3 uRingColor;
        uniform float uRingIntensity;
        varying vec3 vPos;
        void main() {
          float r = length(vPos.xz);
          float d = abs(r - uRadius);
          float soft = (exp(-d * 4.2) * 0.16 + exp(-d * 1.45) * 0.048) * uRingIntensity;
          vec3 col = uRingColor * soft;
          gl_FragColor = vec4(col, min(1.0, soft));
        }
      `,
    });

    // 5. Real upper structural showroom ceiling slab closing the full 10.6m fluted cylinder at y = 3.70m
    const outerR = HALL_RADIUS + 0.2;
    const outerGeo = new T.CircleGeometry(outerR, 96);
    outerGeo.rotateX(Math.PI / 2);
    const oPos = outerGeo.attributes.position;
    const oUv = outerGeo.attributes.uv;
    for (let i = 0; i < oPos.count; i++) {
      oUv.setXY(i, 0.5 + oPos.getX(i) / (2 * outerR), 0.5 + oPos.getZ(i) / (2 * outerR));
    }
    oUv.needsUpdate = true;

    const outerMat = new T.ShaderMaterial({
      side: T.FrontSide,
      uniforms: {
        outerCeilingGi: { value: outerCeilingGi },
        plaster: { value: plasterDiff },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vWorld;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorld = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform sampler2D outerCeilingGi;
        uniform sampler2D plaster;
        varying vec2 vUv;
        varying vec3 vWorld;
        void main() {
          vec3 gi = texture2D(outerCeilingGi, vUv).rgb;
          float grain = texture2D(plaster, vWorld.xz * 0.35).r;
          vec3 col = (vec3(0.0028, 0.003, 0.0035) + gi * 0.28) * (0.82 + 0.18 * grain);
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });

    return {
      canopyGeo,
      canopyMat,
      fasciaGeo,
      fasciaMat,
      diffuserGeo,
      diffuserMat,
      haloGeo,
      haloMat,
      outerGeo,
      outerMat,
    };
  }, [ringRadius, ceilingGi, outerCeilingGi, plasterDiff, plasterRough]);

  useEffect(() => {
    return () => {
      assets.canopyGeo.dispose();
      assets.canopyMat.dispose();
      assets.fasciaGeo.dispose();
      assets.fasciaMat.dispose();
      assets.diffuserGeo.dispose();
      assets.diffuserMat.dispose();
      assets.haloGeo.dispose();
      assets.haloMat.dispose();
      assets.outerGeo.dispose();
      assets.outerMat.dispose();
    };
  }, [assets]);

  useFrame(() => {
    const showIntact = scrollDirector.intactStudioAlpha > 0.02;
    if (rootRef.current) rootRef.current.visible = showIntact;
    if (!showIntact) return;
    if (canopyRef.current) {
      canopyRef.current.position.y = baseHeight;
    }
    if (outerRef.current) {
      outerRef.current.position.y = HALL_HEIGHT;
    }
    const splashBoost = 1 + paintSplashState.energy * 0.42;
    assets.diffuserMat.uniforms.uRingColor.value
      .copy(scrollDirector.ringColor)
      .lerp(paintSplashState.highlightColor, paintSplashState.energy * 0.35);
    assets.diffuserMat.uniforms.uRingIntensity.value = scrollDirector.ringIntensity * splashBoost;
    assets.haloMat.uniforms.uRingColor.value.copy(assets.diffuserMat.uniforms.uRingColor.value);
    assets.haloMat.uniforms.uRingIntensity.value = scrollDirector.ringIntensity * splashBoost;
  });

  return (
    <group ref={rootRef} name="architectural-showroom-ceiling">
      {/* Suspended circular architectural ceiling canopy + stepped fascia + recessed LED cove */}
      <group ref={canopyRef} position={[offsetX, baseHeight, offsetZ]}>
        <mesh position-y={0.03} geometry={assets.canopyGeo} material={assets.canopyMat} />
        <mesh geometry={assets.fasciaGeo} material={assets.fasciaMat} />
        <mesh position-y={-0.004} geometry={assets.diffuserGeo} material={assets.diffuserMat} />
        <mesh position-y={-0.012} geometry={assets.haloGeo} material={assets.haloMat} />
      </group>

      {/* Upper structural matte concrete ceiling slab closing the full gallery perimeter */}
      <mesh
        ref={outerRef}
        position={[0, HALL_HEIGHT, 0]}
        geometry={assets.outerGeo}
        material={assets.outerMat}
      />
    </group>
  );
}

export function TestCell({
  resolution,
  reduced,
}: {
  resolution: number;
  reduced: boolean;
}) {
  const { size } = useThree();
  const isPortrait = size.width / Math.max(1, size.height) < 0.85;
  const bay01Angle = isPortrait ? 0.86 : 1.145;
  const bay01Y = isPortrait ? 2.66 : 1.84;

  return (
    <group name="APEX architectural gallery">
      <FlutedGalleryWall bay01Angle={bay01Angle} bay01Y={bay01Y} />
      <ArchitecturalCeiling />
      <TestFloor resolution={resolution} reduced={reduced} />
    </group>
  );
}
