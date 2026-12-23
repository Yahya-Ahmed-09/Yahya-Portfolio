import Figure from '../Figure';

export default function ImageBlock({ b, accent }) {
  return <Figure wide src={b.src} caption={b.caption} fig={b.fig} accent={accent} ratio="pj-r-wide" speed={0.16} label={`WIDE IMAGE — ${(b.caption || '').toUpperCase()}`} />;
}
