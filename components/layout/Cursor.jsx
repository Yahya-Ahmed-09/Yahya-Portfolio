'use client';
const E = 'cubic-bezier(.19,1,.22,1)';
// Desktop-only cursor. Elements opt in to states with data-cursor="link | view | open | drag".
export default function Cursor() {
  return (
    <>
      <div data-ref="ring" style={{ position: 'fixed', left: 0, top: 0, width: 34, height: 34, margin: '-17px 0 0 -17px', borderRadius: '50%', border: '1px solid rgba(245,245,242,0.5)', zIndex: 200, pointerEvents: 'none', display: 'none', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.14em', color: '#050505', boxSizing: 'border-box', transition: `width .4s ${E}, height .4s ${E}, margin .4s ${E}, background .3s, border-color .3s` }}>
        <span data-ref="ringL" />
      </div>
      <div data-ref="dot" style={{ position: 'fixed', left: 0, top: 0, width: 6, height: 6, margin: '-3px 0 0 -3px', borderRadius: '50%', background: '#F5F5F2', zIndex: 201, pointerEvents: 'none', display: 'none', mixBlendMode: 'difference' }} />
    </>
  );
}
