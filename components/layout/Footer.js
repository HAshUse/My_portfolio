import Link from 'next/link';
import { FiGithub, FiLinkedin, FiMail, FiTwitter } from 'react-icons/fi';

const allFooterLinks = [
  { key: 'about', label: 'About', href: '/#about' },
  { key: 'skills', label: 'Skills', href: '/#skills' },
  { key: 'projects', label: 'Projects', href: '/#projects' },
  { key: 'experience', label: 'Experience', href: '/#experience' },
  { key: 'contact', label: 'Contact', href: '/#contact' },
];

export default function Footer({ profile = {}, hiddenSections = {} }) {
  const footerLinks = allFooterLinks.filter((l) => !hiddenSections[l.key]);
  const brandName = profile.brandName || '<YourName />';
  const name = profile.name || 'Your Name';
  const socialLinks = [
    profile.githubUrl && { label: 'GitHub', href: profile.githubUrl, Icon: FiGithub },
    profile.linkedinUrl && { label: 'LinkedIn', href: profile.linkedinUrl, Icon: FiLinkedin },
    profile.email && { label: 'Email', href: `mailto:${profile.email}`, Icon: FiMail },
    profile.twitterUrl && { label: 'Twitter', href: profile.twitterUrl, Icon: FiTwitter },
  ].filter(Boolean);

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900 print:hidden">
      <div className="container-max mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-3 md:flex-row md:justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="font-mono text-lg font-bold text-indigo-600 dark:text-indigo-400"
          >
            {brandName}
          </Link>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2" role="list">
              {footerLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-slate-500 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-3 border-t border-slate-100 pt-3 text-center dark:border-slate-800">
          <p className="text-xs text-slate-400 dark:text-slate-500">
            © {new Date().getFullYear()} {name}. Built with{' '}
            <span className="text-indigo-500">Next.js</span> &amp; Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
