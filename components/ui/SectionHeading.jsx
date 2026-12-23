// Section label + split-reveal heading. `lines` comes from JSON: [{ text, outline? }]
export default function SectionHeading({ num, label, lines, aside, children, h2Style }) {
  return (
    <div className="sec-head">
      <div>
        <span data-scr="1" className="mono">{`(${num}) — ${label}`}</span>
        <h2 className="h2" style={h2Style}>
          {lines.map((l, i) => (
            <span key={i} className="line">
              <span data-split="1" className={l.outline ? 'outline' : undefined}>{l.text}</span>
            </span>
          ))}
        </h2>
      </div>
      {aside ? <span data-scr="1" className="mono">{aside}</span> : children}
    </div>
  );
}
