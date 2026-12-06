import fs from 'fs/promises';
import fsSync from 'fs';
import path from 'path';
import { skillCategories as defaultSkills } from '../data/skills.js';
import { projects as defaultProjects } from '../data/projects.js';
import { timeline as defaultTimeline } from '../data/experience.js';
import { getDb } from './db.js';

const DATA_FILE = path.join(process.cwd(), 'data', 'portfolio.json');

export const DEFAULT_PORTFOLIO = {
  profile: {
    name: 'Your Name',
    brandName: '<YourName />',
    role: 'Full Stack Developer',
    availabilityText: 'Available for opportunities',
    tagline:
      'I build fast, scalable web apps from database to UI — turning ideas into polished products with clean code and thoughtful design.',
    location: 'Your City, Country',
    email: 'you@example.com',
    photoUrl: 'https://placehold.co/400x400/6366f1/ffffff?text=Your+Photo',
    resumeUrl: '/resume.pdf',
    githubUrl: 'https://github.com/yourusername',
    linkedinUrl: 'https://linkedin.com/in/yourusername',
    twitterUrl: 'https://twitter.com/yourusername',
    bio: [
      "I'm a passionate Full Stack Developer with 3+ years of experience building robust, user-friendly web applications. I love working across the entire stack — crafting intuitive UIs with React and Next.js, architecting reliable back-ends with Node.js and Express, and designing scalable database schemas with MongoDB.",
      "When I'm not writing code, you'll find me exploring new technologies, contributing to open-source projects, or sharing what I've learned with the developer community. I'm always looking for interesting problems to solve and great teams to collaborate with.",
      'Currently available for full-time roles and interesting freelance projects. Feel free to reach out!',
    ],
    stats: [
      { label: 'Years Experience', value: '3+' },
      { label: 'Projects Completed', value: '20+' },
      { label: 'Technologies', value: '15+' },
      { label: 'Happy Clients', value: '10+' },
    ],
    contactIntro:
      "I'm currently open to new opportunities — full-time, contract, or interesting side projects. Response time is usually within 24 hours.",
    quickFacts: [
      '📍 Based in Your City, Country',
      '⏰ Available Mon–Fri, 9am–6pm IST',
      '💬 Fluent in English & Hindi',
      '🌐 Open to remote worldwide',
    ],
  },
  skillCategories: defaultSkills,
  projects: defaultProjects,
  timeline: defaultTimeline,
  hiddenSections: {},
};

// shortcut: file-backed JSON (data/portfolio.json) works on local/Node servers; upgrade to a DB (e.g. KV/Postgres) if deploying to serverless read-only hosts.
function normalizePortfolio(parsed) {
  return {
    profile: { ...DEFAULT_PORTFOLIO.profile, ...(parsed?.profile || {}) },
    skillCategories: Array.isArray(parsed?.skillCategories)
      ? parsed.skillCategories
      : DEFAULT_PORTFOLIO.skillCategories,
    projects: Array.isArray(parsed?.projects)
      ? parsed.projects
      : DEFAULT_PORTFOLIO.projects,
    timeline: Array.isArray(parsed?.timeline)
      ? parsed.timeline
      : DEFAULT_PORTFOLIO.timeline,
    hiddenSections:
      parsed?.hiddenSections && typeof parsed.hiddenSections === 'object'
        ? parsed.hiddenSections
        : {},
  };
}

export async function getPortfolio() {
  const db = await getDb();
  if (db) {
    try {
      const doc = await db.collection('portfolio').findOne({ _id: 'main' });
      return doc ? normalizePortfolio(doc) : DEFAULT_PORTFOLIO;
    } catch (err) {
      console.error('MongoDB read error:', err);
    }
  }

  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    return normalizePortfolio(JSON.parse(raw));
  } catch {
    return DEFAULT_PORTFOLIO;
  }
}

export function getPublicPortfolio(data) {
  const hiddenSections = data.hiddenSections || {};
  const rawResume = data.profile?.resumeUrl || '';
  const isLocalStatic = rawResume.startsWith('/') && !rawResume.startsWith('/api/uploads/');
  const resumeUrl =
    isLocalStatic && !fsSync.existsSync(path.join(process.cwd(), 'public', rawResume.slice(1)))
      ? ''
      : rawResume;

  return {
    hiddenSections,
    profile: {
      ...data.profile,
      resumeUrl,
      stats: (data.profile?.stats || []).filter((s) => !s.hidden),
    },
    skillCategories: (data.skillCategories || [])
      .filter((c) => !c.hidden)
      .map((c) => ({ ...c, items: (c.items || []).filter((i) => !i.hidden) }))
      .filter((c) => c.items.length > 0),
    projects: (data.projects || []).filter((p) => !p.hidden),
    timeline: (data.timeline || []).filter((t) => !t.hidden),
  };
}

export function sanitizeUrl(raw, fallback = '') {
  const val = String(raw ?? '').trim();
  if (!val) return '';
  if (val === '#' || val.startsWith('/') || val.startsWith('mailto:')) return val;
  if (/^https?:\/\//i.test(val)) return val;
  if (/^[a-z][a-z0-9+.-]*:/i.test(val)) return fallback; // reject javascript:, data:, etc.
  return `https://${val}`;
}

export function sanitizePortfolio(body) {
  const seenSlugs = new Set();
  const profile = { ...body.profile };
  for (const field of ['photoUrl', 'resumeUrl', 'githubUrl', 'linkedinUrl', 'twitterUrl']) {
    if (field in profile) profile[field] = sanitizeUrl(profile[field]);
  }

  return {
    profile,
    skillCategories: body.skillCategories.map((c) => ({
      ...c,
      items: Array.isArray(c.items) ? c.items : [],
    })),
    projects: body.projects.map((p, idx) => {
      const base =
        (p.slug || p.title || '')
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') || `project-${idx + 1}`;
      const slug = seenSlugs.has(base) ? `${base}-${idx + 1}` : base;
      seenSlugs.add(slug);
      return {
        ...p,
        slug,
        techStack: Array.isArray(p.techStack) ? p.techStack : [],
        image: sanitizeUrl(p.image),
        liveUrl: sanitizeUrl(p.liveUrl),
        githubUrl: sanitizeUrl(p.githubUrl),
      };
    }),
    timeline: body.timeline.map((item, idx) => ({
      ...item,
      id: item.id ?? idx + 1,
      highlights: Array.isArray(item.highlights) ? item.highlights : [],
    })),
    hiddenSections:
      body.hiddenSections && typeof body.hiddenSections === 'object' ? body.hiddenSections : {},
  };
}

export async function savePortfolio(data) {
  const db = await getDb();
  if (db) {
    await db
      .collection('portfolio')
      .updateOne({ _id: 'main' }, { $set: { ...data, updatedAt: new Date() } }, { upsert: true });
    return;
  }

  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  const tmpFile = `${DATA_FILE}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(data, null, 2), 'utf8');
  await fs.rename(tmpFile, DATA_FILE);
}
