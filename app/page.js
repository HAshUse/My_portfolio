import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Contact from '@/components/sections/Contact';
import { getPortfolio, getPublicPortfolio } from '@/lib/portfolio';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const { profile, skillCategories, projects, timeline, hiddenSections } = getPublicPortfolio(
    await getPortfolio()
  );

  return (
    <>
      {!hiddenSections.hero && <Hero profile={profile} />}
      {!hiddenSections.about && <About profile={profile} />}
      {!hiddenSections.skills && <Skills skillCategories={skillCategories} />}
      {!hiddenSections.projects && <Projects projects={projects} />}
      {!hiddenSections.experience && <Experience timeline={timeline} />}
      {!hiddenSections.contact && <Contact profile={profile} />}
    </>
  );
}
