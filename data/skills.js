/**
 * Skills data file — grouped by category.
 * To add a skill: find the right category object and add an entry to its `items` array.
 * Each item needs: name (string), icon (react-icons component name as string), level (1-5).
 *
 * Icon names come from react-icons. Browse at https://react-icons.github.io/react-icons
 * Use the full icon identifier, e.g. "SiReact" from "react-icons/si".
 */

export const skillCategories = [
  {
    category: 'Frontend',
    color: 'indigo', // used for badge accent colour
    items: [
      { name: 'React', icon: 'SiReact', level: 5 },
      { name: 'Next.js', icon: 'SiNextdotjs', level: 5 },
      { name: 'Tailwind CSS', icon: 'SiTailwindcss', level: 4 },
      { name: 'HTML5', icon: 'SiHtml5', level: 5 },
      { name: 'CSS3', icon: 'SiCss', level: 4 },
    ],
  },
  {
    category: 'Backend',
    color: 'cyan',
    items: [
      { name: 'Node.js', icon: 'SiNodedotjs', level: 5 },
      { name: 'Express.js', icon: 'SiExpress', level: 5 },
      { name: 'Python', icon: 'SiPython', level: 4 },
      { name: 'FastAPI', icon: 'SiFastapi', level: 3 },
    ],
  },
  {
    category: 'Database',
    color: 'emerald',
    items: [
      { name: 'MongoDB', icon: 'SiMongodb', level: 5 },
      { name: 'PostgreSQL', icon: 'SiPostgresql', level: 3 },
      { name: 'Redis', icon: 'SiRedis', level: 3 },
    ],
  },
  {
    category: 'Languages',
    color: 'violet',
    items: [
      { name: 'JavaScript', icon: 'SiJavascript', level: 5 },
      { name: 'Python', icon: 'SiPython', level: 4 },
      { name: 'TypeScript', icon: 'SiTypescript', level: 3 },
    ],
  },
  {
    category: 'API & Tools',
    color: 'amber',
    items: [
      { name: 'REST APIs', icon: 'TbApi', level: 5 },
      { name: 'GraphQL', icon: 'SiGraphql', level: 3 },
      { name: 'Docker', icon: 'SiDocker', level: 3 },
      { name: 'Git', icon: 'SiGit', level: 5 },
      { name: 'GitHub', icon: 'SiGithub', level: 5 },
    ],
  },
];
