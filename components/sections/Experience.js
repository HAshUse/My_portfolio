'use client';

import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import TimelineItem from '@/components/ui/TimelineItem';
export default function Experience({ timeline = [] }) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-padding bg-slate-50 dark:bg-slate-800/50"
    >
      <div className="container-max mx-auto">
        <SectionHeading
          id="experience-heading"
          title="Experience & Education"
          subtitle="My professional journey so far"
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-3xl"
        >
          {timeline.map((item, index) => (
            <TimelineItem key={item.id} item={item} isLast={index === timeline.length - 1} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
