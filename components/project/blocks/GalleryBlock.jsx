import Figure from '../Figure';

// Two-up (or more) images; every second image is offset and moves at a different parallax speed.
export default function GalleryBlock({ b, accent }) {
  return (
    <div className="pj-gal">
      {(b.images || []).map((im, k) => (
        <Figure key={k} src={im.src} caption={im.caption} fig={im.fig} accent={accent} ratio="pj-r-tall" speed={k % 2 ? 0.2 : 0.08} delay={k * 0.15}
          className={k % 2 ? 'pj-gal-off' : ''} label={`DETAIL — ${(im.caption || '').toUpperCase()}`} />
      ))}
    </div>
  );
}
