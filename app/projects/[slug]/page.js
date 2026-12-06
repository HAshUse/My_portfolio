import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FiArrowLeft, FiExternalLink, FiGithub } from 'react-icons/fi';
import Button from '@/components/ui/Button';
import { getPortfolio, getPublicPortfolio } from '@/lib/portfolio';

export const dynamic = 'force-dynamic';

/** Dynamic OG metadata per project. */
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { projects, hiddenSections } = getPublicPortfolio(await getPortfolio());
  if (hiddenSections.projects) return {};
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [{ url: project.image }],
    },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const { projects, hiddenSections } = getPublicPortfolio(await getPortfolio());
  if (hiddenSections.projects) notFound();
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const {
    title,
    description,
    longDescription = '',
    techStack = [],
    image,
    liveUrl,
    githubUrl,
  } = project;
  const imgSrc = image || 'https://placehold.co/800x450/6366f1/ffffff?text=Project';

  return (
    <article className="section-padding pt-28">
      <div className="container-max mx-auto max-w-4xl">
        {/* Back link */}
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
        >
          <FiArrowLeft className="h-4 w-4" />
          All Projects
        </Link>

        {/* Hero image */}
        <div className="relative mb-8 h-64 w-full overflow-hidden rounded-2xl bg-slate-100 shadow-md sm:h-80 lg:h-96 dark:bg-slate-800">
          <Image
            src={imgSrc}
            alt={`Screenshot of ${title}`}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
            priority
          />
        </div>

        {/* Title + actions */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            {title}
          </h1>
          <div className="flex shrink-0 gap-3">
            {liveUrl && (
              <Button href={liveUrl} variant="primary" size="md" external>
                <FiExternalLink className="h-4 w-4" />
                Live Demo
              </Button>
            )}
            {githubUrl && (
              <Button href={githubUrl} variant="outline" size="md" external>
                <FiGithub className="h-4 w-4" />
                GitHub
              </Button>
            )}
          </div>
        </div>

        {/* Tech stack */}
        <div className="mb-8 flex flex-wrap gap-2">
          {(techStack || []).map((tech, idx) => (
            <span
              key={`${tech}-${idx}`}
              className="rounded-md bg-indigo-50 px-3 py-1 font-mono text-sm text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Description */}
        <div className="prose prose-slate max-w-none dark:prose-invert">
          <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            {description}
          </p>
          <div className="mt-6 space-y-4 text-slate-600 dark:text-slate-300">
            {longDescription.split('\n').filter(Boolean).map((para, i) => (
              <p key={i} className="leading-relaxed">
                {para.trim()}
              </p>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
