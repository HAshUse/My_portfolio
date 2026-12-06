'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiGithub, FiLinkedin, FiMail, FiTwitter } from 'react-icons/fi';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact({ profile = {} }) {
  const email = profile.email || 'you@example.com';
  const contactIntro =
    profile.contactIntro ||
    "I'm currently open to new opportunities — full-time, contract, or interesting side projects. Response time is usually within 24 hours.";
  const quickFacts = Array.isArray(profile.quickFacts)
    ? profile.quickFacts
    : [
        `📍 Based in ${profile.location || 'Your City, Country'}`,
        '⏰ Available Mon–Fri, 9am–6pm IST',
        '💬 Fluent in English & Hindi',
        '🌐 Open to remote worldwide',
      ];
  const socialLinks = [
    profile.githubUrl && { label: 'GitHub', href: profile.githubUrl, Icon: FiGithub, color: 'hover:text-slate-800 dark:hover:text-white' },
    profile.linkedinUrl && { label: 'LinkedIn', href: profile.linkedinUrl, Icon: FiLinkedin, color: 'hover:text-blue-600' },
    profile.twitterUrl && { label: 'Twitter', href: profile.twitterUrl, Icon: FiTwitter, color: 'hover:text-sky-500' },
    email && { label: 'Email', href: `mailto:${email}`, Icon: FiMail, color: 'hover:text-indigo-600' },
  ].filter(Boolean);

  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.message.trim()) e.message = 'Message is required.';
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Server error');
      setStatus('success');
      setForm(initialForm);
    } catch {
      setStatus('error');
    }
  }

  const inputClass =
    'w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500';
  const errorClass = 'mt-1 text-xs text-red-500';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-padding bg-white dark:bg-slate-900"
    >
      <div className="container-max mx-auto">
        <SectionHeading
          id="contact-heading"
          title="Get In Touch"
          subtitle="Have a project in mind or just want to say hi? Drop me a message."
        />

        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Name <span aria-hidden="true" className="text-red-500">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your Name"
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className={inputClass}
                  />
                  {errors.name && <p id="name-error" role="alert" className={errorClass}>{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Email <span aria-hidden="true" className="text-red-500">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@example.com"
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={inputClass}
                  />
                  {errors.email && <p id="email-error" role="alert" className={errorClass}>{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  placeholder="Project inquiry"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Message <span aria-hidden="true" className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about your project..."
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className={inputClass}
                />
                {errors.message && <p id="message-error" role="alert" className={errorClass}>{errors.message}</p>}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={status === 'loading'}
                className="w-full justify-center disabled:opacity-60"
              >
                {status === 'loading' ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Sending…
                  </span>
                ) : (
                  <>
                    <FiSend className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </Button>

              {status === 'success' && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  className="rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400"
                >
                  ✅ Message sent! I&apos;ll get back to you soon.
                </motion.p>
              )}
              {status === 'error' && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="alert"
                  className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-400"
                >
                  ❌ Something went wrong. Please email me directly at {email}.
                </motion.p>
              )}
            </form>
          </motion.div>

          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-6"
          >
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800">
              <h3 className="mb-3 font-semibold text-slate-900 dark:text-white">
                Let&apos;s build something together
              </h3>
              <p className="mb-5 text-sm text-slate-500 dark:text-slate-400">
                {contactIntro}
              </p>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map(({ label, href, Icon, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={`flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition-colors ${color} dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300`}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick facts */}
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-6 dark:border-indigo-900/40 dark:bg-indigo-950/20">
              <h3 className="mb-3 font-semibold text-slate-900 dark:text-white">Quick facts</h3>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {quickFacts.map((fact, idx) => (
                  <li key={idx}>{fact}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
