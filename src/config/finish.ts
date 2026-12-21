import { createContext } from 'react';

export const finishes = {
  paint: [
    ['Vanadium Grey Metallic', '#525b68'],
    ['Carmine Red', '#8c0c14'],
    ['Chalk', '#c2c1b9'],
    ['Gentian Blue Metallic', '#0d2e6e'],
    ['Oak Green Metallic', '#163f2a'],
    ['Jet Black Metallic', '#0b0d12'],
  ],
  wheels: [
    ['Titanium', '#7e8694'],
    ['Aurum', '#c29650'],
    ['Silver', '#d8dee6'],
    ['Graphite', '#32363d'],
  ],
  brakes: [
    ['Red', '#e8161e'],
    ['Yellow', '#eab614'],
    ['Black', '#222429'],
  ],
  carbon: [
    ['Gloss', ''],
    ['Satin', ''],
  ],
} as const;

export interface PaintMaterialSpec {
  /** Authentic Porsche Exclusive Manufaktur category badge */
  category: string;
  /** Facing-angle metallic brilliance / pearl flop tint */
  flopHighlight: string;
  /** Grazing-angle deep lacquer shadow flop tint */
  flopShadow: string;
  /** Crisp metallic/mica micro-flake intensity [0..1] */
  flakeSparkle: number;
  /** Rich multi-stop CSS gradient for realistic 3D paint swatch buttons */
  swatchGradient: string;
  metalness: number;
  roughness: number;
  clearcoat: number;
  clearcoatRoughness: number;
  envMapIntensity: number;
  flakeScale: number;
}

/**
 * Photorealistic Porsche Exclusive Manufaktur / PTS paint specs calibrated
 * for our Blender Cycles 32-bit float HDRI (negative-fill flags + silk softboxes).
 * Each finish uses genuine 3-tone automotive flop (highlight, core, deep grazing coat)
 * plus directional aluminum/mica micro-flake glint.
 */
export const PAINT_MATERIAL_SPECS: readonly PaintMaterialSpec[] = [
  // 0: Vanadium Grey Metallic (liquid titanium-gunmetal with crisp silver crease flop)
  {
    category: 'METALLIC · M7F',
    flopHighlight: '#96a5b8',
    flopShadow: '#1b2029',
    flakeSparkle: 0.56,
    swatchGradient: 'radial-gradient(circle at 32% 28%, #b3c0d1 0%, #5b6574 44%, #1e232c 100%)',
    metalness: 0.78,
    roughness: 0.165,
    clearcoat: 1.0,
    clearcoatRoughness: 0.022,
    envMapIntensity: 1.62,
    flakeScale: 0.022,
  },
  // 1: Carmine Red (deep Porsche GTS/GT3 blood-ruby lacquer with liquid scarlet crest & dark garnet depth)
  {
    category: 'SPECIAL COLOUR · M3C',
    flopHighlight: '#df1c24',
    flopShadow: '#2b0205',
    flakeSparkle: 0.24,
    swatchGradient: 'radial-gradient(circle at 32% 28%, #f03c42 0%, #9b0c15 48%, #2e0306 100%)',
    metalness: 0.34,
    roughness: 0.118,
    clearcoat: 1.0,
    clearcoatRoughness: 0.016,
    envMapIntensity: 1.56,
    flakeScale: 0.008,
  },
  // 2: Chalk (flagship Porsche Crayon ceramic porcelain sheen with platinum-pewter rolloff)
  {
    category: 'SPECIAL COLOUR · M9A',
    flopHighlight: '#e4e3db',
    flopShadow: '#5b5d5a',
    flakeSparkle: 0.08,
    swatchGradient: 'radial-gradient(circle at 32% 28%, #f2f1ea 0%, #c4c3bb 52%, #595b58 100%)',
    metalness: 0.32,
    roughness: 0.125,
    clearcoat: 1.0,
    clearcoatRoughness: 0.016,
    envMapIntensity: 1.50,
    flakeScale: 0.004,
  },
  // 3: Gentian Blue Metallic (deep sapphire-cobalt lacquer with oceanic steel-blue metallic crest flop)
  {
    category: 'METALLIC · M5D',
    flopHighlight: '#2b74eb',
    flopShadow: '#040d26',
    flakeSparkle: 0.64,
    swatchGradient: 'radial-gradient(circle at 32% 28%, #4b8ff7 0%, #103784 48%, #040d24 100%)',
    metalness: 0.72,
    roughness: 0.145,
    clearcoat: 1.0,
    clearcoatRoughness: 0.018,
    envMapIntensity: 1.62,
    flakeScale: 0.022,
  },
  // 4: Oak Green Metallic Neo (coveted PTS emerald-forest lacquer with warm gold-olive metallic flop)
  {
    category: 'PAINT TO SAMPLE · 22L',
    flopHighlight: '#4a8c57',
    flopShadow: '#05140b',
    flakeSparkle: 0.60,
    swatchGradient: 'radial-gradient(circle at 32% 28%, #63ab6e 0%, #1a4d32 48%, #06150c 100%)',
    metalness: 0.68,
    roughness: 0.148,
    clearcoat: 1.0,
    clearcoatRoughness: 0.018,
    envMapIntensity: 1.60,
    flakeScale: 0.020,
  },
  // 5: Jet Black Metallic (piano-obsidian lacquer with crisp silver-bronze mica sparkle)
  {
    category: 'METALLIC · C9X',
    flopHighlight: '#323947',
    flopShadow: '#020305',
    flakeSparkle: 0.50,
    swatchGradient: 'radial-gradient(circle at 32% 28%, #4c5566 0%, #14171f 48%, #020305 100%)',
    metalness: 0.56,
    roughness: 0.108,
    clearcoat: 1.0,
    clearcoatRoughness: 0.015,
    envMapIntensity: 1.72,
    flakeScale: 0.018,
  },
];

export type Finish = Record<keyof typeof finishes, number>;
export const factory: Finish = { paint: 2, wheels: 0, brakes: 0, carbon: 0 };
export const FinishContext = createContext(factory);
