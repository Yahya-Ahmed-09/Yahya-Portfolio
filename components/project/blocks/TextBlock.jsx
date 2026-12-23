import BlockLabel from './BlockLabel';

export default function TextBlock({ b }) {
  return (
    <div className="pj-row">
      <BlockLabel num={b.num} label={b.label} />
      <div className="pj-col">
        {b.lead && (
          <p data-words="1" className="pj-lead">
            {b.lead.split(' ').map((w, i) => <span key={i} data-w="1">{w} </span>)}
          </p>
        )}
        {b.title && <h2 className="rv pj-h">{b.title}</h2>}
        {b.paragraphs?.length > 0 && (
          <div className="pj-paras">
            {b.paragraphs.map((t, k) => <p key={k} className="rv pj-p" style={{ transitionDelay: `${k * 0.1}s` }}>{t}</p>)}
          </div>
        )}
      </div>
    </div>
  );
}
