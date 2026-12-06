'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import SectionHeading from '@/components/ui/SectionHeading';
import ProjectCard from '@/components/ui/ProjectCard';
import Button from '@/components/ui/Button';
export default function Projects({ projects = [] }) {
  const featuredProjects = projects.filter((p) => p.featured);
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-padding bg-white dark:bg-slate-900"
    >
      <div className="container-max mx-auto">
        <SectionHeading
          id="projects-heading"
          title="Featured Projects"
          subtitle="A selection of my recent work"
        />

        {/* Project grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>

        {/* View all button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 text-center"
        >
          <Button href="/projects" variant="outline" size="lg">
            View All Projects
            <FiArrowRight className="h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
