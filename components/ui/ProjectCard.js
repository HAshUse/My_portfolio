'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import Button from '@/components/ui/Button';
import Link from 'next/link';

/** Project card shown in the grid on the Projects section and /projects page. */
export default function ProjectCard({ project, index = 0 }) {
  const {
    slug,
    title,
    description,
    techStack = [],
    image,
    liveUrl,
    githubUrl,
  } = project;
  const imgSrc = image || 'https://placehold.co/800x450/6366f1/ffffff?text=Project';

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800"
    >
      {/* Project image */}
      <Link href={`/projects/${slug}`} aria-label={`View details for ${title}`}>
        <div className="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-700">
          <Image
            src={imgSrc}
            alt={`Screenshot of ${title}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <Link href={`/projects/${slug}`}>
          <h3 className="mb-2 text-lg font-bold text-slate-900 transition-colors hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400">
            {title}
          </h3>
        </Link>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          {description}
        </p>

        {/* Tech tags */}
        <div className="mb-4 flex flex-wrap gap-1.5">
          {(techStack || []).map((tech, idx) => (
            <span
              key={`${tech}-${idx}`}
              className="rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-xs text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        {(liveUrl || githubUrl) && (
          <div className="flex gap-2">
            {liveUrl && (
              <Button href={liveUrl} variant="primary" size="sm" external className="flex-1 justify-center">
                <FiExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </Button>
            )}
            {githubUrl && (
              <Button href={githubUrl} variant="outline" size="sm" external className="flex-1 justify-center">
                <FiGithub className="h-3.5 w-3.5" />
                GitHub
              </Button>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}
