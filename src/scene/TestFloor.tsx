import { useContext, useEffect, useMemo } from 'react';
import { useTexture } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { hoverState } from '../animations/hoverBus';
import { scrollDirector } from '../animations/scrollDirector';
import { assetUrl } from '../config/assetUrl';
import { CellPalette } from './CellPalette';
import { pccbFloorGlowState } from './vehicle/PorscheHoverEffects';

/**
 * Dry matte architectural hand-troweled micro-cement concrete showroom floor:
 * - ZERO glossy wet mirror reflection (authentic matte concrete roughness 0.50..0.72)
 * - Real Blender 5.1 Cycles multi-bounce diffuse GI (`hall_floor_neutral_gi.jpg` +
 *   `hall_floor_cove_gi.jpg` dynamically tinted by the active finish accent)
 * - Physically based rough-GGX grazing micro-sheen from the overhead recessed ceiling
 *   cove light, broken up organically by multi-scale troweled concrete mineral grain & normal
 * - Crisp recessed architectural turntable groove (r = 2.52m) cut cleanly into the matte slab
 */
export function TestFloor(_props: { resolution: number; reduced: boolean }) {
  const palette = useContext(CellPalette);
  const [albedo, normalTex, rough, floorNeutralGi, floorCoveGi] = useTexture([
    assetUrl('/hall/concrete_floor_02_Diffuse.jpg'),
    assetUrl('/hall/concrete_floor_02_nor_gl.jpg'),
    assetUrl('/hall/concrete_floor_02_Rough.jpg'),
    assetUrl('/hall/hall_floor_neutral_gi.jpg'),
    assetUrl('/hall/hall_floor_cove_gi.jpg'),
  ]);

  const floor = useMemo(() => {
    for (const tex of [albedo, normalTex, rough]) {
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.anisotropy = 8;
      tex.needsUpdate = true;
    }
    floorNeutralGi.wrapS = floorNeutralGi.wrapT = THREE.ClampToEdgeWrapping;
    floorCoveGi.wrapS = floorCoveGi.wrapT = THREE.ClampToEdgeWrapping;
    floorNeutralGi.colorSpace = THREE.SRGBColorSpace;
    floorCoveGi.colorSpace = THREE.SRGBColorSpace;

    const geo = new THREE.PlaneGeometry(34, 34);
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        ...palette,
        albedo: { value: albedo },
        normalTex: { value: normalTex },
        rough: { value: rough },
        floorNeutralGi: { value: floorNeutralGi },
        floorCoveGi: { value: floorCoveGi },
        uCarHover: { value: 0 },
        uCarAngle: { value: 0.4 },
        uOpticsHover: { value: 0 },
        uWheelGlowPos: { value: new THREE.Vector2(0.88, 1.17) },
        uWheelGlowIntensity: { value: 0 },
        uFloorFracture: { value: 0 },
        uCoveBright: { value: 1 },
      },
      vertexShader: `
        varying vec3 vWorld;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorld = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        varying vec3 vWorld;
        uniform sampler2D albedo;
        uniform sampler2D normalTex;
        uniform sampler2D rough;
        uniform sampler2D floorNeutralGi;
        uniform sampler2D floorCoveGi;
        uniform float wave;
        uniform vec3 accent;
        uniform float uCarHover;
        uniform float uCarAngle;
        uniform float uOpticsHover;
        uniform vec2 uWheelGlowPos;
        uniform float uWheelGlowIntensity;
        uniform float uFloorFracture;
        uniform float uCoveBright;

        float crispLine(float v, float width) {
          float edge = max(0.0016, fwidth(v) * 0.9);
          return 1.0 - smoothstep(width - edge, width + edge, abs(v));
        }

        // GGX normal distribution for authentic dry matte concrete grazing sheen
        float ggxD(float ndh, float alpha) {
          float a2 = alpha * alpha;
          float d = ndh * ndh * (a2 - 1.0) + 1.0;
          return a2 / max(0.0001, 3.14159265 * d * d);
        }

        // Hash micro-mineral concrete pore grain (eliminates smooth plastic CG look)
        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        void main() {
          vec2 p = vWorld.xz;
          float dOrigin = length(p);

          // Expanding sharp angular concrete fracture aperture revealing the wet midnight tarmac underneath!
          float fractureRim = 0.0;
          if (uFloorFracture > 0.002) {
            float ang = atan(p.y, p.x);
            // Multi-octave faceted rocky crack silhouette (sharp broken slab edges, never smooth blobs!)
            float j1 = abs(fract(ang * 2.2 + 0.17) - 0.5) * 1.35;
            float j2 = sin(ang * 11.0 - 0.7) * 0.28 + cos(ang * 23.0 + p.x * 0.75) * 0.16;
            float j3 = (hash21(floor(p * 1.8)) - 0.5) * 0.28;
            float crackRad = uFloorFracture * 14.2 + (j1 + j2 + j3) * (0.52 + uFloorFracture * 0.65);
            float distEdge = dOrigin - crackRad;
            if (distEdge < 0.0) discard;
            fractureRim = exp(-distEdge * 5.5) * smoothstep(0.0, 0.06, uFloorFracture);
          }

          // Turntable groove centered cleanly so front arc frames the car above the Chalk swatches
          vec2 pDeck = p - vec2(0.0, -0.22);
          float dDeck = length(pDeck);

          // 1. Multi-scale hand-troweled matte micro-cement concrete sampling
          vec2 uvFine = p * 0.42;
          vec2 uvMid  = p * 0.145 + vec2(0.37, 0.71);
          vec2 uvCloud = p * 0.048 + vec2(0.19, 0.44);

          float fineDiff = texture2D(albedo, uvFine).r;
          float midDiff  = texture2D(albedo, uvMid).r;
          float cloudDiff = texture2D(albedo, uvCloud).r;

          float fineRough = texture2D(rough, uvFine).r;
          float midRough  = texture2D(rough, uvMid).r;
          float cloudRough = texture2D(rough, uvCloud).r;

          // Tactile fine stone aggregate micro-grain (fades smoothly with distance to avoid shimmer)
          float grainDistFade = 1.0 - smoothstep(5.0, 14.0, length(cameraPosition - vWorld));
          float microPore = (hash21(floor(p * 110.0)) - 0.5) * 0.065 * grainDistFade;

          // Rich organic troweled micro-cement tonal contrast (deep anthracite-charcoal matte clouds)
          float concreteAlbedo = mix(mix(fineDiff, midDiff, 0.46), cloudDiff, 0.36);
          concreteAlbedo = pow(clamp(smoothstep(0.14, 0.90, concreteAlbedo), 0.05, 1.0), 1.38);
          concreteAlbedo = clamp(concreteAlbedo + microPore, 0.04, 1.0);

          // True DRY MATTE / VELVETY SATIN-MATTE micro-cement roughness [0.37 .. 0.65] — ZERO mirror reflection!
          float rawRough = mix(mix(fineRough, midRough, 0.48), cloudRough, 0.34);
          float roughness = mix(0.37, 0.65, clamp(rawRough, 0.0, 1.0));

          // Tactile dry concrete micro-bump normal
          vec2 nFine = (texture2D(normalTex, uvFine).xy - 0.5) * 0.28;
          vec2 nMid  = (texture2D(normalTex, uvMid).xy - 0.5) * 0.18;
          vec3 N = normalize(vec3(nFine.x + nMid.x, 1.0, nFine.y + nMid.y));
          vec3 V = normalize(cameraPosition - vWorld);
          float ndv = max(0.02, dot(N, V));

          // 2. Sample real Blender Cycles multi-bounce GI lightmaps ([-12..+12m] -> [0..1])
          vec2 giUv = clamp((p + 12.0) / 24.0, 0.002, 0.998);
          vec3 cyclesNeutral = texture2D(floorNeutralGi, giUv).rgb;
          vec3 cyclesCove = texture2D(floorCoveGi, giUv).rgb;

          // Deep moody dark charcoal concrete base with natural studio pool under the car
          float centerDiffuse = exp(-0.082 * dOrigin * dOrigin);
          vec3 diffuseBase = vec3(0.011, 0.0116, 0.013) * (0.22 + 0.96 * concreteAlbedo)
            * (0.14 + 0.86 * centerDiffuse);
          vec3 giDiffuse = cyclesNeutral * 0.105 * (0.32 + 0.78 * concreteAlbedo);

          // 3. Physically accurate DRY MATTE-SATIN rough-GGX sheen from overhead ceiling cove
          //    + subtle path-traced diffused light bounce from front Chalk bumper & white DRLs!
          vec3 R = reflect(-V, N);
          float tHit = max(0.01, (2.40 - vWorld.y) / max(0.08, R.y));
          vec2 hitXZ = p + R.xz * tHit;
          vec2 cCenter = vec2(0.20, -1.80);
          vec2 toHit = hitXZ - cCenter;
          float hitDist = max(0.001, length(toHit));
          vec2 closestRingXZ = cCenter + (toHit / hitDist) * 3.60;
          vec3 Lring = normalize(vec3(closestRingXZ.x, 2.40, closestRingXZ.y) - vWorld);
          vec3 Hring = normalize(Lring + V);
          float ndhRing = max(0.0, dot(N, Hring));

          // Rough microfacet GGX lobe tuned for dry honed micro-cement grazing sheen
          float alpha = roughness * roughness;
          float F0 = 0.034;
          float fresnel = F0 + (1.0 - F0) * pow(1.0 - ndv, 3.9);
          float ringSpec = ggxD(ndhRing, max(0.18, alpha)) * fresnel * 0.24;

          // Subtle path-traced diffused bounce directly ahead of front bumper & white DRL LEDs
          // (wide powdery rough-concrete light scatter — zero mirror reflection of wheels or edges!)
          vec3 LdrlL = normalize(vec3(0.68, 0.44, 2.08) - vWorld);
          vec3 LdrlR = normalize(vec3(-0.68, 0.44, 2.08) - vWorld);
          float drlSpecL = ggxD(max(0.0, dot(N, normalize(LdrlL + V))), max(0.24, alpha))
            * exp(-dot(p - vec2(0.72, 2.45), p - vec2(0.72, 2.45)) * 0.34);
          float drlSpecR = ggxD(max(0.0, dot(N, normalize(LdrlR + V))), max(0.24, alpha))
            * exp(-dot(p - vec2(-0.62, 2.45), p - vec2(-0.62, 2.45)) * 0.34);
          float noseBounce = (drlSpecL + drlSpecR * 0.85) * fresnel * (0.28 + 0.18 * uCarHover);

          // Broad soft overhead ceiling dome bounce positioned naturally ahead of the front bumper
          vec3 Ldome = normalize(vec3(-0.28, 2.42, 0.95) - vWorld);
          vec3 Hdome = normalize(Ldome + V);
          float domeSpec = ggxD(max(0.0, dot(N, Hdome)), max(0.28, alpha * 1.12)) * fresnel * 0.16;

          // Modulate sheen by concrete trowel variation so burnished micro-cement clouds catch powdery satin sheen
          float sheenFocus = 0.32 + 0.68 * exp(-0.048 * dOrigin * dOrigin);
          float sheenMask = (0.30 + 0.96 * concreteAlbedo * (1.22 - 0.52 * rawRough)) * sheenFocus;
          vec3 matteSheen = vec3(0.95, 0.95, 0.94) * (ringSpec + domeSpec + noseBounce) * sheenMask;

          // 4. Warm golden diffuse + satin-matte grazing bounce spilling gracefully across the concrete from left & right coves
          float angle = atan(p.x, p.y);
          float relAngle = atan(sin(angle + 2.526), cos(angle + 2.526));
          float leftWarm = exp(-pow((relAngle - 0.34) * 3.8, 2.0));
          float rightWarm = exp(-pow((relAngle + 0.25) * 3.2, 2.0));
          float rearFocus = (0.26 * exp(-relAngle * relAngle * 4.4) + 0.78 * leftWarm + 1.38 * rightWarm)
            * exp(-relAngle * relAngle * 1.15);
          float wallSpill = exp(-max(0.0, 10.6 - dOrigin) * 0.24) * 0.62 * rearFocus;
          // Warm grazing sheen strictly along right rear-flank concrete toward turntable groove (matches reference right floor glow!)
          float rightGraze = exp(-dot(p - vec2(-2.2, -2.6), p - vec2(-2.2, -2.6)) * 0.14) * 0.18 * (0.4 + 0.8 * concreteAlbedo);
          vec3 sceneAccent = accent * uCoveBright;
          vec3 coveBounce = sceneAccent * (wallSpill + rightGraze + dot(cyclesCove, vec3(0.333)) * 0.32)
            * (0.34 + 0.82 * concreteAlbedo);

          vec3 base = diffuseBase * (0.45 + 0.55 * uCoveBright) + giDiffuse * (0.45 + 0.55 * uCoveBright) + matteSheen * (0.55 + 0.45 * uCoveBright) + coveBounce;

          // Subtle moody foreground & side dark vignette so bottom HUD floats over velvety dark honed slate
          float foreVignette = 1.0 - smoothstep(2.65, 5.8, dOrigin) * 0.52;
          base *= foreVignette;

          // 5. Crisp recessed circular architectural turntable expansion groove (r = 2.64m)
          float seamRadius = 2.64;
          float groove = crispLine(dDeck - seamRadius, 0.0115);
          float innerBevel = crispLine(dDeck - (seamRadius - 0.015), 0.0045);
          float outerBevel = crispLine(dDeck - (seamRadius + 0.015), 0.0045);
          base *= 1.0 - groove * 0.95;
          base += vec3(0.085, 0.088, 0.094) * (innerBevel * 0.56 + outerBevel * 0.34) * (0.42 + 0.58 * concreteAlbedo);

          // Recessed turntable LED precision filament awakens subtly right along the hovered arc
          if (uCarHover > 0.002) {
            float deckAng = atan(pDeck.x, pDeck.y);
            float dHoverAng = atan(sin(deckAng - uCarAngle), cos(deckAng - uCarAngle));
            float cursorArc = 0.14 + 0.86 * exp(-dHoverAng * dHoverAng * 2.2);
            vec3 grooveCol = mix(vec3(0.95, 0.96, 1.0), accent * 1.2, 0.44);
            float seamFilament = crispLine(dDeck - seamRadius, 0.0075) * cursorArc * uCarHover;
            float seamSpill = exp(-abs(dDeck - seamRadius) * 9.5) * cursorArc * uCarHover * (0.36 + 0.64 * concreteAlbedo);
            base += grooveCol * (seamFilament * 0.44 + seamSpill * 0.052);
          }

          // PDLS+ Matrix LED forward optical beam pools across dry matte concrete ahead of front splitter
          if (uOpticsHover > 0.002) {
            float fwdZ = max(0.0, p.y - 1.66);
            float spread = 0.36 + fwdZ * 0.36;
            float beamL = exp(-pow((p.x - 0.68 - fwdZ * 0.07) / spread, 2.0));
            float beamR = exp(-pow((p.x + 0.68 + fwdZ * 0.07) / spread, 2.0));
            float alongEnv = smoothstep(0.0, 0.36, fwdZ) * exp(-fwdZ * 0.48);
            float floorPool = (beamL + beamR) * alongEnv * uOpticsHover;
            float opticalSheen = 0.38 + 0.92 * concreteAlbedo * (1.22 - 0.44 * rawRough);
            base += vec3(0.92, 0.96, 1.0) * floorPool * (0.24 + 0.34 * fresnel) * opticalSheen;
          }

          // Molten PCCB brake rotor warm orange radiosity spill onto concrete slab right beneath stepped-out wheel arch
          if (uWheelGlowIntensity > 0.002) {
            vec2 dw = p - uWheelGlowPos;
            float wDist2 = dot(dw, dw);
            float wheelPool = exp(-wDist2 * 4.2) * uWheelGlowIntensity;
            float concreteCatch = 0.34 + 0.78 * concreteAlbedo;
            base += vec3(0.88, 0.18, 0.025) * wheelPool * (0.14 + 0.10 * fresnel) * concreteCatch;
          }

          // Crisp dark rocky concrete fracture edge + subtle dry pulverized dust rim (matches concept top panel!)
          if (fractureRim > 0.005) {
            base = mix(base, vec3(0.006, 0.007, 0.009), fractureRim * 0.82);
            base += vec3(0.22, 0.24, 0.27) * pow(fractureRim, 3.6) * 0.24;
          }

          // Subtle dry troweling finish distinction between turntable disk and surrounding gallery slab
          float insideDisk = 1.0 - smoothstep(seamRadius - 0.02, seamRadius + 0.02, dDeck);
          base *= mix(0.92, 1.05, insideDisk);

          // Dynamic dual-ring liquid paint splash shockwave + wet sheen surge across matte concrete!
          if (wave < 0.995) {
            float splashEnv = smoothstep(0.0, 0.06, wave) * pow(max(0.0, 1.0 - wave), 1.35);
            float rPrimary = 1.15 + 9.2 * (1.0 - exp(-wave * 2.85));
            float rSecondary = max(0.4, rPrimary - 1.35);
            float dP = (dOrigin - rPrimary) / 0.42;
            float dS = (dOrigin - rSecondary) / 0.34;
            float primaryBand = exp(-(dP * dP));
            float secondaryBand = exp(-(dS * dS)) * 0.45;
            float wetWake = (1.0 - smoothstep(rPrimary - 0.15, rPrimary + 0.15, dOrigin))
              * exp(-max(0.0, rPrimary - dOrigin) * 0.55) * splashEnv;
            float mineralCatch = 0.42 + 0.88 * concreteAlbedo;
            base += accent * (primaryBand * 0.48 + secondaryBand * 0.24) * splashEnv * mineralCatch;
            base += mix(accent, vec3(0.96, 0.98, 1.0), 0.58) * primaryBand * splashEnv * fresnel * 0.36;
            base += vec3(0.20, 0.21, 0.23) * wetWake * fresnel * mineralCatch * 0.42;
          }

          // Smooth dark architectural perimeter fade beyond gallery wall
          float farFade = 1.0 - smoothstep(10.2, 14.5, dOrigin);
          base *= farFade;

          gl_FragColor = vec4(base, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = -0.004;
    mesh.receiveShadow = true;
    return mesh;
  }, [albedo, normalTex, rough, floorNeutralGi, floorCoveGi, palette]);

  useFrame(() => {
    const frac = scrollDirector.floorFracture;
    floor.visible = frac < 0.985;
    if (!floor.visible) return;
    const mat = floor.material as THREE.ShaderMaterial;
    mat.uniforms.uCarHover.value = hoverState.carEnergy;
    mat.uniforms.uCarAngle.value = hoverState.carHitAngle;
    mat.uniforms.uOpticsHover.value = Math.max(hoverState.carOpticsEnergy, scrollDirector.scrollOptics);
    mat.uniforms.uWheelGlowPos.value.set(pccbFloorGlowState.x, pccbFloorGlowState.z);
    mat.uniforms.uWheelGlowIntensity.value = pccbFloorGlowState.intensity;
    mat.uniforms.uFloorFracture.value = frac;
    mat.uniforms.uCoveBright.value = scrollDirector.coveBrightness;
  });

  useEffect(
    () => () => {
      floor.geometry.dispose();
      (floor.material as THREE.Material).dispose();
    },
    [floor]
  );

  return <primitive object={floor} />;
}
