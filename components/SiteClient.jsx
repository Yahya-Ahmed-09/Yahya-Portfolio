'use client';
import dynamic from 'next/dynamic';

// The experience relies on window size, WebGL and pointer APIs, so it renders on the client only.
const Site = dynamic(() => import('./Site'), { ssr: false, loading: () => <div style={{ position: 'fixed', inset: 0, background: '#050505' }} /> });

export default function SiteClient() {
  return <Site />;
}
