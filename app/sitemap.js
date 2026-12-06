import { getPortfolio, getPublicPortfolio } from '@/lib/portfolio';

const BASE_URL = 'https://your-portfolio.vercel.app'; // ← replace with your domain

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const { projects, hiddenSections } = getPublicPortfolio(await getPortfolio());
  const staticRoutes = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    ...(!hiddenSections.projects
      ? [{ url: `${BASE_URL}/projects`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 }]
      : []),
  ];

  const projectRoutes = hiddenSections.projects
    ? []
    : projects.map((p) => ({
        url: `${BASE_URL}/projects/${p.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.6,
      }));

  return [...staticRoutes, ...projectRoutes];
}
