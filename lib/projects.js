// Server-only: loads case-study content for /work/[slug].
import fs from 'fs';
import path from 'path';
import projects from '@/content/projects.json';

const DIR = path.join(process.cwd(), 'content', 'projects');

export const allProjects = () => projects.items;
export const pageProjects = () => projects.items.filter((p) => p.mode === 'page');

export function getProject(slug) {
  const base = projects.items.find((p) => p.slug === slug && p.mode === 'page');
  if (!base) return null;
  const file = path.join(DIR, `${slug}.json`);
  const detail = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  return { ...base, ...detail, blocks: detail.blocks || [], meta: detail.meta || [] };
}

export function getNext(slug) {
  const list = projects.items, i = list.findIndex((p) => p.slug === slug);
  return list[(i + 1) % list.length];
}
