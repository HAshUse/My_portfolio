# Personal Developer Portfolio

A clean, modern, fully responsive portfolio website built with **Next.js 15**, **Tailwind CSS**, and **Framer Motion**. Features dark/light mode, animated sections, a contact form, and project detail pages.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm 9+

### Local development

```bash
# 1. Install dependencies
npm install

# 2. Copy the environment file
copy .env.example .env.local   # Windows
# cp .env.example .env.local   # macOS/Linux

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📧 Contact Form Setup

The contact form uses [Resend](https://resend.com) to send emails.

1. Create a free account at [resend.com](https://resend.com) and get an API key.
2. Add your keys to `.env.local`:

```env
RESEND_API_KEY=re_xxxxxxxxxxxx
CONTACT_EMAIL=your@email.com
```

> If `RESEND_API_KEY` is not set, form submissions are logged to the console only — great for local development.

---

## ➕ How to Add a New Project

1. Open **`data/projects.js`**
2. Add a new object to the `projects` array:

```js
{
  slug: 'my-new-project',          // unique, URL-safe
  title: 'My New Project',
  description: 'Short one-liner description.',
  longDescription: `Longer multi-paragraph description shown on the detail page.`,
  techStack: ['React', 'Node.js'],
  image: '/images/projects/my-new-project.png', // drop image in /public/images/projects/
  liveUrl: 'https://example.com',
  githubUrl: 'https://github.com/you/repo',
  featured: false,                 // set to true to show on the home page (max 3 featured)
},
```

That's it — no other files need changing.

---

## ➕ How to Add a New Skill

1. Open **`data/skills.js`**
2. Find the right category (or add a new one) and add a new item:

```js
{ name: 'Prisma', icon: 'SiPrisma', level: 4 },
```

3. If you used a new icon, import it in **`components/sections/Skills.js`** and add it to `iconMap`.

---

## 🎨 Customising Content

| What to change | Where |
|---|---|
| Name, tagline, bio | `components/sections/Hero.js`, `components/sections/About.js` |
| Social links | `components/layout/Navbar.js`, `components/layout/Footer.js`, `components/sections/Contact.js` |
| Profile photo | Replace `public/images/profile-placeholder.jpg` and update the `src` in `components/sections/About.js` |
| Resume | Drop your PDF as `public/resume.pdf` |
| Colors & fonts | `tailwind.config.js` |
| SEO metadata | `app/layout.js` and per-page `metadata` exports |
| Timeline entries | `data/experience.js` |

---

## 🌐 Deploy to Vercel

1. Push your code to GitHub.
2. Go to [vercel.com](https://vercel.com) → **New Project** → import your repo.
3. Add environment variables in the Vercel dashboard:
   - `RESEND_API_KEY`
   - `CONTACT_EMAIL`
4. Click **Deploy** — done!

> Update `metadataBase` in `app/layout.js` and `BASE_URL` in `app/sitemap.js` with your real Vercel URL.

---

## 📁 Project Structure

```
app/                    Next.js App Router pages
├── layout.js           Root layout (fonts, theme, navbar, footer)
├── page.js             Home page
├── sitemap.js          Auto-generated XML sitemap
├── api/contact/        Contact form API route
└── projects/[slug]/    Project detail pages
components/
├── layout/             Navbar + Footer
├── sections/           Hero, About, Skills, Projects, Experience, Contact
├── ui/                 Button, ProjectCard, SkillBadge, etc.
└── providers/          ThemeProvider
data/                   Edit these to change all content
├── projects.js
├── skills.js
└── experience.js
lib/utils.js            Shared utilities (cn, colorMap)
public/                 Static assets (images, resume.pdf, robots.txt)
```

---

## 📄 License

MIT — feel free to use this as a template for your own portfolio.
