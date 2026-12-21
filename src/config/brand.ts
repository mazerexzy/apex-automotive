export interface NavItem {
  id: string;
  index: string;
  label: string;
  stage: number;
  active?: boolean;
  description: string;
}

export const BRAND = {
  name: 'APEX AUTOMOTIVE',
  shortName: 'APEX',
  tagline: 'BESPOKE PERFORMANCE ATELIER',
  studioCredit: 'MAZEREX DIGITAL CONCEPT',
  location: 'ZURICH · STUTTGART · MONACO',
} as const;

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'hero',
    index: '01',
    label: 'Studio',
    stage: 1,
    active: true,
    description: 'Dark architectural gallery centerpiece.',
  },
  {
    id: 'reveal',
    index: '02',
    label: 'Midnight Run',
    stage: 2,
    description: 'Studio deconstruction onto the midnight circuit.',
  },
  {
    id: 'engineering',
    index: '03',
    label: 'Cockpit',
    stage: 3,
    description: 'Continuous fly-through inside the moving 911 GT3 RS cabin.',
  },
  {
    id: 'configurator',
    index: '04',
    label: 'Studio Loop',
    stage: 4,
    description: 'Reverse architectural reassembly back into the gallery.',
  },
];
