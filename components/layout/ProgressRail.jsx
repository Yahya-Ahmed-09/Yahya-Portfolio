'use client';
import { useStore } from '@/lib/store';
export default function ProgressRail() {
  const m = useStore((s) => s.mobile);
  if (m) return null;
  return (
    <div style={{ position: 'fixed', right: 'clamp(10px,1.4vw,22px)', top: '50%', transform: 'translateY(-50%)', zIndex: 80, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, pointerEvents: 'none' }}>
      <span style={{ width: 1, height: 120, background: 'rgba(245,245,242,0.15)', position: 'relative', display: 'block' }}>
        <span data-ref="prog" style={{ position: 'absolute', left: 0, top: 0, width: 1, height: '100%', background: '#F5F5F2', transformOrigin: 'top', transform: 'scaleY(0)', display: 'block' }} />
      </span>
      <span data-ref="progN" className="mono" style={{ fontSize: 9, letterSpacing: '0.1em' }}>000</span>
    </div>
  );
}
