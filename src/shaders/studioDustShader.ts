import * as THREE from 'three';

const DUST_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uPointer;
  uniform vec3 uAccent;
  uniform float uRingY;
  uniform float uIgnition;
  uniform vec3 uShockOrigin;
  uniform float uShockEnergy;
  uniform float uWindPhase;
  uniform float uWindStrength;

  attribute float aScale;
  attribute float aPhase;

  varying vec3 vLightColor;
  varying float vSoftness;

  // Henyey-Greenstein scattering phase function (realistic forward-scattering dust glints!)
  float hgPhase(float cosTheta, float g) {
    float g2 = g * g;
    float denom = max(0.08, 1.0 + g2 - 2.0 * g * cosTheta);
    return (1.0 - g2) / (4.0 * 3.14159265 * pow(denom, 1.5));
  }

  void main() {
    vec3 pos = position;

    // Organic slow thermal convection drift inside the climate-controlled dark studio
    float t = uTime;
    pos.x += sin(t * 0.19 + aPhase) * 0.22 + cos(t * 0.11 + aPhase * 1.7) * 0.10 + uPointer.x * 0.08 * aScale;
    pos.y += sin(t * 0.14 + aPhase * 1.31) * 0.13 + mod(t * 0.018 * (0.6 + 0.5 * aScale) + aPhase, 2.55) * 0.06;
    pos.z += cos(t * 0.16 + aPhase * 0.83) * 0.20 + sin(t * 0.09 + aPhase * 2.1) * 0.08;

    // High-speed Midnight Wind-Tunnel laminar airflow streaming particles smoothly backward (-Z)!
    if (uWindStrength > 0.005) {
      float zFlow = mod(pos.z - uWindPhase * (1.4 + 0.9 * aScale) + 6.0, 12.0) - 6.0;
      pos.z = mix(pos.z, zFlow, smoothstep(0.0, 0.35, uWindStrength));
      pos.y += sin(pos.z * 0.6 + aPhase) * 0.06 * uWindStrength;
    }

    // Acoustic pressure shockwave displacement from heavy falling basalt monoliths!
    if (uShockEnergy > 0.005) {
      vec3 fromHit = pos - uShockOrigin;
      float dHit = max(0.35, length(fromHit));
      float wavePush = uShockEnergy * exp(-dHit * 0.34);
      pos += (fromHit / dHit) * wavePush * 0.38;
      pos.y += wavePush * 0.22 * aScale;
    }

    vec4 worldPos4 = modelMatrix * vec4(pos, 1.0);
    vec3 wp = worldPos4.xyz;
    vec4 mvPosition = viewMatrix * worldPos4;
    float viewDist = max(0.8, -mvPosition.z);

    // Direction from camera to mote for physical forward scattering
    vec3 viewDir = normalize(wp - cameraPosition);

    // =========================================================================
    // 1. OVERHEAD ARCHITECTURAL RECESSED CEILING RING LIGHT SCATTERING
    //    Closest point on 3D circular cove ring (center = (0.20, uRingY, -1.80), r = 3.60)
    // =========================================================================
    vec2 ringCenterXZ = vec2(0.20, -1.80);
    vec2 toMoteXZ = wp.xz - ringCenterXZ;
    float rDistXZ = max(0.001, length(toMoteXZ));
    vec2 closestRingXZ = ringCenterXZ + (toMoteXZ / rDistXZ) * 3.60;
    vec3 ringPos = vec3(closestRingXZ.x, uRingY, closestRingXZ.y);
    vec3 toRing = ringPos - wp;
    float dRing = length(toRing);
    vec3 ringLightDir = -normalize(toRing); // direction light travels toward mote
    // Overhead ring casts light strictly into the tight downward curtain directly under the recessed ring
    float downwardCone = smoothstep(0.06, 0.72, -ringLightDir.y);
    float ringProximity = exp(-abs(rDistXZ - 3.60) * 0.72);
    float ringAtten = (downwardCone * (0.28 + 0.72 * ringProximity)) / (1.0 + dRing * dRing * 0.62);
    // Forward Mie scattering peaks when viewing ray points toward light source (-ringLightDir)
    float ringPhase = 0.24 + 1.10 * hgPhase(dot(viewDir, -ringLightDir), 0.60);
    vec3 ringScatter = vec3(1.0, 0.97, 0.93) * ringAtten * ringPhase * 0.85;

    // Gentle overhead canopy core glow strictly directly above the car
    float insideCanopy = 1.0 - smoothstep(1.8, 3.8, rDistXZ);
    float belowCanopy = smoothstep(uRingY + 0.05, uRingY - 0.38, wp.y) * smoothstep(0.25, 1.15, wp.y);
    ringScatter += vec3(0.95, 0.96, 1.0) * insideCanopy * belowCanopy * 0.12;

    // =========================================================================
    // 2. TWIN ASYMMETRIC FLOOR-WALL COVE LIGHTS (DYNAMICALLY TINTED BY uAccent!)
    // =========================================================================
    vec3 rightCovePos = vec3(-3.3, 0.35, -8.8);
    vec3 toRC = rightCovePos - wp;
    float dRC = length(toRC);
    float rcPhase = 0.25 + 1.20 * hgPhase(dot(viewDir, normalize(toRC)), 0.60);
    float rcHeight = exp(-max(0.0, wp.y - 0.10) * 0.85);
    float rcAtten = rcHeight / (1.0 + dRC * dRC * 0.13);

    vec3 leftCovePos = vec3(-7.6, 0.25, -5.8);
    vec3 toLC = leftCovePos - wp;
    float dLC = length(toLC);
    float lcPhase = 0.25 + 1.00 * hgPhase(dot(viewDir, normalize(toLC)), 0.54);
    float lcHeight = exp(-max(0.0, wp.y - 0.08) * 1.25);
    float lcAtten = lcHeight / (1.0 + dLC * dLC * 0.18);

    vec3 coveScatter = uAccent * (rcAtten * rcPhase * 1.45 + lcAtten * lcPhase * 0.72);

    // =========================================================================
    // 3. PORSCHE PDLS+ HEADLIGHTS & FRONT DRL FORWARD SCATTER CONES
    // =========================================================================
    vec3 hlL = vec3(0.70, 0.76, 1.66);
    vec3 hlR = vec3(-0.70, 0.76, 1.66);
    vec3 hlDir = normalize(vec3(0.0, -0.16, 1.0));

    vec3 dL = wp - hlL;
    float distL = max(0.15, length(dL));
    float alignL = max(0.0, dot(dL / distL, hlDir));
    float beamL = smoothstep(0.35, 0.75, distL) * pow(smoothstep(0.72, 0.99, alignL), 2.4) * exp(-distL * 0.68);

    vec3 dR = wp - hlR;
    float distR = max(0.15, length(dR));
    float alignR = max(0.0, dot(dR / distR, hlDir));
    float beamR = smoothstep(0.35, 0.75, distR) * pow(smoothstep(0.72, 0.99, alignR), 2.4) * exp(-distR * 0.68);

    float hlPhase = 0.28 + 1.25 * hgPhase(dot(viewDir, -hlDir), 0.62);
    vec3 headScatter = vec3(0.92, 0.96, 1.0) * (beamL + beamR) * hlPhase * uIgnition * 1.35;

    // Combine physical irradiance — motes outside light beams stay practically invisible!
    vec3 totalLight = ringScatter + coveScatter + headScatter;

    // Clean car chassis exclusion so dust never flickers directly in front of the black grille or hood
    vec3 carLocal = (wp - vec3(0.0, 0.64, 0.18)) / vec3(1.22, 0.74, 2.55);
    float outsideCar = smoothstep(0.92, 1.32, length(carLocal));

    // Organic asymmetric facet rotation glint (delicate microscopic studio dust sparkle)
    float tumble = 0.42 + 0.58 * pow(0.5 + 0.5 * sin(t * (0.85 + 0.65 * aScale) + aPhase * 3.7), 1.6);
    float heightMask = smoothstep(0.08, 0.34, wp.y) * smoothstep(uRingY + 0.08, uRingY - 0.18, wp.y);
    float distMask = smoothstep(1.6, 3.2, viewDist) * smoothstep(15.5, 9.2, viewDist);

    // Subtle telephoto Depth-of-Field Circle-of-Confusion (focal plane ~ 6.2m around Porsche)
    float coc = clamp(abs(viewDist - 6.2) / 5.4, 0.0, 1.0);
    float dofDim = mix(1.0, 0.36, coc);
    vSoftness = mix(22.0, 7.5, coc);

    vLightColor = totalLight * outsideCar * heightMask * distMask * tumble * dofDim * 0.64;

    // Whisper-fine microscopic specks in focus (1.2..3.2px); soft airy bokeh near camera (max 4.6px)
    float baseSize = (7.8 * aScale + coc * 10.5 * aScale) * uPixelRatio / viewDist;
    gl_PointSize = clamp(baseSize, 1.15, 4.6);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const DUST_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vLightColor;
  varying float vSoftness;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float r2 = dot(uv, uv);
    if (r2 > 0.25) discard;

    // Smooth optical bokeh disc (sharp Gaussian core in focus, soft airy orb out of focus)
    float disc = exp(-r2 * vSoftness);
    vec3 col = vLightColor * disc;
    float lum = max(col.r, max(col.g, col.b));
    if (lum < 0.002) discard;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function createStudioDustMaterial(
  pixelRatio: number,
  accentUniform?: { value: THREE.Color }
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: DUST_VERTEX_SHADER,
    fragmentShader: DUST_FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(2, pixelRatio) },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uAccent: accentUniform ?? { value: new THREE.Color('#e0a25e') },
      uRingY: { value: 2.4 },
      uIgnition: { value: 1.0 },
      uShockOrigin: { value: new THREE.Vector3(-2.0, 0.1, -2.9) },
      uShockEnergy: { value: 0.0 },
      uWindPhase: { value: 0.0 },
      uWindStrength: { value: 0.0 },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false,
  });
}
