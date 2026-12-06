'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  FiArrowLeft,
  FiBriefcase,
  FiCheckCircle,
  FiChevronLeft,
  FiChevronRight,
  FiCpu,
  FiEye,
  FiEyeOff,
  FiFolder,
  FiLogOut,
  FiPlus,
  FiSave,
  FiTrash2,
  FiUploadCloud,
  FiUser,
} from 'react-icons/fi';
import { iconMap } from '@/components/sections/Skills';

const TABS = [
  { id: 'profile', label: 'Profile & Bio', Icon: FiUser },
  { id: 'skills', label: 'Skills', Icon: FiCpu },
  { id: 'projects', label: 'Projects', Icon: FiFolder },
  { id: 'experience', label: 'Experience & Education', Icon: FiBriefcase },
];

const SECTIONS = [
  { key: 'hero', label: 'Hero' },
  { key: 'about', label: 'About' },
  { key: 'skills', label: 'Skills' },
  { key: 'projects', label: 'Projects' },
  { key: 'experience', label: 'Experience' },
  { key: 'contact', label: 'Contact' },
];

const COLORS = ['indigo', 'cyan', 'emerald', 'violet', 'amber'];
const ICON_OPTIONS = Object.keys(iconMap);

const inputClass =
  'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900/90 dark:text-white dark:placeholder:text-slate-500';
const labelClass =
  'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400';
const cardClass =
  'rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm transition dark:border-slate-700/80 dark:bg-slate-800/70';

function VisibilityToggle({ hidden, onToggle, label = 'Visible' }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={!hidden}
      className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
        hidden
          ? 'border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:border-amber-700/70 dark:bg-amber-950/50 dark:text-amber-300'
          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/60 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-indigo-700 dark:hover:text-indigo-300'
      }`}
    >
      {hidden ? <FiEyeOff className="h-3.5 w-3.5" /> : <FiEye className="h-3.5 w-3.5" />}
      {hidden ? 'Hidden' : label}
    </button>
  );
}

function FileDropField({ label, kind, accept, value, onChange, hint }) {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  async function uploadFile(file) {
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('kind', kind);
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Upload failed.');
      onChange(json.url);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <label className={labelClass}>{label}</label>
      <label
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          uploadFile(e.dataTransfer.files?.[0]);
        }}
        className={`flex h-20 cursor-pointer items-center gap-3.5 overflow-hidden rounded-xl border-2 border-dashed px-4 transition ${
          dragging
            ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/30'
            : 'border-slate-300 bg-slate-50/70 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-900/60 dark:hover:border-indigo-600'
        }`}
      >
        <input
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => {
            uploadFile(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
        {kind === 'photo' && value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={value}
            alt="Profile preview"
            className="h-12 w-12 max-h-12 max-w-12 shrink-0 rounded-lg object-cover ring-1 ring-slate-200 dark:ring-slate-700"
          />
        ) : (
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-500 dark:bg-indigo-950/60">
            <FiUploadCloud className="h-5 w-5" />
          </div>
        )}
        <div className="min-w-0 text-left">
          <p className="truncate text-xs font-medium text-slate-700 dark:text-slate-200">
            {uploading ? 'Uploading…' : 'Drag & drop or click to upload'}
          </p>
          <p className="truncate text-[11px] text-slate-400 dark:text-slate-500">{hint}</p>
        </div>
      </label>
      <input
        className={`${inputClass} mt-2 text-xs`}
        value={value || ''}
        placeholder="Or paste a URL"
        onChange={(e) => onChange(e.target.value)}
      />
      {error && (
        <p role="alert" className="mt-1 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

export default function PortfolioEditor({ initialData }) {
  const router = useRouter();
  const [data, setData] = useState(initialData);
  const [tab, setTab] = useState('profile');
  const [collapsed, setCollapsed] = useState(false);
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  async function handleSave() {
    setStatus({ type: 'saving', message: '' });
    try {
      const res = await fetch('/api/portfolio', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.status === 401) {
        router.refresh();
        return;
      }
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to save.');

      setData(json.data);
      setStatus({ type: 'success', message: 'Changes saved and published to your portfolio.' });
      router.refresh();
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Could not save changes.' });
    }
  }

  async function handleLogout() {
    await fetch('/api/auth', { method: 'DELETE' });
    router.refresh();
  }

  function updateProfile(field, value) {
    setData((prev) => ({ ...prev, profile: { ...prev.profile, [field]: value } }));
  }

  function toggleSection(key) {
    setData((prev) => ({
      ...prev,
      hiddenSections: {
        ...(prev.hiddenSections || {}),
        [key]: !prev.hiddenSections?.[key],
      },
    }));
  }

  const { profile, skillCategories, projects, timeline, hiddenSections = {} } = data;

  return (
    <div className="relative min-h-screen pt-16">
      {/* Subtle ambient background */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/15" />
      </div>

      <div className="flex min-h-[calc(100vh-4rem)] flex-col lg:flex-row">
        {/* Left Collapsible Portfolio Studio Sidebar */}
        <aside
          aria-label="Portfolio Studio navigation"
          className={`z-30 flex shrink-0 flex-col border-b border-slate-200/80 bg-white/90 p-4 backdrop-blur-xl transition-all duration-200 dark:border-slate-700/80 dark:bg-slate-800/90 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:border-b-0 lg:border-r ${
            collapsed ? 'lg:w-[76px]' : 'w-full lg:w-64'
          }`}
        >
          {/* Sidebar Header + Collapse Toggle */}
          <div className="flex items-center justify-between gap-2 border-b border-slate-200/70 px-1 pb-3 dark:border-slate-700/70">
            {!collapsed && (
              <div className="min-w-0">
                <Link
                  href="/"
                  className="mb-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                >
                  <FiArrowLeft className="h-3 w-3" />
                  Back to Portfolio
                </Link>
                <h1 className="truncate text-base font-bold tracking-tight text-slate-900 dark:text-white">
                  Portfolio Studio
                </h1>
              </div>
            )}
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="mx-auto flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-700 lg:mx-0"
            >
              {collapsed ? (
                <FiChevronRight className="h-4 w-4" />
              ) : (
                <FiChevronLeft className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* Navigation Tabs */}
          <nav className="mt-4 flex flex-1 flex-col gap-1.5" role="tablist" aria-orientation="vertical">
            {TABS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                title={label}
                onClick={() => setTab(id)}
                className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                  collapsed ? 'justify-center px-0' : ''
                } ${
                  tab === id
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700/60 dark:hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span className="truncate">{label}</span>}
              </button>
            ))}
          </nav>

          {/* Sidebar Actions */}
          <div className="mt-4 flex flex-col gap-2 border-t border-slate-200/70 pt-4 dark:border-slate-700/70">
            <button
              type="button"
              onClick={handleSave}
              disabled={status.type === 'saving'}
              title="Save Changes"
              aria-label="Save Changes"
              className={`inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition hover:from-indigo-500 hover:to-indigo-600 disabled:cursor-not-allowed disabled:opacity-60 ${
                collapsed ? 'px-0' : 'px-4'
              }`}
            >
              <FiSave className="h-4 w-4 shrink-0" />
              {!collapsed && <span>{status.type === 'saving' ? 'Saving…' : 'Save Changes'}</span>}
            </button>
            <button
              type="button"
              onClick={handleLogout}
              title="Logout"
              aria-label="Logout"
              className={`inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 ${
                collapsed ? 'px-0' : 'px-4'
              }`}
            >
              <FiLogOut className="h-4 w-4 shrink-0" />
              {!collapsed && <span>Logout</span>}
            </button>
          </div>
        </aside>

        {/* Main Editor Content */}
        <div className="min-w-0 flex-1 px-4 py-8 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-4xl space-y-6">
          {status.message && (
            <div
              role={status.type === 'error' ? 'alert' : 'status'}
              className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium ${
                status.type === 'error'
                  ? 'border-red-200 bg-red-50 text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-400'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-400'
              }`}
            >
              {status.type === 'success' && <FiCheckCircle className="h-4 w-4 shrink-0" />}
              {status.message}
            </div>
          )}

          {/* Section Visibility Bar */}
          <div className={cardClass}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Section Visibility
              </h2>
              <span className="text-xs text-slate-400 dark:text-slate-500">
                Hidden sections are omitted from the site &amp; navigation
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SECTIONS.map(({ key, label }) => (
                <VisibilityToggle
                  key={key}
                  hidden={Boolean(hiddenSections[key])}
                  onToggle={() => toggleSection(key)}
                  label={label}
                />
              ))}
            </div>
          </div>

        {/* Tab 1: Profile & Bio */}
        {tab === 'profile' && (
          <div className="space-y-6">
            <div className={cardClass}>
              <h2 className="mb-4 text-base font-bold text-slate-900 dark:text-white">
                Identity &amp; Links
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Full Name</label>
                  <input
                    className={inputClass}
                    value={profile.name || ''}
                    onChange={(e) => updateProfile('name', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Navbar Brand Text</label>
                  <input
                    className={inputClass}
                    value={profile.brandName || ''}
                    onChange={(e) => updateProfile('brandName', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Role / Title</label>
                  <input
                    className={inputClass}
                    value={profile.role || ''}
                    onChange={(e) => updateProfile('role', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Availability Badge</label>
                  <input
                    className={inputClass}
                    value={profile.availabilityText || ''}
                    onChange={(e) => updateProfile('availabilityText', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Location</label>
                  <input
                    className={inputClass}
                    value={profile.location || ''}
                    onChange={(e) => updateProfile('location', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Email</label>
                  <input
                    type="email"
                    className={inputClass}
                    value={profile.email || ''}
                    onChange={(e) => updateProfile('email', e.target.value)}
                  />
                </div>
                <FileDropField
                  label="Profile Photo"
                  kind="photo"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  value={profile.photoUrl || ''}
                  onChange={(url) => updateProfile('photoUrl', url)}
                  hint="PNG, JPG, WebP or GIF (max 5MB)"
                />
                <FileDropField
                  label="Resume (PDF)"
                  kind="resume"
                  accept="application/pdf,.pdf"
                  value={profile.resumeUrl || ''}
                  onChange={(url) => updateProfile('resumeUrl', url)}
                  hint="PDF document (max 10MB)"
                />
                <div>
                  <label className={labelClass}>GitHub URL</label>
                  <input
                    className={inputClass}
                    value={profile.githubUrl || ''}
                    onChange={(e) => updateProfile('githubUrl', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>LinkedIn URL</label>
                  <input
                    className={inputClass}
                    value={profile.linkedinUrl || ''}
                    onChange={(e) => updateProfile('linkedinUrl', e.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Twitter / X URL</label>
                  <input
                    className={inputClass}
                    value={profile.twitterUrl || ''}
                    onChange={(e) => updateProfile('twitterUrl', e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className={`${cardClass} space-y-4`}>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Bio &amp; Messaging
              </h2>
              <div>
                <label className={labelClass}>Hero Tagline</label>
                <textarea
                  rows={2}
                  className={inputClass}
                  value={profile.tagline || ''}
                  onChange={(e) => updateProfile('tagline', e.target.value)}
                />
              </div>

              <div>
                <label className={labelClass}>About Bio (separate paragraphs with a blank line)</label>
                <textarea
                  rows={6}
                  className={inputClass}
                  value={Array.isArray(profile.bio) ? profile.bio.join('\n\n') : profile.bio || ''}
                  onChange={(e) =>
                    updateProfile(
                      'bio',
                      e.target.value.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean)
                    )
                  }
                />
              </div>

              <div>
                <label className={labelClass}>Contact Intro</label>
                <textarea
                  rows={2}
                  className={inputClass}
                  value={profile.contactIntro || ''}
                  onChange={(e) => updateProfile('contactIntro', e.target.value)}
                />
              </div>

              <div>
                <label className={labelClass}>Quick Facts (one per line)</label>
                <textarea
                  rows={4}
                  className={inputClass}
                  value={(profile.quickFacts || []).join('\n')}
                  onChange={(e) =>
                    updateProfile(
                      'quickFacts',
                      e.target.value.split('\n').filter((line) => line.trim() !== '')
                    )
                  }
                />
              </div>
            </div>

            <div className={cardClass}>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">About Stats</h2>
                <button
                  type="button"
                  onClick={() =>
                    updateProfile('stats', [...(profile.stats || []), { label: 'New Stat', value: '0' }])
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600 transition hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-400"
                >
                  <FiPlus className="h-3.5 w-3.5" /> Add Stat
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {(profile.stats || []).map((stat, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-2 rounded-xl border border-slate-200/70 bg-slate-50/70 p-2.5 dark:border-slate-700/70 dark:bg-slate-900/50 ${
                      stat.hidden ? 'opacity-55' : ''
                    }`}
                  >
                    <input
                      className={inputClass}
                      placeholder="Value (e.g. 3+)"
                      value={stat.value}
                      onChange={(e) => {
                        const next = [...profile.stats];
                        next[idx] = { ...stat, value: e.target.value };
                        updateProfile('stats', next);
                      }}
                    />
                    <input
                      className={inputClass}
                      placeholder="Label"
                      value={stat.label}
                      onChange={(e) => {
                        const next = [...profile.stats];
                        next[idx] = { ...stat, label: e.target.value };
                        updateProfile('stats', next);
                      }}
                    />
                    <VisibilityToggle
                      hidden={Boolean(stat.hidden)}
                      onToggle={() => {
                        const next = [...profile.stats];
                        next[idx] = { ...stat, hidden: !stat.hidden };
                        updateProfile('stats', next);
                      }}
                    />
                    <button
                      type="button"
                      aria-label="Remove stat"
                      onClick={() =>
                        updateProfile(
                          'stats',
                          profile.stats.filter((_, i) => i !== idx)
                        )
                      }
                      className="cursor-pointer rounded-lg p-2 text-red-500 transition hover:bg-red-50 dark:hover:bg-red-950/40"
                    >
                      <FiTrash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Skills */}
        {tab === 'skills' && (
          <div className="space-y-6">
            {skillCategories.map((cat, cIdx) => (
              <div
                key={cIdx}
                className={`${cardClass} ${cat.hidden ? 'opacity-60' : ''}`}
              >
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <input
                    className={`${inputClass} max-w-xs font-semibold`}
                    value={cat.category}
                    placeholder="Category name"
                    onChange={(e) => {
                      const next = [...skillCategories];
                      next[cIdx] = { ...cat, category: e.target.value };
                      setData((p) => ({ ...p, skillCategories: next }));
                    }}
                  />
                  <select
                    className={`${inputClass} w-36`}
                    value={cat.color}
                    onChange={(e) => {
                      const next = [...skillCategories];
                      next[cIdx] = { ...cat, color: e.target.value };
                      setData((p) => ({ ...p, skillCategories: next }));
                    }}
                  >
                    {COLORS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <div className="ml-auto flex items-center gap-2">
                    <VisibilityToggle
                      hidden={Boolean(cat.hidden)}
                      onToggle={() => {
                        const next = [...skillCategories];
                        next[cIdx] = { ...cat, hidden: !cat.hidden };
                        setData((p) => ({ ...p, skillCategories: next }));
                      }}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setData((p) => ({
                          ...p,
                          skillCategories: skillCategories.filter((_, i) => i !== cIdx),
                        }))
                      }
                      className="inline-flex cursor-pointer items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                    >
                      <FiTrash2 className="h-3.5 w-3.5" /> Remove
                    </button>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {cat.items.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className={`grid grid-cols-1 gap-2 rounded-xl border border-slate-200/70 bg-slate-50/70 p-2.5 dark:border-slate-700/70 dark:bg-slate-900/50 sm:grid-cols-12 ${
                        skill.hidden ? 'opacity-50' : ''
                      }`}
                    >
                      <input
                        className={`${inputClass} sm:col-span-5`}
                        placeholder="Skill name"
                        value={skill.name}
                        onChange={(e) => {
                          const next = [...skillCategories];
                          const items = [...cat.items];
                          items[sIdx] = { ...skill, name: e.target.value };
                          next[cIdx] = { ...cat, items };
                          setData((p) => ({ ...p, skillCategories: next }));
                        }}
                      />
                      <select
                        className={`${inputClass} sm:col-span-4`}
                        value={skill.icon}
                        onChange={(e) => {
                          const next = [...skillCategories];
                          const items = [...cat.items];
                          items[sIdx] = { ...skill, icon: e.target.value };
                          next[cIdx] = { ...cat, items };
                          setData((p) => ({ ...p, skillCategories: next }));
                        }}
                      >
                        {ICON_OPTIONS.map((ic) => (
                          <option key={ic} value={ic}>
                            {ic}
                          </option>
                        ))}
                      </select>
                      <div className="flex items-center justify-end gap-1.5 sm:col-span-3">
                        <VisibilityToggle
                          hidden={Boolean(skill.hidden)}
                          onToggle={() => {
                            const next = [...skillCategories];
                            const items = [...cat.items];
                            items[sIdx] = { ...skill, hidden: !skill.hidden };
                            next[cIdx] = { ...cat, items };
                            setData((p) => ({ ...p, skillCategories: next }));
                          }}
                        />
                        <button
                          type="button"
                          aria-label="Remove skill"
                          onClick={() => {
                            const next = [...skillCategories];
                            next[cIdx] = {
                              ...cat,
                              items: cat.items.filter((_, i) => i !== sIdx),
                            };
                            setData((p) => ({ ...p, skillCategories: next }));
                          }}
                          className="flex cursor-pointer items-center justify-center rounded-lg p-2 text-red-500 transition hover:bg-red-50 dark:hover:bg-red-950/40"
                        >
                          <FiTrash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const next = [...skillCategories];
                    next[cIdx] = {
                      ...cat,
                      items: [...cat.items, { name: 'New Skill', icon: 'TbCode' }],
                    };
                    setData((p) => ({ ...p, skillCategories: next }));
                  }}
                  className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600 transition hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-400"
                >
                  <FiPlus className="h-3.5 w-3.5" /> Add Skill
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() =>
                setData((p) => ({
                  ...p,
                  skillCategories: [
                    ...skillCategories,
                    { category: 'New Category', color: 'indigo', items: [] },
                  ],
                }))
              }
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-600 dark:text-slate-300"
            >
              <FiPlus className="h-4 w-4" /> Add Skill Category
            </button>
          </div>
        )}

        {/* Tab 3: Projects */}
        {tab === 'projects' && (
          <div className="space-y-6">
            {projects.map((proj, idx) => (
              <div
                key={idx}
                className={`${cardClass} space-y-4 ${proj.hidden ? 'opacity-60' : ''}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-3 dark:border-slate-700/70">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                      checked={Boolean(proj.featured)}
                      onChange={(e) => {
                        const next = [...projects];
                        next[idx] = { ...proj, featured: e.target.checked };
                        setData((p) => ({ ...p, projects: next }));
                      }}
                    />
                    Featured on Home Page
                  </label>
                  <div className="flex items-center gap-2">
                    <VisibilityToggle
                      hidden={Boolean(proj.hidden)}
                      onToggle={() => {
                        const next = [...projects];
                        next[idx] = { ...proj, hidden: !proj.hidden };
                        setData((p) => ({ ...p, projects: next }));
                      }}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setData((p) => ({
                          ...p,
                          projects: projects.filter((_, i) => i !== idx),
                        }))
                      }
                      className="inline-flex cursor-pointer items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                    >
                      <FiTrash2 className="h-3.5 w-3.5" /> Remove
                    </button>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Title</label>
                    <input
                      className={inputClass}
                      value={proj.title || ''}
                      onChange={(e) => {
                        const next = [...projects];
                        next[idx] = { ...proj, title: e.target.value };
                        setData((p) => ({ ...p, projects: next }));
                      }}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>URL Slug</label>
                    <input
                      className={inputClass}
                      value={proj.slug || ''}
                      placeholder="auto-generated-from-title"
                      onChange={(e) => {
                        const next = [...projects];
                        next[idx] = { ...proj, slug: e.target.value };
                        setData((p) => ({ ...p, projects: next }));
                      }}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Image URL</label>
                    <input
                      className={inputClass}
                      value={proj.image || ''}
                      onChange={(e) => {
                        const next = [...projects];
                        next[idx] = { ...proj, image: e.target.value };
                        setData((p) => ({ ...p, projects: next }));
                      }}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Tech Stack (comma-separated)</label>
                    <input
                      className={inputClass}
                      value={(proj.techStack || []).join(', ')}
                      onChange={(e) => {
                        const next = [...projects];
                        next[idx] = {
                          ...proj,
                          techStack: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        };
                        setData((p) => ({ ...p, projects: next }));
                      }}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Live Demo URL</label>
                    <input
                      className={inputClass}
                      value={proj.liveUrl || ''}
                      onChange={(e) => {
                        const next = [...projects];
                        next[idx] = { ...proj, liveUrl: e.target.value };
                        setData((p) => ({ ...p, projects: next }));
                      }}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>GitHub URL</label>
                    <input
                      className={inputClass}
                      value={proj.githubUrl || ''}
                      onChange={(e) => {
                        const next = [...projects];
                        next[idx] = { ...proj, githubUrl: e.target.value };
                        setData((p) => ({ ...p, projects: next }));
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Short Description</label>
                  <textarea
                    rows={2}
                    className={inputClass}
                    value={proj.description || ''}
                    onChange={(e) => {
                      const next = [...projects];
                      next[idx] = { ...proj, description: e.target.value };
                      setData((p) => ({ ...p, projects: next }));
                    }}
                  />
                </div>

                <div>
                  <label className={labelClass}>Full Description</label>
                  <textarea
                    rows={4}
                    className={inputClass}
                    value={proj.longDescription || ''}
                    onChange={(e) => {
                      const next = [...projects];
                      next[idx] = { ...proj, longDescription: e.target.value };
                      setData((p) => ({ ...p, projects: next }));
                    }}
                  />
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={() =>
                setData((p) => ({
                  ...p,
                  projects: [
                    ...projects,
                    {
                      slug: `project-${projects.length + 1}`,
                      title: 'New Project',
                      description: 'Short summary of your project.',
                      longDescription: 'Detailed description of what you built and why.',
                      techStack: ['Next.js', 'Tailwind CSS'],
                      image: 'https://placehold.co/800x450/6366f1/ffffff?text=New+Project',
                      liveUrl: '#',
                      githubUrl: '#',
                      featured: true,
                    },
                  ],
                }))
              }
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-600 dark:text-slate-300"
            >
              <FiPlus className="h-4 w-4" /> Add Project
            </button>
          </div>
        )}

        {/* Tab 4: Experience & Education */}
        {tab === 'experience' && (
          <div className="space-y-6">
            {timeline.map((item, idx) => (
              <div
                key={idx}
                className={`${cardClass} space-y-4 ${item.hidden ? 'opacity-60' : ''}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-3 dark:border-slate-700/70">
                  <select
                    className={`${inputClass} w-40 font-medium`}
                    value={item.type || 'work'}
                    onChange={(e) => {
                      const next = [...timeline];
                      next[idx] = { ...item, type: e.target.value };
                      setData((p) => ({ ...p, timeline: next }));
                    }}
                  >
                    <option value="work">Work</option>
                    <option value="education">Education</option>
                  </select>
                  <div className="flex items-center gap-2">
                    <VisibilityToggle
                      hidden={Boolean(item.hidden)}
                      onToggle={() => {
                        const next = [...timeline];
                        next[idx] = { ...item, hidden: !item.hidden };
                        setData((p) => ({ ...p, timeline: next }));
                      }}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setData((p) => ({
                          ...p,
                          timeline: timeline.filter((_, i) => i !== idx),
                        }))
                      }
                      className="inline-flex cursor-pointer items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                    >
                      <FiTrash2 className="h-3.5 w-3.5" /> Remove
                    </button>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Role / Degree</label>
                    <input
                      className={inputClass}
                      value={item.role || ''}
                      onChange={(e) => {
                        const next = [...timeline];
                        next[idx] = { ...item, role: e.target.value };
                        setData((p) => ({ ...p, timeline: next }));
                      }}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Company / University</label>
                    <input
                      className={inputClass}
                      value={item.organisation || ''}
                      onChange={(e) => {
                        const next = [...timeline];
                        next[idx] = { ...item, organisation: e.target.value };
                        setData((p) => ({ ...p, timeline: next }));
                      }}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Period</label>
                    <input
                      className={inputClass}
                      value={item.period || ''}
                      onChange={(e) => {
                        const next = [...timeline];
                        next[idx] = { ...item, period: e.target.value };
                        setData((p) => ({ ...p, timeline: next }));
                      }}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Location</label>
                    <input
                      className={inputClass}
                      value={item.location || ''}
                      onChange={(e) => {
                        const next = [...timeline];
                        next[idx] = { ...item, location: e.target.value };
                        setData((p) => ({ ...p, timeline: next }));
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Description</label>
                  <textarea
                    rows={2}
                    className={inputClass}
                    value={item.description || ''}
                    onChange={(e) => {
                      const next = [...timeline];
                      next[idx] = { ...item, description: e.target.value };
                      setData((p) => ({ ...p, timeline: next }));
                    }}
                  />
                </div>

                <div>
                  <label className={labelClass}>Highlights (one per line)</label>
                  <textarea
                    rows={3}
                    className={inputClass}
                    value={(item.highlights || []).join('\n')}
                    onChange={(e) => {
                      const next = [...timeline];
                      next[idx] = {
                        ...item,
                        highlights: e.target.value.split('\n').filter((line) => line.trim() !== ''),
                      };
                      setData((p) => ({ ...p, timeline: next }));
                    }}
                  />
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={() =>
                setData((p) => ({
                  ...p,
                  timeline: [
                    ...timeline,
                    {
                      id: Date.now(),
                      type: 'work',
                      role: 'Software Engineer',
                      organisation: 'Company Name',
                      period: '2025 — Present',
                      location: 'Remote',
                      description: 'Describe your role and impact.',
                      highlights: [],
                    },
                  ],
                }))
              }
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-600 dark:text-slate-300"
            >
              <FiPlus className="h-4 w-4" /> Add Experience / Education
            </button>
          </div>
        )}
          </div>
        </div>
      </div>
    </div>
  );
}
