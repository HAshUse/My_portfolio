import { notFound } from 'next/navigation';
import SectionHeading from '@/components/ui/SectionHeading';
import ProjectCard from '@/components/ui/ProjectCard';
import { getPortfolio, getPublicPortfolio } from '@/lib/portfolio';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const { profile } = await getPortfolio();
  return {
    title: 'All Projects',
    description: `Browse all projects built by ${profile.name} — full-stack web apps, APIs, and dashboards.`,
  };
}

export default async function ProjectsPage() {
  const { projects, hiddenSections } = getPublicPortfolio(await getPortfolio());
  if (hiddenSections.projects) notFound();

  return (
    <div className="section-padding pt-28">
      <div className="container-max mx-auto">
        <SectionHeading
          title="All Projects"
          subtitle={`${projects.length} projects — click any card to read more`}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
