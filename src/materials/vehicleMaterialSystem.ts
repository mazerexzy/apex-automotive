import * as THREE from 'three';
import type { ProceduralAutomotiveTextures } from './automotiveTextures';

export interface VehicleMaterialHandles {
  chassisPaint: THREE.MeshPhysicalMaterial[];
  weissachCarbon: THREE.MeshPhysicalMaterial[];
  lowerAero: THREE.MeshPhysicalMaterial[];
  rims: THREE.MeshPhysicalMaterial[];
  calipers: THREE.MeshPhysicalMaterial[];
  headlights: THREE.MeshStandardMaterial[];
  taillights: THREE.MeshStandardMaterial[];
  cabinGlass: THREE.MeshPhysicalMaterial[];
  doorGlassL: THREE.MeshPhysicalMaterial[];
  cockpitScreens: THREE.MeshPhysicalMaterial[];
  tachoDials: THREE.MeshPhysicalMaterial[];
}

export interface VehicleCalibrationResult {
  handles: VehicleMaterialHandles;
  meshCount: number;
  materialCount: number;
  dispose: () => void;
  namedAssemblies: Record<string, THREE.Object3D>;
}

export interface VehicleCalibrationOptions {
  anisotropy: number;
  textures: ProceduralAutomotiveTextures;
}

const STUDIO_PAINT_PALETTE = {
  /** Vanadium / Slate Grey Metallic matching APEX flagship studio direction */
  chassisPaint: '#606875',
  /** Guards Red monobloc brake calipers */
  caliperRed: '#d6161e',
  /** Forged satin dark titanium magnesium wheels — legible spokes in dark studio */
  rimPrimary: '#868f9e',
  rimCenterlock: '#535a66',
  /** Satin motorsport stealth lower aero */
  lowerAero: '#1a1e25',
  /** Deep satin rubber tire compound */
  tireRubber: '#15171b',
  /** Smoked cabin studio glass */
  cabinGlass: '#080b11',
  /** Piano black trim / bezels */
  pianoBlack: '#07080b',
  /** Brushed satin titanium exhaust tips */
  exhaustTitanium: '#b8c0cd',
  /** Carbon-ceramic brake rotor */
  brakeRotor: '#787f8a',
} as const;

function upgradeToPhysical(source: THREE.Material): THREE.MeshPhysicalMaterial {
  if (source instanceof THREE.MeshPhysicalMaterial) {
    const cloned = source.clone();
    // Never let Three.js multiply diffuse albedo by our packed 3-channel Cycles GI attribute (COLOR_0)!
    cloned.vertexColors = false;
    return cloned;
  }

  const std = source as THREE.MeshStandardMaterial;
  return new THREE.MeshPhysicalMaterial({
    name: source.name,
    color: std.color ? std.color.clone() : new THREE.Color('#ffffff'),
    map: std.map ?? null,
    normalMap: std.normalMap ?? null,
    normalScale: std.normalScale ? std.normalScale.clone() : new THREE.Vector2(1, 1),
    roughnessMap: std.roughnessMap ?? null,
    metalnessMap: std.metalnessMap ?? null,
    aoMap: std.aoMap ?? null,
    alphaMap: std.alphaMap ?? null,
    metalness: std.metalness ?? 0.5,
    roughness: std.roughness ?? 0.5,
    transparent: source.transparent,
    opacity: source.opacity,
    alphaTest: source.alphaTest,
    side: source.side,
    vertexColors: false,
  });
}

function tuneTextureAnisotropy(mat: THREE.Material, anisotropy: number) {
  const m = mat as THREE.MeshPhysicalMaterial;
  const maps = [m.map, m.normalMap, m.roughnessMap, m.metalnessMap, m.emissiveMap];
  for (const tex of maps) {
    if (tex) {
      tex.anisotropy = anisotropy;
      tex.needsUpdate = true;
    }
  }
}

/**
 * Calibrates all 67 semantic materials of the Porsche 911 GT3 RS (992) GLB
 * for physically plausible dark-studio automotive lighting, realistic dual-layer
 * clearcoat paint, clearly legible exposed Weissach carbon weave, optical glass,
 * quad-point LED optics & bumper DRL blades, satin forged wheels, Michelin rubber,
 * and Guards Red monobloc brake calipers.
 */
export function calibratePorscheMaterials(
  root: THREE.Object3D,
  options: VehicleCalibrationOptions
): VehicleCalibrationResult {
  const handles: VehicleMaterialHandles = {
    chassisPaint: [],
    weissachCarbon: [],
    lowerAero: [],
    rims: [],
    calipers: [],
    headlights: [],
    taillights: [],
    cabinGlass: [],
    doorGlassL: [],
    cockpitScreens: [],
    tachoDials: [],
  };

  const processedMaterials = new Map<string, THREE.Material>();
  const originals = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
  const namedAssemblies: Record<string, THREE.Object3D> = {};
  let meshCount = 0;

  const trackedGroupNames = new Set([
    'Group_Exterior',
    'Group_Dynamics',
    'Group_Interior',
    'Group_PowerTrain',
    'Group_Suspension',
    'Node_Hood',
    'Node_Door_L',
    'Node_Door_R',
    'Node_Wind_DRS',
    'Wheel_Node_FL',
    'Wheel_Node_FR',
    'Wheel_R',
  ]);

  root.traverse((obj) => {
    if (obj.name && trackedGroupNames.has(obj.name)) {
      namedAssemblies[obj.name] = obj;
    }

    if (!(obj instanceof THREE.Mesh) || obj.userData.isXrayGhost) return;
    meshCount += 1;

    const meshName = obj.name || '';
    originals.set(obj, obj.material);
    const originalMats = Array.isArray(obj.material) ? obj.material : [obj.material];

    const updatedMats = originalMats.map((rawMat) => {
      if (!rawMat) return rawMat;
      const matName = rawMat.name || '';

      // Disambiguate shared materials on distinct optical, driver-window & tacho-needle meshes
      const meshVariant =
        meshName === 'Signal_Front_Emissive'
          ? 'front-drl'
          : meshName.includes('Signal_Side')
            ? 'side-signal'
            : meshName === 'Door_Glass_L'
              ? 'door-glass-l'
              : meshName === 'Interior_Tacho_Needle'
                ? 'tacho-needle'
                : 'std';
      const cacheKey = `${matName}::${meshVariant}`;

      if (processedMaterials.has(cacheKey)) {
        return processedMaterials.get(cacheKey)!;
      }

      const mat = upgradeToPhysical(rawMat);
      tuneTextureAnisotropy(mat, options.anisotropy);

      // 0. Dedicated Front Lower Bumper Signature White LED DRL Blade
      if (meshVariant === 'front-drl') {
        mat.map = null;
        mat.color.set('#ffffff');
        mat.emissive.set('#f4f7fc');
        mat.emissiveIntensity = 2.6;
        mat.metalness = 0.0;
        mat.roughness = 0.06;
        mat.toneMapped = false;
        handles.headlights.push(mat);
      }

      // 0b. Vivid Motorsport Guards Red Illuminated Tachometer Needle
      else if (meshVariant === 'tacho-needle') {
        mat.color.set('#ef1c26');
        mat.emissive.set('#c4121a');
        mat.emissiveIntensity = 0.72;
        mat.metalness = 0.1;
        mat.roughness = 0.25;
        handles.tachoDials.push(mat);
      }

      // 1. Flagship Automotive Dual-Layer Clearcoat Paint (Cool-neutral Porsche Chalk baseline)
      else if (matName === 'Material_Chassis_Paint') {
        mat.color.set('#bfc0b9');
        mat.metalness = 0.34;
        mat.roughness = 0.135;
        mat.clearcoat = 1.0;
        mat.clearcoatRoughness = 0.018;
        mat.ior = 1.52;
        mat.reflectivity = 0.98;
        mat.envMapIntensity = 1.48;
        mat.normalMap = options.textures.metallicFlakeNormal;
        mat.normalScale.set(0.003, 0.003);
        handles.chassisPaint.push(mat);
      }

      // 2. Weissach Exposed Gloss Carbon Fiber (Crisp 2x2 Diagonal Twill Weave on hood, roof & DRS wing)
      else if (
        matName === 'Material_Exterior_Weissach_Dynamic' ||
        matName === 'Material_Carbon_Trim_Static'
      ) {
        mat.map = options.textures.carbonWeaveAlbedo;
        mat.roughnessMap = options.textures.carbonWeaveRoughness;
        mat.normalMap = options.textures.carbonWeaveNormal;
        mat.normalScale.set(0.34, 0.34);
        mat.color.set(matName === 'Material_Exterior_Weissach_Dynamic' ? '#d8dde6' : '#aeb4bf');
        mat.metalness = 0.2;
        mat.roughness = 0.42;
        mat.clearcoat = 0.96;
        mat.clearcoatRoughness = 0.055;
        mat.ior = 1.52;
        mat.envMapIntensity = 1.58;
        handles.weissachCarbon.push(mat);
      }

      // 3. Lower Motorsport Aero (Deep Satin Stealth Carbon Splitter, Side Blades, Fender Louvers & Intake Scoop)
      else if (matName === 'Material_Exterior_LowerAero_Dynamic') {
        mat.map = null;
        mat.color.set('#08090c');
        mat.metalness = 0.08;
        mat.roughness = 0.38;
        mat.clearcoat = 0.22;
        mat.clearcoatRoughness = 0.24;
        mat.envMapIntensity = 0.56;
        mat.normalMap = options.textures.carbonWeaveNormal;
        mat.normalScale.set(0.22, 0.22);
        handles.lowerAero.push(mat);
      }

      // 4. Forged Magnesium Center-Lock Wheels (Crisp Satin Gunmetal-Titanium Y-Spokes)
      else if (matName === 'Material_Rim_Primary') {
        mat.color.set('#7e8694');
        mat.metalness = 0.72;
        mat.roughness = 0.26;
        mat.clearcoat = 0.32;
        mat.clearcoatRoughness = 0.14;
        mat.envMapIntensity = 2.35;
        handles.rims.push(mat);
      } else if (matName === 'Material_Rim_Centerlock') {
        mat.color.set('#4c525e');
        mat.metalness = 0.78;
        mat.roughness = 0.24;
        mat.clearcoat = 0.24;
        mat.envMapIntensity = 1.9;
        handles.rims.push(mat);
      }

      // 5. Guards Red Monobloc Porsche Brake Calipers (vivid motorsport red visible on front & rear wheels)
      else if (matName === 'Material_Caliper_Dynamic') {
        mat.color.set('#e8161e');
        mat.emissive.set('#580508');
        mat.emissiveIntensity = 0.48;
        mat.metalness = 0.14;
        mat.roughness = 0.18;
        mat.clearcoat = 1.0;
        mat.clearcoatRoughness = 0.035;
        mat.envMapIntensity = 2.0;
        handles.calipers.push(mat);
      }

      // 6. Cross-Drilled 410mm Carbon-Ceramic Brake Rotors (clearly legible behind all 4 forged wheels)
      else if (matName === 'Material_Disc_Static') {
        mat.color.set('#eef3fc');
        mat.map = options.textures.brakeDiscBrushed;
        mat.roughnessMap = options.textures.brakeDiscRoughness;
        mat.metalness = 0.45;
        mat.roughness = 0.44;
        mat.clearcoat = 0.16;
        mat.envMapIntensity = 2.6;
      }

      // 7. Michelin Pilot Sport Cup 2 R Tires (Satin Track Rubber + Sidewall Micro-Grain)
      else if (matName === 'Material_Tire_Static') {
        mat.color.set('#1f2228');
        mat.metalness = 0.04;
        mat.roughness = 0.72;
        mat.clearcoat = 0.03;
        mat.envMapIntensity = 0.72;
        mat.normalMap = options.textures.tireRubberNormal;
        mat.normalScale.set(0.36, 0.36);
      }

      // 8. Smoked Automotive Cabin Glass (driver window fades smoothly down to rolled-down clarity during cockpit entry!)
      else if (matName === 'Material_Glass_Cabin_Static') {
        mat.color.set('#06070a');
        mat.transparent = true;
        mat.opacity = 0.25;
        mat.transmission = 0;
        mat.metalness = 0.1;
        mat.roughness = 0.015;
        mat.clearcoat = 1.0;
        mat.clearcoatRoughness = 0.015;
        mat.ior = 1.52;
        mat.reflectivity = 0.96;
        mat.envMapIntensity = 1.32;
        mat.depthWrite = false;
        if (meshVariant === 'door-glass-l') {
          handles.doorGlassL.push(mat);
        } else {
          handles.cabinGlass.push(mat);
        }
      }

      // 9. Optical Crystal Headlamp & Taillamp Lenses (dark smoked crystal, zero milky wash)
      else if (
        matName === 'Material_Glass_Lights_Static' ||
        matName === 'Material_Taillight_Housing_Static'
      ) {
        mat.color.set('#14171d');
        mat.transparent = true;
        mat.opacity = matName === 'Material_Glass_Lights_Static' ? 0.15 : 0.24;
        mat.transmission = 0;
        mat.metalness = 0.12;
        mat.roughness = 0.015;
        mat.clearcoat = 1.0;
        mat.clearcoatRoughness = 0.015;
        mat.ior = 1.52;
        mat.envMapIntensity = 1.55;
        mat.depthWrite = false;
      }

      // 10. Piano Black Bezels & Optical Housings (deep anodized dark PDLS+ buckets)
      else if (
        matName === 'Material_Glass_Black_Static' ||
        matName === 'Material_Plastic_Smooth_Static' ||
        matName === 'Material_Structure_Lucid_Static'
      ) {
        mat.color.set('#050608');
        mat.metalness = 0.14;
        mat.roughness = 0.12;
        mat.clearcoat = 0.85;
        mat.clearcoatRoughness = 0.05;
        mat.envMapIntensity = 0.88;
      }

      // 11. Quad-Point Matrix LED Headlights & Side Marker (4 floating DRL dots bright, central projector sleek)
      else if (matName === 'Material_Headlight_Emissive') {
        mat.color.set('#ffffff');
        mat.emissive.set('#f4f8ff');
        mat.emissiveIntensity = 2.55;
        mat.roughness = 0.04;
        mat.metalness = 0.0;
        mat.toneMapped = false;
        handles.headlights.push(mat);
      } else if (matName === 'Material_Signal_Emissive') {
        const isSideMarker = meshVariant === 'side-signal';
        mat.color.set(isSideMarker ? '#3c2110' : '#ffffff');
        mat.emissive.set(isSideMarker ? '#ff6a00' : '#f2f6ff');
        mat.emissiveIntensity = isSideMarker ? 0.45 : 2.5;
        mat.roughness = 0.08;
        mat.metalness = 0.0;
        mat.toneMapped = isSideMarker;
        handles.headlights.push(mat);
      }

      // 12. Continuous Porsche 992 Laser-Red Taillight Bar
      else if (
        matName === 'Material_Taillight_Emissive' ||
        matName === 'Material_Taillight_Brake_Emissive'
      ) {
        mat.color.set('#ff2626');
        mat.emissive.set('#e81218');
        mat.emissiveIntensity = matName === 'Material_Taillight_Emissive' ? 2.8 : 2.0;
        mat.roughness = 0.12;
        mat.metalness = 0.0;
        mat.toneMapped = false;
        handles.taillights.push(mat);
      } else if (matName === 'Material_Reflector_Red_Static') {
        mat.color.set('#960e14');
        mat.metalness = 0.25;
        mat.roughness = 0.18;
        mat.clearcoat = 0.85;
        mat.envMapIntensity = 1.25;
      }

      // 13. Dual Center Brushed Titanium Exhaust Tips
      else if (matName === 'Material_Exterior_ExhaustTips_Dynamic') {
        mat.map = null;
        mat.color.set(STUDIO_PAINT_PALETTE.exhaustTitanium);
        mat.metalness = 0.94;
        mat.roughness = 0.22;
        mat.clearcoat = 0.12;
        mat.envMapIntensity = 2.0;
      }

      // 14. Porsche Crest, Hood Badge & Rear Lettering
      else if (
        matName === 'Exterior_Badges' ||
        matName === 'Material_Logo_Static' ||
        matName === 'Material_Exterior_Badges_Dynamic'
      ) {
        if (!mat.map) {
          mat.color.set('#a8b0bc');
        }
        mat.metalness = matName === 'Exterior_Badges' ? 0.55 : 0.8;
        mat.roughness = 0.2;
        mat.clearcoat = 0.65;
        mat.envMapIntensity = matName === 'Exterior_Badges' ? 2.2 : 1.65;
        if (matName === 'Exterior_Badges') {
          mat.emissive.set('#2a1d08');
          mat.emissiveIntensity = 0.22;
        }
      }

      // 15. EPDM Rubber Seals & Weatherstrips
      else if (
        matName === 'Material_RubberTrim_Static' ||
        matName === 'Material_RubberTrim2_Staitc' ||
        matName === 'Material_Wheels_Bolts_Static'
      ) {
        mat.color.set('#121418');
        mat.metalness = 0.04;
        mat.roughness = 0.78;
        mat.clearcoat = 0.0;
        mat.envMapIntensity = 0.5;
      }

      // 16. Auto-Dimming Exterior Mirror Glass (softened to prevent white hotspot)
      else if (matName === 'Material_Mirror_Glass_Static') {
        mat.color.set('#68717e');
        mat.metalness = 0.92;
        mat.roughness = 0.08;
        mat.envMapIntensity = 0.85;
      }

      // 17. Radiator Mesh, Frunk Cavity & Dark Structural Channels
      else if (
        matName === 'Material_Radiator_Static' ||
        matName === 'Material_Behind_Vents_Static' ||
        matName === 'Material_Structure_Opaque_Static' ||
        matName === 'Material_Warning_Triangle_Static'
      ) {
        mat.color.set('#14171d');
        mat.metalness = 0.42;
        mat.roughness = 0.66;
        mat.envMapIntensity = 0.5;
      }

      // 18. Interior Race-Tex, Leather, Stitching, Illuminated 9,000 RPM Tachometer & Anti-Glare 2K OLED Displays
      else if (
        matName === 'Material_Leather_Primary' ||
        matName === 'Material_Upper_Leather_Dynamic' ||
        matName === 'Material_Wheel_Leather_Dynamic'
      ) {
        mat.color.set(matName === 'Material_Leather_Primary' ? '#1c1f26' : '#181b22');
        mat.metalness = 0.02;
        mat.roughness = 0.72;
        mat.clearcoat = 0.05;
        mat.envMapIntensity = 0.82;
      } else if (
        matName === 'Material_Leather_Secondary' ||
        matName === 'Material_Interior_Accent_Dynamic' ||
        matName === 'Material_Interior_Stitching_Dynamic'
      ) {
        // Authentic rich dyed Guards Red perforated Race-Tex & contrast stitching (ZERO neon LED bloom!)
        mat.color.set('#c4161e');
        mat.emissive.set('#1a0204');
        mat.emissiveIntensity = 0.08;
        mat.metalness = 0.04;
        mat.roughness = 0.62;
        mat.clearcoat = 0.06;
        mat.envMapIntensity = 0.72;
      } else if (matName === 'Material_Interior_Screen_Digital') {
        // True anti-reflective deep OLED black substrate + pure self-luminous telemetry pixels!
        mat.color.set('#0e1117');
        mat.map = options.textures.pcmTelemetryScreen;
        mat.emissive.set('#ffffff');
        mat.emissiveMap = options.textures.pcmTelemetryScreen;
        mat.emissiveIntensity = 1.05;
        mat.roughness = 0.24;
        mat.metalness = 0.04;
        mat.clearcoat = 0.16;
        mat.clearcoatRoughness = 0.22;
        mat.envMapIntensity = 0.14;
        handles.cockpitScreens.push(mat);
      } else if (matName === 'Material_Interior_Screen_GPS_Digital') {
        mat.color.set('#0e1117');
        mat.map = options.textures.clusterDigitalScreen;
        mat.emissive.set('#ffffff');
        mat.emissiveMap = options.textures.clusterDigitalScreen;
        mat.emissiveIntensity = 1.08;
        mat.roughness = 0.24;
        mat.metalness = 0.04;
        mat.clearcoat = 0.16;
        mat.clearcoatRoughness = 0.22;
        mat.envMapIntensity = 0.14;
        handles.cockpitScreens.push(mat);
      } else if (matName === 'Material_Sticker_Tacho_Dynamic') {
        mat.emissive.set('#fff4e4');
        if (mat.map) mat.emissiveMap = mat.map;
        mat.emissiveIntensity = 0.42;
        mat.roughness = 0.24;
        mat.metalness = 0.05;
        handles.tachoDials.push(mat);
      } else if (matName === 'Material_DashClock_Dynamic') {
        mat.color.set('#ffffff');
        mat.map = options.textures.sportChronoDial;
        mat.emissive.set('#ffeed8');
        mat.emissiveMap = options.textures.sportChronoDial;
        mat.emissiveIntensity = 0.35;
        mat.roughness = 0.16;
        mat.metalness = 0.12;
        handles.tachoDials.push(mat);
      } else if (
        matName === 'Material_Interior_Metal_Static' ||
        matName === 'Material_Interior_Metal_Lucid_Static' ||
        matName === 'Material_Interior_Padel_Metal_Static' ||
        matName === 'Material_Interior_Metallic_Structure_Static'
      ) {
        mat.color.set('#8c94a2');
        mat.metalness = 0.82;
        mat.roughness = 0.28;
        mat.envMapIntensity = 1.45;
      } else if (matName.includes('Interior') || matName.includes('SteeringWheel')) {
        mat.envMapIntensity = Math.max(0.75, Math.min(mat.envMapIntensity ?? 1, 1.15));
        if (mat.roughness < 0.08 && !matName.includes('Glass') && !matName.includes('Lucid')) {
          mat.roughness = 0.52;
        }
      }

      // Keep vehicle crisp and completely unaffected by distant studio floor fog
      mat.fog = false;
      mat.needsUpdate = true;
      processedMaterials.set(cacheKey, mat);
      return mat;
    });

    obj.material = Array.isArray(obj.material) ? updatedMats : updatedMats[0];

    const isTransparentOrEmissive =
      meshName.includes('Glass') ||
      meshName.includes('Windows') ||
      meshName.includes('Emissive');

    obj.castShadow = !isTransparentOrEmissive;
    obj.receiveShadow = !meshName.includes('Emissive');
  });

  return {
    handles,
    meshCount,
    materialCount: processedMaterials.size,
    dispose() {
      originals.forEach((material, mesh) => { mesh.material = material; });
      processedMaterials.forEach((material) => material.dispose());
      originals.clear();
      processedMaterials.clear();
    },
    namedAssemblies,
  };
}
