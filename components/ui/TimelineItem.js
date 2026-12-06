import { cn } from '@/lib/utils';
import { HiBriefcase, HiAcademicCap } from 'react-icons/hi2';

/** A single row in the Experience/Education timeline. */
export default function TimelineItem({ item, isLast }) {
  const isWork = item.type === 'work';
  const Icon = isWork ? HiBriefcase : HiAcademicCap;
  const iconBg = isWork
    ? 'bg-indigo-500 dark:bg-indigo-600'
    : 'bg-cyan-500 dark:bg-cyan-600';

  return (
    <div className="relative flex gap-6">
      {/* Timeline line + icon */}
      <div className="flex flex-col items-center">
        <div
          className={cn(
            'flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white shadow',
            iconBg
          )}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        {!isLast && (
          <div className="mt-2 w-0.5 flex-1 bg-slate-200 dark:bg-slate-700" />
        )}
      </div>

      {/* Content */}
      <div className={cn('pb-10', isLast && 'pb-0')}>
        <div className="mb-1 flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="font-bold text-slate-900 dark:text-white">{item.role}</h3>
          <span
            className={cn(
              'rounded-full px-2.5 py-0.5 text-xs font-medium',
              isWork
                ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300'
                : 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300'
            )}
          >
            {isWork ? 'Work' : 'Education'}
          </span>
        </div>
        <p className="mb-1 text-sm font-medium text-indigo-600 dark:text-indigo-400">
          {item.organisation}
        </p>
        <p className="mb-3 text-xs text-slate-500 dark:text-slate-400">
          {item.period} · {item.location}
        </p>
        <p className="mb-3 text-sm text-slate-600 dark:text-slate-300">{item.description}</p>
        <ul className="space-y-1">
          {(item.highlights || []).map((h, i) => (
            <li key={i} className="flex gap-2 text-sm text-slate-500 dark:text-slate-400">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" aria-hidden="true" />
              {h}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
