'use client';

import { motion } from 'framer-motion';
import { FiArrowDown, FiGithub, FiLinkedin } from 'react-icons/fi';
import Button from '@/components/ui/Button';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Hero({ profile = {} }) {
  const {
    name = 'Your Name',
    role = 'Full Stack Developer',
    availabilityText = 'Available for opportunities',
    tagline = 'I build fast, scalable web apps from database to UI — turning ideas into polished products with clean code and thoughtful design.',
    resumeUrl = '/resume.pdf',
    githubUrl = 'https://github.com/yourusername',
    linkedinUrl = 'https://linkedin.com/in/yourusername',
  } = profile;

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16"
    >
      {/* Background gradient blob */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/20" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/15" />
      </div>

      <div className="container-max section-padding w-full text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500" />
              </span>
              {availabilityText}
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl font-extrabold leading-tight text-slate-900 dark:text-white sm:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent">
              {name}
            </span>
          </motion.h1>

          {/* Role */}
          <motion.p
            variants={itemVariants}
            className="text-xl font-semibold text-slate-600 dark:text-slate-300 sm:text-2xl"
          >
            {role}
          </motion.p>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-lg text-slate-500 dark:text-slate-400"
          >
            {tagline}
          </motion.p>

          {/* CTA buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-3">
            <Button href="/#projects" variant="primary" size="lg">
              View Projects
            </Button>
            <Button href="/#contact" variant="outline" size="lg">
              Contact Me
            </Button>
            {resumeUrl && (
              <Button href={resumeUrl} variant="ghost" size="lg" external download>
                <FiArrowDown className="h-4 w-4" />
                Resume
              </Button>
            )}
          </motion.div>

          {/* Social links */}
          <motion.div variants={itemVariants} className="flex items-center gap-4">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="text-slate-500 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
              >
                <FiGithub className="h-6 w-6" />
              </a>
            )}
            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-slate-500 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
              >
                <FiLinkedin className="h-6 w-6" />
              </a>
            )}
          </motion.div>

          {/* Scroll hint */}
          <motion.a
            variants={itemVariants}
            href="/#about"
            aria-label="Scroll to About section"
            className="mt-8 flex flex-col items-center gap-1 text-xs text-slate-400 hover:text-indigo-500 dark:text-slate-500"
          >
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <FiArrowDown className="h-5 w-5" />
            </motion.span>
            Scroll down
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
