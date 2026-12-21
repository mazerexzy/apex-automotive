import { assetUrl } from './assetUrl';
import { finishes, type Finish } from './finish';

function listing(id: string, year: number, km: number, price: number, finish: Finish, description: string) {
  return { id, year, km, price, finish, description, name: finishes.paint[finish.paint][0] };
}

export const inventory = [
  listing('guards-red', 2024, 1840, 349000, { paint: 1, wheels: 1, brakes: 1, carbon: 0 },
    'Carmine Red runs deep across the flared arches to the rear wing. Aurum wheels pick up the warmth of the lacquer, with yellow calipers visible between the spokes.'),
  listing('chalk', 2025, 320, 382000, { paint: 2, wheels: 3, brakes: 0, carbon: 1 },
    'Chalk makes the carbon panels stand out from the bodywork. Satin trim and graphite wheels keep the palette subdued, with a flash of red at the brakes.'),
  listing('shark-blue', 2023, 6200, 315000, { paint: 3, wheels: 2, brakes: 1, carbon: 0 },
    'Silver wheels frame yellow calipers against Gentian Blue Metallic. Gloss carbon catches the light across the roof and follows the line of the rear wing.'),
  listing('slate-metallic', 2024, 2900, 337000, { paint: 0, wheels: 0, brakes: 0, carbon: 0 },
    'Our studio car pairs Vanadium Grey Metallic with titanium-finish wheels. The cool pewter body shifts from liquid silver to deep graphite across the rear haunches.'),
  listing('python-green', 2025, 850, 365000, { paint: 4, wheels: 3, brakes: 2, carbon: 1 },
    'Oak Green Metallic traces the wide arches and the edges of the wing. Black calipers sit behind graphite spokes, leaving the coveted PTS emerald-gold finish in focus.'),
  listing('jet-black', 2023, 4700, 329000, { paint: 5, wheels: 1, brakes: 0, carbon: 0 },
    'Jet Black Metallic blends the body and exposed carbon into one obsidian silhouette. The contrast comes from the Aurum wheels and the red calipers behind them.'),
];

export type Vehicle = typeof inventory[number];
export const number = (value: number) => value.toLocaleString('en-GB');
export const photo = (car: Vehicle, shot: number) => assetUrl('/collection/' + car.id + '-' + shot + '.webp');
