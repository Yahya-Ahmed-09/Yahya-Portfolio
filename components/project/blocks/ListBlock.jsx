import BlockLabel from './BlockLabel';
const pad2 = (n) => String(n).padStart(2, '0');

export default function ListBlock({ b }) {
  return (
    <div className="pj-row">
      <BlockLabel num={b.num} label={b.label} />
      <div className="pj-col">
        {b.title && <h2 className="rv pj-h">{b.title}</h2>}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {(b.items || []).map((it, k) => {
            const d = `${(k * 0.08).toFixed(2)}s`, d2 = `${(k * 0.08 + 0.08).toFixed(2)}s`;
            return (
              <div key={k} data-cursor="link" className="pj-list-item">
                <span className="ln pj-rule" style={{ transitionDelay: d }} />
                <span className="pj-list-n">{pad2(k + 1)}</span>
                <span className="rv pj-list-title" style={{ transitionDelay: d }}>{it.title}</span>
                <span className="rv pj-list-text" style={{ transitionDelay: d2 }}>{it.text}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
