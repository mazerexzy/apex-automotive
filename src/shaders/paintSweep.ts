import * as THREE from 'three';
import type { ExplodedViewRig } from '../scene/vehicle/explodedViewSystem';

/**
 * Path-traced hybrid automotive shader injection across all Porsche materials:
 * 1. Consumes 3-channel Blender Cycles Ray-Traced GI packed into COLOR_0:
 *    - R: Macro Studio Multi-Bounce AO (0.85m chassis + floor grounding)
 *    - G: Micro-Cavity Crevice AO (0.14m razor-sharp panel seams, louvers, vents, spoke pockets)
 *    - B: Directional Overhead Sky/Ring Visibility (eliminates false specular leaks inside dark cavities)
 * 2. Jimenez Physically Based Multi-Bounce Diffuse AO (colored indirect energy conservation
 *    so Chalk curves stay silky and clean instead of muddy dark grey).
 * 3. Real-Time Path-Traced Floor-to-Body Indirect Radiosity Bounce.
 * 4. Smooth 1D world-space paint sweep wave on finish switch + laser height scan on assembly.
 * 5. Localized Motorsport Engineering Hover Shaders:
 *    - Photorealistic blackbody Nürburgring thermal PCCB brake rotor glow (`Material_Disc_Static`)
 *      with radial swept-band ramp, cool dark center bell, cross-drilled spiral cooling holes & pad grooves
 *    - Per-corner warm molten-orange bounce onto adjacent red monobloc caliper, rim inner barrel & tire
 *    - Subtle titanium exhaust thermal heat-tint iridescence on DRS/engine hover
 *    - Clean silk-softbox clearcoat glaze tracking pointer across Chalk paint & Weissach carbon
 */
export function attachPaintSweep(
  rig: ExplodedViewRig,
  accentUniform?: { value: THREE.Color }
) {
  const edge = { value: -4 };
  const splashProgress = { value: 1.0 };
  const splashActive = { value: 0.0 };
  const splashOrigin = { value: new THREE.Vector3(0.56, 0.58, 1.48) };
  const oldColor = { value: new THREE.Color('#c2c1b9') };
  const oldFlopHighlight = { value: new THREE.Color('#e4e3db') };
  const oldFlopShadow = { value: new THREE.Color('#5b5d5a') };
  const flopHighlight = { value: new THREE.Color('#e4e3db') };
  const flopShadow = { value: new THREE.Color('#5b5d5a') };
  const flakeSparkle = { value: 0.08 };
  const scan = { value: -8 };
  const aoStrength = { value: 1.0 };
  const hoverPos = { value: new THREE.Vector3(0.45, 0.75, 1.15) };
  const hoverEnergy = { value: 0.0 };
  const hoverSweep = { value: 1.5 };
  const hoverTime = { value: 0.0 };
  const wheelHeat = { value: new THREE.Vector4(0, 0, 0, 0) };
  const discCenters = {
    value: [
      new THREE.Vector3(0.76, 0.31, 1.17),
      new THREE.Vector3(-0.76, 0.31, 1.17),
      new THREE.Vector3(0.76, 0.31, -1.28),
      new THREE.Vector3(-0.76, 0.31, -1.28),
    ],
  };
  const discRadii = { value: new THREE.Vector4(0.205, 0.205, 0.195, 0.195) };
  const hoodHover = { value: 0.0 };
  const drsHeat = { value: 0.0 };
  const focusZone = { value: 0.0 };
  const focusIntensity = { value: 0.0 };
  const focusSweep = { value: 1.5 };
  const carInvMatrix = { value: new THREE.Matrix4() };
  const accent = accentUniform ?? { value: new THREE.Color('#e0a25e') };

  const samples = 256;
  const strip = new Uint16Array(samples * 4);
  const previous = new THREE.DataTexture(strip, samples, 1, THREE.RGBAFormat, THREE.HalfFloatType);
  previous.minFilter = previous.magFilter = THREE.LinearFilter;
  previous.needsUpdate = true;
  const pigment = new THREE.Color();
  const { toHalfFloat, fromHalfFloat } = THREE.DataUtils;

  for (const record of rig.materialRecords) {
    const { material, isOpticalEmissive, subsystemId } = record;
    const isPaint = material.name === 'Material_Chassis_Paint';
    const isGlass =
      material.name.includes('Glass') ||
      material.name.includes('Taillight_Housing') ||
      material.transparent;
    const isBrakeDisc = material.name === 'Material_Disc_Static';
    const isCaliper = material.name === 'Material_Caliper_Dynamic';
    const isBrakeHardware = isBrakeDisc || isCaliper;
    const isRim =
      material.name === 'Material_Rim_Primary' ||
      material.name === 'Material_Rim_Centerlock';
    const isWeissach = material.name === 'Material_Exterior_Weissach_Dynamic';
    const isLowerAero = material.name === 'Material_Exterior_LowerAero_Dynamic';
    const isTire = material.name === 'Material_Tire_Static';
    const isExhaust = material.name === 'Material_Exterior_ExhaustTips_Dynamic';
    const isHeadlightLed = material.name === 'Material_Headlight_Emissive';
    const applyCyclesGi = !isOpticalEmissive && !isGlass;

    // Exact semantic subsystem tags for surgical photographic Chiaroscuro Spotlight Isolation!
    const isSubWheels = subsystemId === 'wheels-pccb';
    const isSubAero = subsystemId === 'aerodynamics';
    const isSubBody = subsystemId === 'weissach-body';
    const isSubPowertrain = subsystemId === 'powertrain' || isExhaust;
    const subTag = isSubWheels ? 'sw' : isSubAero ? 'sa' : isSubBody ? 'sb' : isSubPowertrain ? 'sp' : 'sc';

    const aoFloor = isBrakeHardware
      ? 0.86
      : isRim
        ? 0.74
        : isWeissach
          ? 0.44
          : isTire
            ? 0.22
            : isLowerAero
              ? 0.08
              : 0.14;
    const microWeight = isBrakeHardware
      ? 0.18
      : isRim
        ? 0.34
        : isLowerAero
          ? 0.92
          : isPaint
            ? 0.86
            : 0.68;
    const skySpecWeight = isBrakeHardware
      ? 0.16
      : isRim
        ? 0.32
        : isLowerAero
          ? 0.88
          : isWeissach
            ? 0.56
            : 0.78;
    const bounceWeight = isPaint ? 1.0 : isLowerAero ? 0.22 : isWeissach ? 0.35 : 0.0;

    const isHoverReactive = isPaint || isWeissach;
    const needsWheelThermal = isBrakeDisc || isCaliper || isRim || isTire;
    const giTag = isBrakeDisc
      ? 'giDisc'
      : isCaliper
        ? 'giCal'
        : isRim
          ? 'giRim'
          : isExhaust
            ? 'giExh'
            : isLowerAero
              ? 'giAero'
              : isWeissach
                ? 'giWss'
                : isTire
                  ? 'giT'
                  : 'giB';

    material.customProgramCacheKey = () =>
      `apex-pt-v14-${isPaint ? 'paint' : isHeadlightLed ? 'pdls' : 'std'}-${applyCyclesGi ? giTag : 'nogi'}-${subTag}${isHoverReactive ? '-hov' : ''}`;

    material.onBeforeCompile = (shader) => {
      shader.uniforms.uScan = scan;
      if (isPaint) {
        shader.uniforms.uPaintEdge = edge;
        shader.uniforms.uOldPaint = { value: previous };
        shader.uniforms.uSplashProgress = splashProgress;
        shader.uniforms.uSplashActive = splashActive;
        shader.uniforms.uSplashOrigin = splashOrigin;
        shader.uniforms.uOldColor = oldColor;
        shader.uniforms.uOldFlopHighlight = oldFlopHighlight;
        shader.uniforms.uOldFlopShadow = oldFlopShadow;
        shader.uniforms.uFlopHighlight = flopHighlight;
        shader.uniforms.uFlopShadow = flopShadow;
        shader.uniforms.uFlakeSparkle = flakeSparkle;
      }
      if (applyCyclesGi) {
        shader.uniforms.uAoStrength = aoStrength;
        shader.uniforms.uAccent = accent;
        shader.uniforms.uHoverTime = hoverTime;
        shader.uniforms.uFocusZone = focusZone;
        shader.uniforms.uFocusIntensity = focusIntensity;
        shader.uniforms.uFocusSweep = focusSweep;
        shader.uniforms.uCarInvMatrix = carInvMatrix;
      }
      if (isHoverReactive) {
        shader.uniforms.uHoverPos = hoverPos;
        shader.uniforms.uHoverEnergy = hoverEnergy;
        shader.uniforms.uHoverSweep = hoverSweep;
        shader.uniforms.uHoodHover = hoodHover;
      }
      if (needsWheelThermal) {
        shader.uniforms.uWheelHeat = wheelHeat;
        shader.uniforms.uDiscCenters = discCenters;
        shader.uniforms.uDiscRadii = discRadii;
      }
      if (isExhaust) {
        shader.uniforms.uDrsHeat = drsHeat;
      }

      const vertDecls = [
        'varying float vHeight;',
        isPaint ? 'varying float vPanel;' : '',
        isHeadlightLed
          ? `#ifndef USE_COLOR
  attribute vec4 color;
#endif
varying vec3 vPdlsWeight;`
          : '',
        applyCyclesGi
          ? `#ifndef USE_COLOR
  attribute vec4 color;
#endif
varying vec3 vCyclesGi;
varying vec3 vApexWorldNormal;
varying vec3 vApexWorldPos;`
          : '',
      ]
        .filter(Boolean)
        .join('\n');

      const vertBody = [
        '#include <project_vertex>',
        'vec3 apexWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;',
        'vHeight = apexWorldPos.y;',
        isPaint ? 'vPanel = apexWorldPos.z + 0.36 * apexWorldPos.y;' : '',
        isHeadlightLed ? 'vPdlsWeight = color.rgb;' : '',
        applyCyclesGi
          ? `vCyclesGi = color.rgb;
vApexWorldPos = apexWorldPos;
vApexWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`
          : '',
      ]
        .filter(Boolean)
        .join('\n');

      shader.vertexShader = `${vertDecls}\n${shader.vertexShader.replace(
        '#include <project_vertex>',
        vertBody
      )}`;

      const fragDecls = [
        'varying float vHeight;',
        'uniform float uScan;',
        isPaint
          ? `varying float vPanel;
uniform float uPaintEdge;
uniform sampler2D uOldPaint;
uniform float uSplashProgress;
uniform float uSplashActive;
uniform vec3 uSplashOrigin;
uniform vec3 uOldColor;
uniform vec3 uOldFlopHighlight;
uniform vec3 uOldFlopShadow;
uniform vec3 uFlopHighlight;
uniform vec3 uFlopShadow;
uniform float uFlakeSparkle;

float apexPaintHash3(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}

float apexPaintNoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = apexPaintHash3(i);
  float n100 = apexPaintHash3(i + vec3(1.0, 0.0, 0.0));
  float n010 = apexPaintHash3(i + vec3(0.0, 1.0, 0.0));
  float n110 = apexPaintHash3(i + vec3(1.0, 1.0, 0.0));
  float n001 = apexPaintHash3(i + vec3(0.0, 0.0, 1.0));
  float n101 = apexPaintHash3(i + vec3(1.0, 0.0, 1.0));
  float n011 = apexPaintHash3(i + vec3(0.0, 1.0, 1.0));
  float n111 = apexPaintHash3(i + vec3(1.0, 1.0, 1.0));
  return mix(
    mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
    mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
    f.z
  );
}`
          : '',
        isHeadlightLed ? 'varying vec3 vPdlsWeight;' : '',
        applyCyclesGi
          ? `varying vec3 vCyclesGi;
varying vec3 vApexWorldNormal;
varying vec3 vApexWorldPos;
uniform float uAoStrength;
uniform vec3 uAccent;
uniform float uHoverTime;
uniform float uFocusZone;
uniform float uFocusIntensity;
uniform float uFocusSweep;
uniform mat4 uCarInvMatrix;
${
  isHoverReactive
    ? `uniform vec3 uHoverPos;
uniform float uHoverEnergy;
uniform float uHoverSweep;
uniform float uHoodHover;`
    : ''
}
${
  needsWheelThermal
    ? `uniform vec4 uWheelHeat;
uniform vec3 uDiscCenters[4];
uniform vec4 uDiscRadii;`
    : ''
}
${isExhaust ? 'uniform float uDrsHeat;' : ''}

// Jimenez Multi-Bounce Path-Traced Diffuse AO: preserves chromatic luminosity on light paint curves
vec3 apexMultiBounceAO(float ao, vec3 albedo) {
  vec3 a = 2.0404 * albedo - 0.3324;
  vec3 b = -4.7951 * albedo + 0.6417;
  vec3 c = 2.7552 * albedo + 0.6903;
  return max(vec3(ao), ((ao * a + b) * ao + c) * ao);
}
${
  isBrakeDisc
    ? `float pccbHash2(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}
float pccbNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(pccbHash2(i), pccbHash2(i + vec2(1.0, 0.0)), f.x),
    mix(pccbHash2(i + vec2(0.0, 1.0)), pccbHash2(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}`
    : ''
}`
          : '',
      ]
        .filter(Boolean)
        .join('\n');

      let frag = `${fragDecls}\n${shader.fragmentShader}`;

      if (isHeadlightLed) {
        frag = frag.replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
          totalEmissiveRadiance *= vPdlsWeight;`
        );
      }

      if (isPaint) {
        frag = frag.replace(
          '#include <map_fragment>',
          `// 1. Authentic 3-Tone Porsche Metallic Flop (facing brilliance -> core -> deep grazing lacquer)
          vec3 pWn = normalize(vApexWorldNormal);
          vec3 pView = normalize(cameraPosition - vApexWorldPos);
          float pNdv = clamp(dot(pWn, pView), 0.0, 1.0);
          float flopBright = smoothstep(0.42, 0.94, pNdv);
          float flopDeep = pow(max(0.0, 1.0 - pNdv), 2.15);

          vec3 newPigment = mix(diffuseColor.rgb, uFlopHighlight, flopBright * 0.42);
          newPigment = mix(newPigment, uFlopShadow, flopDeep * 0.56);

          float splashCrestMask = 0.0;
          float splashWetWake = 0.0;
          if (uSplashActive > 0.002 && uSplashProgress < 0.999) {
            vec3 oldPigment = mix(uOldColor, uOldFlopHighlight, flopBright * 0.42);
            oldPigment = mix(oldPigment, uOldFlopShadow, flopDeep * 0.56);

            // Explosive 3D turbulent organic liquid splash front expanding from front fender crest!
            vec3 pRel = vApexWorldPos - uSplashOrigin;
            float rSplash = length(pRel * vec3(1.08, 1.24, 0.86));
            float nMacro = apexPaintNoise3(vApexWorldPos * 2.35 + vec3(0.0, uSplashProgress * 1.1, -uSplashProgress * 1.6));
            float nFine  = apexPaintNoise3(vApexWorldPos * 6.4 - vec3(uSplashProgress * 1.8, 0.0, 0.0));
            float liquidFingers = (nMacro - 0.5) * 0.62 + (nFine - 0.5) * 0.24;

            float frontR = mix(-0.28, 5.25, smoothstep(0.0, 0.84, uSplashProgress));
            float band = frontR - (rSplash + liquidFingers);

            // Organic pre-splash splatter droplets racing slightly ahead of the liquid front!
            float aheadZone = smoothstep(-0.46, -0.10, band) * (1.0 - smoothstep(-0.08, 0.04, band));
            float dropField = apexPaintNoise3(vApexWorldPos * 16.5 + vec3(2.3, 4.1, 1.7));
            float leadBeads = smoothstep(0.68, 0.84, dropField) * aheadZone;

            float coatMask = clamp(max(smoothstep(-0.14, 0.10, band), leadBeads), 0.0, 1.0);
            diffuseColor.rgb = mix(oldPigment, newPigment, coatMask);

            // Razor-crisp wet liquid meniscus crest + freshly poured glossy lacquer wake (ZERO milky washout!)
            float envFade = 1.0 - smoothstep(0.76, 0.98, uSplashProgress);
            float crestNorm = band / 0.038;
            splashCrestMask = (exp(-(crestNorm * crestNorm)) + leadBeads * 0.45) * envFade;
            splashWetWake = smoothstep(-0.04, 0.14, band) * exp(-max(0.0, band) * 1.65) * envFade;
          } else {
            diffuseColor.rgb = newPigment;
          }
          #include <map_fragment>`
        );
      }

      if (applyCyclesGi) {
        const thermalEmitBlock = isBrakeDisc
          ? `
          // 5. Photorealistic Nürburgring Blackbody Thermal PCCB Carbon-Ceramic Brake Rotor Glow!
          vec3 pccbThermalEmit = vec3(0.0);
          float maxWH = max(max(uWheelHeat.x, uWheelHeat.y), max(uWheelHeat.z, uWheelHeat.w));
          if (maxWH > 0.002) {
            float d0 = dot(vApexWorldPos - uDiscCenters[0], vApexWorldPos - uDiscCenters[0]);
            float d1 = dot(vApexWorldPos - uDiscCenters[1], vApexWorldPos - uDiscCenters[1]);
            float d2 = dot(vApexWorldPos - uDiscCenters[2], vApexWorldPos - uDiscCenters[2]);
            float d3 = dot(vApexWorldPos - uDiscCenters[3], vApexWorldPos - uDiscCenters[3]);

            vec3 discCenter = uDiscCenters[0];
            float discRad = uDiscRadii.x;
            float cornerHeat = uWheelHeat.x;
            float bestD = d0;
            if (d1 < bestD) { bestD = d1; discCenter = uDiscCenters[1]; discRad = uDiscRadii.y; cornerHeat = uWheelHeat.y; }
            if (d2 < bestD) { bestD = d2; discCenter = uDiscCenters[2]; discRad = uDiscRadii.z; cornerHeat = uWheelHeat.z; }
            if (d3 < bestD) { bestD = d3; discCenter = uDiscCenters[3]; discRad = uDiscRadii.w; cornerHeat = uWheelHeat.w; }

            if (cornerHeat > 0.002) {
              vec2 dYZ = vApexWorldPos.yz - discCenter.yz;
              float rNorm = length(dYZ) / max(0.08, discRad);
              float ang = atan(dYZ.y, dYZ.x);

              // Cool dark titanium center bell (rNorm < 0.50); blazing swept carbon-ceramic friction band (0.55..0.97)
              float innerBellFade = smoothstep(0.47, 0.59, rNorm);
              float outerRimCool = 1.0 - smoothstep(0.92, 1.03, rNorm) * 0.32;
              float corePeakBand = exp(-pow((rNorm - 0.76) / 0.165, 2.0));

              // Real Porsche cross-drilled curved 4-hole spiral cooling clusters (18 sectors around rotor!)
              float spiralAng = ang + rNorm * 0.62;
              float sectorCoord = fract((spiralAng / 6.2831853 + 1.0) * 18.0) - 0.5;
              float ringCoord = fract(clamp((rNorm - 0.54) / 0.40, 0.0, 0.999) * 4.0) - 0.5;
              float holeDist = length(vec2(sectorCoord * 1.18, ringCoord * 1.05));
              float drillHole = 1.0 - smoothstep(0.16, 0.24, holeDist);
              float holeRimSuperheat = (1.0 - smoothstep(0.21, 0.34, holeDist)) * (1.0 - drillHole);

              // Fine concentric carbon-ceramic pad scoring grooves + organic ceramic mineral heat mottle
              float grooves = 0.88 + 0.12 * sin(rNorm * 135.0 + pccbNoise(vec2(rNorm * 22.0, ang * 4.0)) * 2.4);
              float mottle = 0.84 + 0.26 * pccbNoise(dYZ * 26.0 + vec2(uHoverTime * 0.18, -uHoverTime * 0.12));
              // Slight pad-wake thermal hotspot sweeping clockwise out of caliper contact zone
              float caliperWake = 0.88 + 0.16 * cos(ang - 0.55);
              float thermalShimmer = 0.96 + 0.04 * sin(uHoverTime * 5.2 + rNorm * 16.0);

              float localTemp = cornerHeat * innerBellFade * outerRimCool * (0.64 + 0.46 * corePeakBand) * grooves * mottle * caliperWake;
              localTemp = clamp(localTemp + holeRimSuperheat * cornerHeat * innerBellFade * 0.14, 0.0, 1.18);

              // Physically grounded Nürburgring blackbody ramp: deep iron-cherry -> fiery crimson -> molten orange-amber
              // Darken cool bright-metallic rotor reflection across the heated band first so AgX renders true rich incandescent red-orange!
              vec3 darkCherry  = vec3(0.58, 0.014, 0.001);
              vec3 trackRed    = vec3(2.28, 0.095, 0.004);
              vec3 moltenAmber = vec3(3.65, 0.44, 0.022);

              vec3 blackbody = mix(vec3(0.0), darkCherry, smoothstep(0.02, 0.34, localTemp));
              blackbody = mix(blackbody, trackRed, smoothstep(0.28, 0.68, localTemp));
              blackbody = mix(blackbody, moltenAmber, smoothstep(0.62, 1.08, localTemp));

              // Punch crisp jet-black cross-drilled cooling channels straight through the glowing ceramic face!
              float holeMask = mix(1.0, 0.06, drillHole * innerBellFade);
              pccbThermalEmit = blackbody * holeMask * thermalShimmer;

              // Suppress cold grey metallic specular across incandescent band + deepen cross-drilled cooling holes
              float bandSuppress = mix(1.0, 0.14, cornerHeat * innerBellFade);
              outgoingLight *= bandSuppress * mix(1.0, 0.24, drillHole * innerBellFade * cornerHeat);
            }
          }`
          : isCaliper || isRim || isTire
            ? `
          // 5. Restrained per-corner warm molten-orange bounce strictly on inward rotor-facing faces!
          //    Keeps outer forged magnesium spokes crisp metallic gunmetal just like the concept render.
          float maxWH = max(max(uWheelHeat.x, uWheelHeat.y), max(uWheelHeat.z, uWheelHeat.w));
          if (maxWH > 0.002) {
            float d0 = length(vApexWorldPos - uDiscCenters[0]);
            float d1 = length(vApexWorldPos - uDiscCenters[1]);
            float d2 = length(vApexWorldPos - uDiscCenters[2]);
            float d3 = length(vApexWorldPos - uDiscCenters[3]);

            vec3 nearCenter = uDiscCenters[0];
            float nearDist = d0;
            float nearHeat = uWheelHeat.x;
            if (d1 < nearDist) { nearDist = d1; nearCenter = uDiscCenters[1]; nearHeat = uWheelHeat.y; }
            if (d2 < nearDist) { nearDist = d2; nearCenter = uDiscCenters[2]; nearHeat = uWheelHeat.z; }
            if (d3 < nearDist) { nearDist = d3; nearCenter = uDiscCenters[3]; nearHeat = uWheelHeat.w; }

            if (nearHeat > 0.002 && nearDist < 0.66) {
              vec3 toRotor = normalize(nearCenter - vApexWorldPos);
              vec3 wnThermal = normalize(vApexWorldNormal);
              float faceRotor = ${isCaliper ? 'saturate(dot(wnThermal, toRotor) * 0.65 + 0.35)' : 'smoothstep(0.18, 0.92, dot(wnThermal, toRotor))'};
              float radAtten = exp(-nearDist * nearDist * ${isCaliper ? '9.5' : isRim ? '8.5' : '7.5'}) * nearHeat;
              vec3 moltenBounce = vec3(1.55, 0.26, 0.028);
              reflectedLight.directDiffuse += diffuseColor.rgb * moltenBounce * faceRotor * radAtten * ${isCaliper ? '0.46' : isRim ? '0.12' : '0.09'};
              reflectedLight.directSpecular += moltenBounce * faceRotor * radAtten * ${isCaliper ? '0.28' : isRim ? '0.10' : '0.04'};
            }
          }`
            : isExhaust
              ? `
          // 5. Authentic Titanium Exhaust Thermal Bluing / Violet-Gold Heat-Tint Iridescence on DRS/Engine Hover
          if (uDrsHeat > 0.002) {
            vec3 exWn = normalize(vApexWorldNormal);
            vec3 exView = normalize(cameraPosition - vApexWorldPos);
            float exFr = pow(1.0 - saturate(dot(exWn, exView)), 2.2);
            vec3 tiHeatTint = mix(vec3(0.88, 0.42, 0.14), vec3(0.28, 0.34, 0.96), smoothstep(0.18, 0.78, exFr));
            reflectedLight.directSpecular += tiHeatTint * (0.28 + 0.55 * exFr) * uDrsHeat;
            reflectedLight.directDiffuse += vec3(0.95, 0.24, 0.04) * 0.16 * uDrsHeat;
          }`
              : '';

        frag = frag.replace(
          '#include <aomap_fragment>',
          `#include <aomap_fragment>
          {
            // Unpack 3-channel Blender Cycles Path-Traced GI:
            // x = Macro Studio AO (0.85m), y = Micro-Cavity Crevice AO (0.14m), z = Overhead Sky Visibility
            float macroRaw = smoothstep(0.02, 0.84, vCyclesGi.x);
            float microRaw = smoothstep(0.04, 0.78, vCyclesGi.y);
            float skyRaw   = smoothstep(0.03, 0.82, vCyclesGi.z);

            float macroOcc = mix(1.0, mix(${aoFloor.toFixed(2)}, 1.0, macroRaw), uAoStrength);
            float microOcc = mix(1.0, mix(0.28, 1.0, microRaw), uAoStrength * ${microWeight.toFixed(2)});
            float skyOcc   = mix(1.0, mix(${Math.min(0.86, aoFloor + 0.06).toFixed(2)}, 1.0, skyRaw), uAoStrength * ${skySpecWeight.toFixed(2)});

            float combinedOcc = macroOcc * microOcc;

            // 1. Multi-Bounce Path-Traced Indirect Diffuse
            vec3 multiBounce = apexMultiBounceAO(macroOcc, diffuseColor.rgb) * microOcc;
            reflectedLight.indirectDiffuse *= multiBounce;

            // 2. Directional Overhead Specular & Clearcoat Occlusion
            #if defined( USE_CLEARCOAT )
              clearcoatSpecularIndirect *= mix(1.0, skyOcc * microOcc, ${skySpecWeight.toFixed(2)});
            #endif
            #if defined( USE_ENVMAP ) && defined( STANDARD )
              float bakedDotNV = saturate( dot( geometryNormal, geometryViewDir ) );
              float specOcc = computeSpecularOcclusion( bakedDotNV, combinedOcc, material.roughness );
              reflectedLight.indirectSpecular *= mix(1.0, specOcc * skyOcc, ${skySpecWeight.toFixed(2)});
            #endif

            // 3. Real-Time Path-Traced Floor-to-Body Indirect Radiosity Bounce
            float bounceW = ${bounceWeight.toFixed(2)} * uAoStrength;
            if (bounceW > 0.01) {
              vec3 wn = normalize(vApexWorldNormal);
              float downFace = saturate(-wn.y * 0.78 + 0.24);
              float nearFloor = exp(-max(0.0, vHeight) * 2.35);
              float rearBias = smoothstep(0.85, -1.65, vApexWorldPos.z);
              vec3 floorBounceCol = mix(vec3(0.038, 0.040, 0.044), uAccent * 0.085, 0.16 + 0.36 * rearBias);
              reflectedLight.indirectDiffuse += diffuseColor.rgb * floorBounceCol * downFace * nearFloor * macroOcc * bounceW;
            }
            ${
              isHoverReactive
                ? `
            // 4. Pure Automotive Studio Hover Awakening + Crisp Titanium Lip Catch near Lifted Weissach Hood
            if (uHoverEnergy > 0.002 || uHoverSweep < 1.32 || uHoodHover > 0.002) {
              vec3 hWn = normalize(vApexWorldNormal);
              vec3 hView = normalize(cameraPosition - vApexWorldPos);
              float hNdv = saturate(dot(hWn, hView));
              float hFresnel = pow(1.0 - hNdv, 3.0);

              float hDist = length(vApexWorldPos - uHoverPos);
              float hSoftPool = exp(-hDist * hDist * 0.85) * uHoverEnergy;
              vec3 wandPos = uHoverPos + hView * 1.45 + vec3(0.0, 1.25, 0.0);
              vec3 wandL = normalize(wandPos - vApexWorldPos);
              vec3 wandH = normalize(wandL + hView);
              float wandBroad = pow(saturate(dot(hWn, wandH)), ${isPaint ? '22.0' : '16.0'});
              float wandSharp = pow(saturate(dot(hWn, wandH)), ${isPaint ? '96.0' : '52.0'});
              vec3 studioTint = mix(vec3(0.98, 0.99, 1.0), uAccent, 0.16);

              reflectedLight.directSpecular += studioTint * (wandBroad * 0.20 * hSoftPool + wandSharp * 0.30 * hSoftPool + hFresnel * (0.09 * uHoverEnergy + 0.13 * hSoftPool)) * macroOcc;
              reflectedLight.indirectDiffuse += diffuseColor.rgb * studioTint * 0.04 * hSoftPool * macroOcc;

              // Subtle cool titanium-white precision specular rim catching front fender/hood bevels when hood lifts
              if (uHoodHover > 0.002 && vApexWorldPos.z > 0.72 && abs(vApexWorldPos.x) < 0.78) {
                float hoodBayProx = exp(-pow((vApexWorldPos.z - 1.56) / 0.62, 2.0)) * smoothstep(0.48, 0.76, vApexWorldPos.y);
                reflectedLight.directSpecular += vec3(0.84, 0.92, 1.0) * hFresnel * hoodBayProx * uHoodHover * 0.34;
              }

              if (uHoverSweep < 1.32) {
                float diagCoord = vApexWorldPos.z + vApexWorldPos.y * 0.65;
                float sweepPos = mix(3.2, -2.4, clamp(uHoverSweep, 0.0, 1.0));
                float sweepEnv = smoothstep(0.0, 0.20, uHoverSweep) * (1.0 - smoothstep(0.75, 1.22, uHoverSweep));
                float sweepBroad = exp(-pow((diagCoord - sweepPos) * 1.35, 2.0)) * sweepEnv;
                reflectedLight.directSpecular += studioTint * sweepBroad * (0.06 + 0.22 * hFresnel) * macroOcc;
              }
            }
            ${
              isPaint
                ? `
            // 4b. Directional Metallic/Mica Micro-Flake Glint + Liquid-Paint Splash Meniscus Specular Crest!
            {
              vec3 flkWn = normalize(vApexWorldNormal);
              vec3 flkView = normalize(cameraPosition - vApexWorldPos);
              float flkFr = pow(max(0.0, 1.0 - saturate(dot(flkWn, flkView))), 2.8);

              if (uFlakeSparkle > 0.01) {
                vec3 flakeCell = floor(vApexWorldPos * 310.0);
                float f1 = apexPaintHash3(flakeCell);
                float f2 = apexPaintHash3(flakeCell + vec3(19.7, 7.3, 41.1));
                vec3 flakeN = normalize(flkWn + (vec3(f1, f2, fract(f1 * 7.3)) - 0.5) * 0.28);
                vec3 keyDir = normalize(vec3(0.24, 0.92, 0.30));
                float glint = pow(saturate(dot(flakeN, normalize(keyDir + flkView))), 42.0);
                float sparkle = smoothstep(0.66, 0.98, f1) * glint * uFlakeSparkle;
                vec3 flakeTint = mix(uFlopHighlight, vec3(1.0), 0.52);
                reflectedLight.directSpecular += flakeTint * sparkle * 0.42 * macroOcc;
              }

              // Rich glossy clearcoat meniscus specular ridge + freshly-poured wet lacquer sheen!
              if (splashCrestMask > 0.002 || splashWetWake > 0.002) {
                vec3 liquidSpecCol = mix(uFlopHighlight * 1.55, vec3(1.0, 0.99, 0.98), 0.36);
                reflectedLight.directSpecular += liquidSpecCol * (splashCrestMask * (0.72 + 1.25 * flkFr) + splashWetWake * (0.22 + 0.48 * flkFr));
                reflectedLight.indirectDiffuse += uFlopHighlight * splashCrestMask * 0.18;
              }
            }`
                : ''
            }`
                : ''
            }
            ${isCaliper || isRim || isTire || isExhaust ? thermalEmitBlock : ''}

            // 6. Photographic Chiaroscuro Spotlight Isolation + Sculpted Studio Rim-Blade Highlight!
            //    Dims non-focused bodywork gracefully into deep obsidian twilight while the active
            //    real Porsche GLB subsystem gleams at 100% with crisp silver-titanium studio edge polish.
            if (uFocusIntensity > 0.005 && uFocusZone > 0.5) {
              vec3 carPos = (uCarInvMatrix * vec4(vApexWorldPos, 1.0)).xyz;
              vec3 fWn = normalize(vApexWorldNormal);
              vec3 fView = normalize(cameraPosition - vApexWorldPos);
              float fNdv = saturate(dot(fWn, fView));
              float fRim = pow(max(0.0, 1.0 - fNdv), 2.85);
              float focusMask = 0.0;
              vec3 rimTint = vec3(0.92, 0.96, 1.0);
              float rimGain = 0.36;

              if (uFocusZone < 1.5) {
                // Zone 1: Weissach CFRP Hood, Front Carbon Splitter & PDLS+ Nose
                float frontHood = ${isSubBody ? 'smoothstep(0.32, 0.72, carPos.z)' : '0.0'};
                float frontNose = smoothstep(1.18, 1.62, carPos.z) * (1.0 - smoothstep(0.72, 0.98, carPos.y));
                focusMask = max(frontHood, frontNose);
                rimTint = vec3(0.92, 0.96, 1.0);
                rimGain = ${isWeissach ? '0.68' : isLowerAero ? '0.45' : '0.32'};
              } else if (uFocusZone < 2.5) {
                // Zone 2: Telescoped Front-Left Forged Wheel, Guards Red Caliper & Blazing 750°C PCCB Rotor
                float isFrontLeftWheel = ${isSubWheels ? 'smoothstep(0.18, 0.42, carPos.x) * smoothstep(0.18, 0.48, carPos.z)' : '0.0'};
                float archLip = (1.0 - smoothstep(0.38, 0.76, length(carPos - vec3(0.84, 0.44, 1.18)))) * 0.45;
                focusMask = max(isFrontLeftWheel, archLip);
                rimTint = ${isCaliper ? 'vec3(1.0, 0.42, 0.16)' : 'vec3(0.94, 0.97, 1.0)'};
                rimGain = ${isRim ? '0.48' : isCaliper ? '0.55' : isTire ? '0.26' : '0.16'};
              } else if (uFocusZone < 3.5) {
                // Zone 3: Active Carbon Swan-Neck DRS Wing & Rear Engine Louver Deck
                float isWingDeck = ${isSubAero ? '1.0' : '0.0'};
                float rearDeckHalo = smoothstep(-1.35, -1.78, carPos.z) * smoothstep(0.66, 0.96, carPos.y) * 0.55;
                focusMask = max(isWingDeck, rearDeckHalo);
                rimTint = vec3(0.94, 0.97, 1.0);
                rimGain = ${isSubAero ? '0.64' : '0.22'};
              } else {
                // Zone 4: 4.0L Flat-Six Brushed Titanium Twin Exhausts, Carbon Diffuser & Molten Engine Louvers
                float isPower = ${isSubPowertrain ? '1.0' : '0.0'};
                float isRearDiffuser = ${isLowerAero ? 'smoothstep(-1.38, -1.86, carPos.z) * (1.0 - smoothstep(0.46, 0.74, carPos.y))' : '0.0'};
                float isEngineDeck = ${isSubAero ? '1.0 - smoothstep(0.86, 1.06, carPos.y)' : '0.0'};
                float tailGlowZone = smoothstep(-1.72, -2.12, carPos.z) * (1.0 - smoothstep(0.68, 0.94, carPos.y)) * 0.48;
                focusMask = max(max(isPower, isRearDiffuser), max(isEngineDeck, tailGlowZone));
                rimTint = ${isExhaust ? 'vec3(1.0, 0.78, 0.48)' : 'vec3(1.0, 0.56, 0.28)'};
                rimGain = ${isExhaust ? '0.88' : isLowerAero ? '0.46' : '0.24'};
              }

              // Chiaroscuro Dimming on non-focused car bodywork (moody obsidian twilight, keeps rich clearcoat depth!)
              float dimT = (1.0 - focusMask) * uFocusIntensity;
              float diffKeep = mix(1.0, 0.36, dimT);
              float specKeep = mix(1.0, 0.56, dimT);
              reflectedLight.directDiffuse *= diffKeep;
              reflectedLight.indirectDiffuse *= diffKeep;
              reflectedLight.directSpecular *= specKeep;
              reflectedLight.indirectSpecular *= specKeep;
              #if defined( USE_CLEARCOAT )
                clearcoatSpecularIndirect *= specKeep;
                clearcoatSpecularDirect *= specKeep;
              #endif

              // Crisp Photographic Studio Rim-Blade & One-Shot Optical Glint strictly on the isolated subsystem!
              if (focusMask > 0.01) {
                float fPow = focusMask * uFocusIntensity;
                float glint = 0.0;
                if (uFocusSweep < 1.32) {
                  float sweepCoord = (carPos.z + carPos.y * 0.65 + carPos.x * 0.45) * 0.25 + 0.5;
                  float sDist = (sweepCoord - clamp(uFocusSweep, 0.0, 1.0)) * 7.5;
                  float sEnv = smoothstep(0.0, 0.16, uFocusSweep) * (1.0 - smoothstep(0.76, 1.24, uFocusSweep));
                  glint = exp(-sDist * sDist) * sEnv * 0.65;
                }
                reflectedLight.directSpecular += rimTint * (fRim * rimGain + glint) * fPow * (0.45 + 0.55 * macroOcc);
                reflectedLight.indirectDiffuse += diffuseColor.rgb * rimTint * 0.08 * fPow * macroOcc;
              }
            }
          }`
        );

        if (isBrakeDisc) {
          frag = frag.replace(
            '#include <opaque_fragment>',
            `{
              ${thermalEmitBlock}
              outgoingLight += pccbThermalEmit;
            }
            float gap = abs(vHeight - uScan);
            outgoingLight += vec3(1.0, 0.043, 0.009) * (6.0 * exp(-gap * 126.0) + 0.36 * exp(-gap * 13.0));
            #include <opaque_fragment>`
          );
        } else {
          frag = frag.replace(
            '#include <opaque_fragment>',
            `float gap = abs(vHeight - uScan);
            outgoingLight += vec3(1.0, 0.043, 0.009) * (6.0 * exp(-gap * 126.0) + 0.36 * exp(-gap * 13.0));
            #include <opaque_fragment>`
          );
        }
      } else {
        frag = frag.replace(
          '#include <opaque_fragment>',
          `float gap = abs(vHeight - uScan);
          outgoingLight += vec3(1.0, 0.043, 0.009) * (6.0 * exp(-gap * 126.0) + 0.36 * exp(-gap * 13.0));
          #include <opaque_fragment>`
        );
      }

      shader.fragmentShader = frag;
    };

    material.needsUpdate = true;
  }

  return {
    scan,
    aoStrength,
    hoverPos,
    hoverEnergy,
    hoverSweep,
    hoverTime,
    wheelHeat,
    discCenters,
    discRadii,
    hoodHover,
    drsHeat,
    focusZone,
    focusIntensity,
    focusSweep,
    carInvMatrix,
    splashProgress,
    splashActive,
    splashOrigin,
    flopHighlight,
    flopShadow,
    flakeSparkle,
    oldColor,
    oldFlopHighlight,
    oldFlopShadow,
    setFinishColors(
      nextHighlight: string,
      nextShadow: string,
      nextSparkle: number
    ) {
      flopHighlight.value.set(nextHighlight);
      flopShadow.value.set(nextShadow);
      flakeSparkle.value = nextSparkle;
    },
    run(
      prevHex: string,
      prevHighlightHex?: string,
      prevShadowHex?: string
    ) {
      oldColor.value.set(prevHex);
      oldFlopHighlight.value.set(prevHighlightHex ?? prevHex);
      oldFlopShadow.value.set(prevShadowHex ?? prevHex);
      splashProgress.value = 0;
      splashActive.value = 1;
      const rgb = pigment.set(prevHex).toArray();
      for (let i = 0; i < samples; i++) {
        const panel = ((i + 0.5) / samples) * 8 - 4;
        const a = THREE.MathUtils.smoothstep(panel - edge.value, -0.21, 0.21);
        for (let channel = 0; channel < 3; channel++) {
          const j = i * 4 + channel;
          strip[j] = toHalfFloat(THREE.MathUtils.lerp(fromHalfFloat(strip[j]), rgb[channel], a));
        }
      }
      previous.needsUpdate = true;
      edge.value = 3.4;
    },
    advance(wave: number) {
      splashProgress.value = wave;
      splashActive.value = wave < 0.999 ? 1 : 0;
      if (edge.value === -4) return;
      const t = THREE.MathUtils.smoothstep(wave, 0, 0.76);
      edge.value = THREE.MathUtils.lerp(3.4, -4, t);
    },
    dispose() {
      previous.dispose();
    },
    stop() {
      edge.value = -4;
      splashProgress.value = 1;
      splashActive.value = 0;
    },
  };
}
