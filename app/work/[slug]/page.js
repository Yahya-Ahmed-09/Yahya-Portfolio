import { notFound } from 'next/navigation';
import { getProject, getNext, pageProjects, allProjects } from '@/lib/projects';
import site from '@/content/site.json';
import ProjectPage from '@/components/project/ProjectPage';

// Only projects with mode "page" get a route; external ones link straight to their domain.
export const dynamicParams = false;

export function generateStaticParams() {
  return pageProjects().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const p = getProject(params.slug);
  if (!p) return {};
  const title = `${p.name} — ${site.name}`;
  return {
    title,
    description: p.summary || p.description,
    openGraph: { title, description: p.summary || p.description, images: p.cover?.src ? [p.cover.src] : [] }
  };
}

export default function Page({ params }) {
  const project = getProject(params.slug);
  if (!project) notFound();
  return <ProjectPage project={project} next={getNext(params.slug)} total={allProjects().length} />;
}
