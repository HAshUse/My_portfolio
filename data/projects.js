/**
 * Projects data file.
 * To add a new project: copy an existing entry, change the fields, and add it to the array.
 * `slug` must be unique — it becomes the URL: /projects/[slug]
 */

export const projects = [
  {
    slug: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    description:
      'A full-featured online store with product listings, cart, checkout, and admin dashboard.',
    longDescription: `A production-ready e-commerce platform built with Next.js on the frontend and a RESTful
Node.js/Express.js backend. Features include product search and filtering, a persistent shopping
cart, Stripe-powered checkout, JWT-authenticated admin panel for inventory management, and
MongoDB for flexible product data storage. Fully responsive and optimised for Core Web Vitals.`,
    techStack: ['Next.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'Stripe'],
    image: 'https://placehold.co/800x450/6366f1/ffffff?text=E-Commerce+Platform',
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    slug: 'task-management-app',
    title: 'Task Management App',
    description:
      'A Kanban-style task manager with drag-and-drop boards, real-time updates, and team collaboration.',
    longDescription: `A collaborative project management tool inspired by Trello. Users can create boards, lists,
and cards, drag tasks across columns, assign due dates, and add comments. Secure JWT authentication
protects all routes. The Express.js REST API stores data in MongoDB and uses optimistic updates on
the React frontend for a snappy, native-app feel.`,
    techStack: ['React', 'Express.js', 'MongoDB', 'JWT Auth', 'React DnD'],
    image: 'https://placehold.co/800x450/06b6d4/ffffff?text=Task+Management+App',
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    slug: 'realtime-chat-app',
    title: 'Real-Time Chat App',
    description:
      'Instant messaging with rooms, online presence indicators, and persistent message history.',
    longDescription: `A real-time chat application supporting multiple chat rooms, one-to-one direct messages,
and live "user is typing" indicators. Built with Socket.io for bidirectional WebSocket communication,
React for the UI, and MongoDB to persist message history. Users can upload avatars and see
who is currently online in each room.`,
    techStack: ['React', 'Node.js', 'Express.js', 'Socket.io', 'MongoDB'],
    image: 'https://placehold.co/800x450/8b5cf6/ffffff?text=Real-Time+Chat+App',
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    slug: 'rest-api-service',
    title: 'REST API Service',
    description:
      'A scalable REST API boilerplate with auth, rate limiting, caching, and Swagger documentation.',
    longDescription: `A battle-tested REST API starter kit designed for rapid product development. Includes
JWT + Refresh Token authentication, role-based access control, Redis caching, request rate
limiting, centralised error handling, and auto-generated Swagger/OpenAPI documentation. Thoroughly
tested with Jest and deployed via Docker Compose.`,
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'Swagger', 'Redis', 'Docker'],
    image: 'https://placehold.co/800x450/f59e0b/ffffff?text=REST+API+Service',
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
  {
    slug: 'data-dashboard',
    title: 'Data Analytics Dashboard',
    description:
      'An interactive analytics dashboard with real-time charts, filters, and CSV export.',
    longDescription: `A data visualisation platform with a Python FastAPI backend that processes and aggregates
large datasets, and a React frontend that renders interactive charts using Recharts. Users can
filter by date range, export data as CSV, and configure custom KPI widgets. The dashboard auto-refreshes
every 30 seconds for near-real-time insights.`,
    techStack: ['Python', 'FastAPI', 'React', 'Recharts', 'PostgreSQL'],
    image: 'https://placehold.co/800x450/10b981/ffffff?text=Data+Dashboard',
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
];
