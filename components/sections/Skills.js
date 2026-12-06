'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  SiReact, SiNextdotjs, SiTailwindcss, SiHtml5, SiCss,
  SiNodedotjs, SiExpress, SiPython, SiFastapi,
  SiMongodb, SiPostgresql, SiRedis,
  SiJavascript, SiTypescript,
  SiGraphql, SiDocker, SiGit, SiGithub,
} from 'react-icons/si';
import { TbApi, TbCode } from 'react-icons/tb';
import SectionHeading from '@/components/ui/SectionHeading';
import SkillBadge from '@/components/ui/SkillBadge';

/** Maps icon string names from data/skills.js to real react-icon components. */
export const iconMap = {
  SiReact, SiNextdotjs, SiTailwindcss, SiHtml5, SiCss,
  SiNodedotjs, SiExpress, SiPython, SiFastapi,
  SiMongodb, SiPostgresql, SiRedis,
  SiJavascript, SiTypescript,
  TbApi, TbCode, SiGraphql, SiDocker, SiGit, SiGithub,
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};
const badgeVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
};

export default function Skills({ skillCategories = [] }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', ...skillCategories.map((c) => c.category)];

  const filtered =
    activeCategory === 'All'
      ? skillCategories
      : skillCategories.filter((c) => c.category === activeCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-padding bg-slate-50 dark:bg-slate-800/50"
    >
      <div className="container-max mx-auto">
        <SectionHeading
          id="skills-heading"
          title="Skills & Technologies"
          subtitle="Tools and technologies I work with daily"
        />

        {/* Category filter tabs */}
        <div
          className="mb-8 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Filter skills by category"
        >
          {categories.map((cat, idx) => (
            <button
              key={`${cat}-${idx}`}
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-indigo-600 text-white shadow-sm dark:bg-indigo-500'
                  : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skill groups */}
        <div className="space-y-8">
          {filtered.map((group, gIdx) => (
            <motion.div
              key={`${group.category}-${gIdx}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800"
            >
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                {group.category}
              </h3>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2.5"
              >
                {group.items.map((skill, sIdx) => (
                  <motion.div key={`${skill.name}-${sIdx}`} variants={badgeVariants}>
                    <SkillBadge
                      name={skill.name}
                      IconComponent={iconMap[skill.icon] || TbCode}
                      color={group.color}
                    />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
