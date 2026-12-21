import * as THREE from 'three';

export interface StudioMaterialSet {
  obsidianFloor: THREE.MeshStandardMaterial;
  fixtureHousing: THREE.MeshStandardMaterial;
  softboxEmissive: THREE.MeshBasicMaterial;
  dispose: () => void;
}

export function createStudioMaterials(): StudioMaterialSet {
  const obsidianFloor = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#07080b'),
    roughness: 0.26,
    metalness: 0.42,
    envMapIntensity: 0.85,
  });

  const fixtureHousing = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#0d0f14'),
    roughness: 0.42,
    metalness: 0.78,
  });

  const softboxEmissive = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#dce2ec'),
    transparent: true,
    opacity: 0.78,
  });

  return {
    obsidianFloor,
    fixtureHousing,
    softboxEmissive,
    dispose: () => {
      obsidianFloor.dispose();
      fixtureHousing.dispose();
      softboxEmissive.dispose();
    },
  };
}
