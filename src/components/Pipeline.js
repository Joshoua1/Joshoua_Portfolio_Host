import { useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

const stages = [
  ['Ingest', 'Collect raw records from source systems.'],
  ['Transform', 'Clean, deduplicate and join records with Spark SQL.'],
  ['Report', 'Serve curated datasets to Power BI dashboards.']
];

export default function Pipeline() {
  const [stage, setStage] = useState(1);
  const [angle, setAngle] = useState(-36);
  const drag = useRef(null);
  return <figure className="pipeline" aria-label="Interactive data pipeline">
    <div className="stage" style={{ '--rotation': angle + 'deg' }}
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return;
        drag.current = { x: event.clientX, angle };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={event => {
        if (drag.current && event.isPrimary) {
          setAngle(Math.max(-180, Math.min(180, drag.current.angle + (event.clientX - drag.current.x) * 0.7)));
        }
      }}
      onLostPointerCapture={() => { drag.current = null; }}>
      <div className="assembly" aria-hidden="true">
        {stages.map(([name], index) =>
          <div key={name} className={'slab level-' + index + (index === stage ? ' lit' : '')}>
            <i className="surface"/><i className="base"/>
            {[0, 90, 180, 270].map(turn =>
              <i key={turn} className="edge" style={{ '--turn': turn + 'deg' }}/>)}
          </div>
        )}
      </div>
    </div>
    <div className="rotation">
      <label>Rotate <input type="range" min="-180" max="180"
        value={Math.round(angle)}
        onChange={e => setAngle(Number(e.target.value))}/></label>
      <button aria-label="Reset rotation" onClick={() => setAngle(-36)}><RotateCcw size={16}/></button>
    </div>
    <div className="steps" role="group" aria-label="Pipeline stage">
      {stages.map(([name], index) =>
        <button key={name} aria-pressed={stage === index} onClick={() => setStage(index)}>{name}</button>)}
    </div>
    <figcaption aria-live="polite">{stages[stage][1]}</figcaption>
  </figure>;
}
