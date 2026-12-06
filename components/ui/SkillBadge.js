import { cn, categoryColorMap } from '@/lib/utils';

/**
 * A coloured skill badge with the skill name.
 * The icon is passed as a React component from the parent.
 */
export default function SkillBadge({ name, IconComponent, color = 'indigo' }) {
  const colors = categoryColorMap[color] || categoryColorMap.indigo;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition-transform hover:scale-105',
        colors.bg,
        colors.text,
        colors.border
      )}
    >
      {IconComponent && <IconComponent className="h-4 w-4 shrink-0" aria-hidden="true" />}
      {name}
    </span>
  );
}
