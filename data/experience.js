/**
 * Experience & Education data file.
 * To add an entry: copy an object and edit the fields.
 * `type` is either "work" or "education".
 */

export const timeline = [
  {
    id: 1,
    type: 'work',
    role: 'Full Stack Developer',
    organisation: 'Your Company Name',
    period: 'Jan 2023 — Present',
    location: 'Remote',
    description:
      'Built and maintained scalable web applications using React, Next.js, and Node.js. Led API design and database optimisation efforts that reduced average query time by 40%.',
    highlights: [
      'Architected a microservices-based e-commerce platform handling 10k+ daily transactions.',
      'Mentored 2 junior developers and introduced code-review best practices.',
      'Integrated CI/CD pipelines with GitHub Actions, cutting release time in half.',
    ],
  },
  {
    id: 2,
    type: 'work',
    role: 'Junior Web Developer',
    organisation: 'Previous Company Name',
    period: 'Jun 2021 — Dec 2022',
    location: 'Your City',
    description:
      'Developed RESTful APIs and React front-ends for client projects. Collaborated in an Agile team of 6 developers.',
    highlights: [
      'Delivered 8 client projects on time and within budget.',
      'Improved Lighthouse performance scores from ~60 to 90+ on two production sites.',
      'Introduced automated unit testing with Jest, reaching 80% coverage.',
    ],
  },
  {
    id: 3,
    type: 'education',
    role: 'Bachelor of Technology — Computer Science',
    organisation: 'Your University Name',
    period: '2017 — 2021',
    location: 'Your City',
    description:
      'Graduated with Honours. Specialised in software engineering, data structures, and distributed systems.',
    highlights: [
      'Final-year project: Distributed file storage system built with Node.js.',
      'Vice-president of the university coding club.',
      'GPA: 8.5 / 10',
    ],
  },
];
