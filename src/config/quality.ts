export type QualityTier = 'high' | 'medium' | 'low';

export interface StudioQualityProfile {
  tier: QualityTier;
  dpr: [number, number];
  antialias: boolean;
  enableAtmosphericShader: boolean;
  enableReflectiveFloor: boolean;
  reflectorResolution: number;
  contactShadowResolution: number;
  envResolution: number;
  anisotropy: number;
  dustParticleCount: number;
  shadowMapSize: number;
}

export function detectQualityProfile(): StudioQualityProfile {
  if (typeof window === 'undefined') {
    return QUALITY_PROFILES.high;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isSmallScreen = window.innerWidth < 768;
  const hardwareConcurrency = navigator.hardwareConcurrency || 4;
  const deviceMemory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;

  if (prefersReducedMotion || (isSmallScreen && hardwareConcurrency <= 4)) {
    return QUALITY_PROFILES.low;
  }

  if (isSmallScreen || (deviceMemory !== undefined && deviceMemory <= 4)) {
    return QUALITY_PROFILES.medium;
  }

  return QUALITY_PROFILES.high;
}

export const QUALITY_PROFILES: Record<QualityTier, StudioQualityProfile> = {
  high: {
    tier: 'high',
    dpr: [1, 2],
    antialias: true,
    enableAtmosphericShader: true,
    enableReflectiveFloor: true,
    reflectorResolution: 1024,
    contactShadowResolution: 512,
    envResolution: 512,
    anisotropy: 16,
    dustParticleCount: 380,
    shadowMapSize: 1536,
  },
  medium: {
    tier: 'medium',
    dpr: [1, 1.5],
    antialias: true,
    enableAtmosphericShader: true,
    enableReflectiveFloor: true,
    reflectorResolution: 512,
    contactShadowResolution: 256,
    envResolution: 256,
    anisotropy: 8,
    dustParticleCount: 200,
    shadowMapSize: 1024,
  },
  low: {
    tier: 'low',
    dpr: [1, 1.25],
    antialias: false,
    enableAtmosphericShader: false,
    enableReflectiveFloor: false,
    reflectorResolution: 0,
    contactShadowResolution: 256,
    envResolution: 128,
    anisotropy: 4,
    dustParticleCount: 0,
    shadowMapSize: 512,
  },
};
