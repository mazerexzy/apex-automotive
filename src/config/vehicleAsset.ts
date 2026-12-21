import { assetUrl } from './assetUrl';

export type VehicleAssetSourceMode = 'studio-plate' | 'glb-model';

export interface VehicleAssetAttribution {
  creator: string;
  creatorUrl: string;
  license: string;
  licenseUrl: string;
  sourceTitle: string;
}

export interface VehicleAssetContract {
  id: string;
  expectedModelUrl: string;
  dracoDecoderPath: string;
  studioPreviewUrl: string;
  mode: VehicleAssetSourceMode;
  targetScale: number;
  targetPosition: [number, number, number];
  targetRotationY: number;
  attribution: VehicleAssetAttribution;
  assemblies: {
    exteriorRoot: string;
    dynamicsRoot: string;
    interiorRoot: string;
    powertrainRoot: string;
    suspensionRoot: string;
    hoodNode: string;
    doorLeftNode: string;
    doorRightNode: string;
    activeWingNode: string;
    wheels: string[];
  };
}

export const VEHICLE_ASSET_CONTRACT: VehicleAssetContract = {
  id: 'porsche-911-gt3-rs-992',
  expectedModelUrl: assetUrl('/models/porsche-911-gt3-rs.glb'),
  dracoDecoderPath: assetUrl('/draco/'),
  studioPreviewUrl: assetUrl('/collection/slate-metallic-0.webp'),
  mode: 'glb-model',
  targetScale: 1,
  targetPosition: [0, 0, 0],
  targetRotationY: 0,
  attribution: {
    creator: 'Black Snow',
    creatorUrl: 'https://sketchfab.com/BlackSnow02',
    license: 'CC-BY-4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceTitle: 'Porsche GT3 RS (992)',
  },
  assemblies: {
    exteriorRoot: 'Group_Exterior',
    dynamicsRoot: 'Group_Dynamics',
    interiorRoot: 'Group_Interior',
    powertrainRoot: 'Group_PowerTrain',
    suspensionRoot: 'Group_Suspension',
    hoodNode: 'Node_Hood',
    doorLeftNode: 'Node_Door_L',
    doorRightNode: 'Node_Door_R',
    activeWingNode: 'Node_Wind_DRS',
    wheels: ['Wheel_Node_FL', 'Wheel_Node_FR', 'Wheel_R'],
  },
};
