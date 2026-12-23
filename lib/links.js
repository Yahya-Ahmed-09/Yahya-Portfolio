// Client-safe link helper (no fs). Decides where a project card goes.
export function projectLink(p) {
  const external = p.mode === 'external';
  return {
    external,
    href: external ? p.url || '#' : `/work/${p.slug}`,
    target: external ? '_blank' : undefined,
    rel: external ? 'noopener noreferrer' : undefined,
    cursor: external ? 'open' : 'view',
    icon: external ? '↗' : '→'
  };
}
