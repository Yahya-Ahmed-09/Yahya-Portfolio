export default function BlockLabel({ num, label, sticky = true }) {
  if (!label) return <div />;
  return (
    <div className={sticky ? 'pj-label' : 'pj-label pj-label-static'}>
      <span className="mono accent">{num}</span>
      <span className="rv pj-label-text">{label}</span>
    </div>
  );
}
