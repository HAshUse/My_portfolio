import Link from 'next/link';
import {
  FiArrowLeft,
  FiDownload,
  FiExternalLink,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
} from 'react-icons/fi';
import Button from '@/components/ui/Button';
import PrintButton from '@/components/ui/PrintButton';
import { getPortfolio, getPublicPortfolio } from '@/lib/portfolio';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const { profile } = await getPortfolio();
  return {
    title: 'Resume',
    description: `Resume and background for ${profile.name} — ${profile.role}.`,
  };
}

export default async function ResumePage() {
  const { profile, skillCategories, timeline, projects, hiddenSections } = getPublicPortfolio(
    await getPortfolio()
  );

  const bioParagraphs = Array.isArray(profile.bio)
    ? profile.bio
    : String(profile.bio || '').split('\n').filter(Boolean);

  return (
    <div className="section-padding pt-28 print:p-0">
      <div className="container-max mx-auto max-w-4xl space-y-6">
        {/* Top action bar (hidden when printing) */}
        <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
          >
            <FiArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <PrintButton />
            {profile.resumeUrl && (
              <Button href={profile.resumeUrl} variant="primary" size="md" external download>
                <FiDownload className="h-4 w-4" />
                Download PDF
              </Button>
            )}
          </div>
        </div>

        {/* Resume sheet */}
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800/80 print:rounded-none print:border-0 print:bg-white print:shadow-none">
          {/* Top accent bar */}
          <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 to-cyan-500 print:hidden" />

          <div className="space-y-8 p-6 sm:p-10 print:p-0">
            {/* Header */}
            <header className="border-b border-slate-200 pb-6 dark:border-slate-700">
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                {profile.name}
              </h1>
              <p className="mt-1 text-lg font-semibold text-indigo-600 dark:text-indigo-400">
                {profile.role}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
                {profile.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <FiMapPin className="h-4 w-4 text-indigo-500" />
                    {profile.location}
                  </span>
                )}
                {profile.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    <FiMail className="h-4 w-4 text-indigo-500" />
                    {profile.email}
                  </a>
                )}
                {profile.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    <FiGithub className="h-4 w-4 text-indigo-500" />
                    GitHub
                  </a>
                )}
                {profile.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    <FiLinkedin className="h-4 w-4 text-indigo-500" />
                    LinkedIn
                  </a>
                )}
              </div>
            </header>

            {/* Summary */}
            {!hiddenSections.about && bioParagraphs.length > 0 && (
              <section>
                <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                  Summary
                </h2>
                <div className="space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {bioParagraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            )}

            {/* Experience & Education */}
            {!hiddenSections.experience && timeline.length > 0 && (
              <section>
                <h2 className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                  Experience &amp; Education
                </h2>
                <div className="space-y-6 border-l-2 border-slate-200 pl-5 dark:border-slate-700">
                  {timeline.map((item) => {
                    const isWork = item.type === 'work';
                    return (
                      <div key={item.id} className="relative">
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[27px] top-1.5 h-3 w-3 rounded-full ring-4 ring-white dark:ring-slate-800 ${
                            isWork ? 'bg-indigo-500' : 'bg-cyan-500'
                          }`}
                        />
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-bold text-slate-900 dark:text-white">
                              {item.role}
                            </h3>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                                isWork
                                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300'
                                  : 'bg-cyan-50 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300'
                              }`}
                            >
                              {isWork ? 'Work' : 'Education'}
                            </span>
                          </div>
                          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                            {item.period}
                          </span>
                        </div>
                        <p className="mt-0.5 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                          {item.organisation}
                          {item.location && (
                            <span className="font-normal text-slate-400 dark:text-slate-500">
                              {' '}
                              · {item.location}
                            </span>
                          )}
                        </p>
                        {item.description && (
                          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            {item.description}
                          </p>
                        )}
                        {item.highlights?.length > 0 && (
                          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
                            {item.highlights.map((h, idx) => (
                              <li key={idx}>{h}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Skills */}
            {!hiddenSections.skills && skillCategories.length > 0 && (
              <section>
                <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                  Skills
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {skillCategories.map((cat, cIdx) => (
                    <div
                      key={`${cat.category}-${cIdx}`}
                      className="rounded-xl border border-slate-200/70 bg-slate-50/70 p-3.5 dark:border-slate-700/70 dark:bg-slate-900/50"
                    >
                      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {cat.category}
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.items.map((s, sIdx) => (
                          <span
                            key={`${s.name}-${sIdx}`}
                            className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                          >
                            {s.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Projects */}
            {!hiddenSections.projects && projects.length > 0 && (
              <section>
                <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                  Selected Projects
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {projects.slice(0, 4).map((p) => (
                    <div
                      key={p.slug}
                      className="flex flex-col justify-between rounded-xl border border-slate-200/70 bg-slate-50/70 p-4 dark:border-slate-700/70 dark:bg-slate-900/50"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/projects/${p.slug}`}
                            className="font-semibold text-slate-900 transition-colors hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
                          >
                            {p.title}
                          </Link>
                          <div className="flex shrink-0 items-center gap-2 text-slate-400 print:hidden">
                            {p.liveUrl && (
                              <a
                                href={p.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${p.title} live demo`}
                                className="hover:text-indigo-600 dark:hover:text-indigo-400"
                              >
                                <FiExternalLink className="h-3.5 w-3.5" />
                              </a>
                            )}
                            {p.githubUrl && (
                              <a
                                href={p.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${p.title} GitHub`}
                                className="hover:text-indigo-600 dark:hover:text-indigo-400"
                              >
                                <FiGithub className="h-3.5 w-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {p.description}
                        </p>
                      </div>
                      {p.techStack?.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1">
                          {p.techStack.slice(0, 4).map((t, idx) => (
                            <span
                              key={`${t}-${idx}`}
                              className="rounded bg-indigo-50 px-2 py-0.5 font-mono text-[11px] text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
