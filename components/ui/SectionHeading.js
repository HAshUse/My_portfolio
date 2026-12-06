'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

/**
 * Animated section heading with an optional subtitle.
 * Fades up on first scroll into view.
 */
export default function SectionHeading({ title, subtitle, centered = true, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className={cn(centered && 'text-center', 'mb-12', className)}
    >
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-lg text-slate-500 dark:text-slate-400">{subtitle}</p>
      )}
      {/* Accent underline */}
      <div
        className={cn(
          'mt-4 h-1 w-16 rounded-full bg-indigo-500',
          centered && 'mx-auto'
        )}
      />
    </motion.div>
  );
}
