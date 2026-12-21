export interface VehicleSpecItem {
  id: string;
  label: string;
  value: string;
  unit: string;
  detail: string;
}

export interface FeaturedVehicle {
  id: string;
  eyebrow: string;
  make: string;
  model: string;
  generation: string;
  edition: string;
  summary: string;
  studioPreviewPath: string;
  allocationStatus: string;
  specs: VehicleSpecItem[];
}

export const FEATURED_VEHICLE: FeaturedVehicle = {
  id: 'porsche-911-gt3-rs-992',
  eyebrow: 'FLAGSHIP ALLOCATION · 992 GENERATION',
  make: 'PORSCHE 911',
  model: 'GT3 RS',
  generation: '992',
  edition: 'WEISSACH PACKAGE',
  summary:
    'Naturally aspirated 4.0-litre flat-six. Active aerodynamics.',
  studioPreviewPath: '/assets/porsche-911-gt3-rs-studio.jpg',
  allocationStatus: 'PRIVATE VIEWING AVAILABLE',
  specs: [
    {
      id: 'power',
      label: 'OUTPUT',
      value: '525',
      unit: 'PS',
      detail: '4.0L FLAT-SIX',
    },
    {
      id: 'acceleration',
      label: '0–100 KM/H',
      value: '3.2',
      unit: 'S',
      detail: '7-SPEED PDK',
    },
    {
      id: 'downforce',
      label: 'DOWNFORCE',
      value: '860',
      unit: 'KG',
      detail: 'ACTIVE DRS AT 285 KM/H',
    },
    {
      id: 'redline',
      label: 'REDLINE',
      value: '9,000',
      unit: 'RPM',
      detail: 'NATURALLY ASPIRATED',
    },
  ],
};
