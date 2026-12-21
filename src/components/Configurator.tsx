import { useContext } from 'react';
import { factory, FinishContext, finishes, type Finish } from '../config/finish';
import type { CameraShotId } from '../scene/camera/cameraPresets';

const groups = [
  ['paint', 'Body colour', 'hero'],
  ['wheels', 'Wheel finish', 'wheel-macro'],
  ['brakes', 'Calipers', 'wheel-macro'],
  ['carbon', 'Weissach carbon', 'weissach-top'],
] as const;

export function Configurator({ change, view }: {
  change: (finish: Finish) => void;
  view: (shot: CameraShotId) => void;
}) {
  const finish = useContext(FinishContext);
  return <div className="atelier">
    <div className="atelier-head">
      <h2 className="t-display">Build yours</h2>
      <button onClick={() => { change(factory); view('hero'); }}>Reset ↺</button>
    </div>
    {groups.map(([key, label, shot]) => (
      <div className="finish-row" role="group" aria-label={label} key={key}>
        <div className="finish-label">{label}<strong key={finish[key]}>{finishes[key][finish[key]][0]}</strong></div>
        <div className="samples">
          {finishes[key].map(([name, color], index) => (
            <button key={name} title={name} aria-label={name} aria-pressed={finish[key] === index}
              onClick={() => { change({ ...finish, [key]: index }); view(shot); }}>
              {color ? <span style={{ backgroundColor: color }} /> : name}
            </button>
          ))}
        </div>
      </div>
    ))}
    <button className="btn-primary" onClick={() => view('hero')}>View full car ↗</button>
  </div>;
}
