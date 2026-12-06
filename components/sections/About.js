'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiDownload, FiMapPin, FiMail } from 'react-icons/fi';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

const defaultStats = [
  { label: 'Years Experience', value: '3+' },
  { label: 'Projects Completed', value: '20+' },
  { label: 'Technologies', value: '15+' },
  { label: 'Happy Clients', value: '10+' },
];

export default function About({ profile = {} }) {
  const {
    name = 'Your Name',
    photoUrl = 'https://placehold.co/400x400/6366f1/ffffff?text=Your+Photo',
    location = 'Your City, Country',
    email = 'you@example.com',
    resumeUrl = '/resume.pdf',
    bio = [],
    stats = defaultStats,
  } = profile;

  const paragraphs = Array.isArray(bio) ? bio : String(bio).split('\n').filter(Boolean);

  return (
    <section id="about" aria-labelledby="about-heading" className="section-padding bg-white dark:bg-slate-900">
      <div className="container-max mx-auto">
        <SectionHeading
          id="about-heading"
          title="About Me"
          subtitle="A little bit about who I am and what I do"
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Decorative frame */}
              <div
                aria-hidden="true"
                className="absolute -left-4 -top-4 h-full w-full rounded-2xl border-2 border-indigo-200 dark:border-indigo-800"
              />
              <div className="relative h-72 w-72 overflow-hidden rounded-2xl bg-slate-100 shadow-lg sm:h-80 sm:w-80 dark:bg-slate-800">
                <Image
                  src={photoUrl || 'https://placehold.co/400x400/6366f1/ffffff?text=Your+Photo'}
                  alt={`A photo of ${name}`}
                  fill
                  sizes="(max-width: 640px) 288px, 320px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-5"
          >
            <div className="flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <FiMapPin className="h-4 w-4 text-indigo-500" />
                {location}
              </span>
              <span className="flex items-center gap-1.5">
                <FiMail className="h-4 w-4 text-indigo-500" />
                {email}
              </span>
            </div>

            <div className="space-y-4 text-slate-600 dark:text-slate-300">
              {paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {resumeUrl && (
              <Button href={resumeUrl} variant="primary" size="md" external download className="self-start">
                <FiDownload className="h-4 w-4" />
                Download Resume
              </Button>
            )}
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {stats.map(({ label, value }) => (
            <div
              key={label}
              className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-center dark:border-slate-700 dark:bg-slate-800"
            >
              <p className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">
                {value}
              </p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
