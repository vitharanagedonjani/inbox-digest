import { motion } from 'framer-motion';
import type { EmailCategory, EmailSummary, GmailMessage } from '@/lib/types';
import { CATEGORIES } from '@/lib/types';

interface FilterBarProps {
  filter: string;
  setFilter: (f: string) => void;
  emails: GmailMessage[];
  summaries: Record<string, EmailSummary>;
}

export function FilterBar({ filter, setFilter, emails, summaries }: FilterBarProps) {
  const filters = [
    { key: 'all', label: 'All', count: emails.length },
    { key: 'unread', label: 'Unread', count: emails.filter((e) => e.isUnread).length },
    ...Object.entries(CATEGORIES).map(([key, cfg]) => ({
      key,
      label: `${cfg.icon} ${cfg.label}`,
      count: emails.filter((e) => summaries[e.id]?.category === key).length,
    })),
  ];

  return (
    <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
      {filters.map(({ key, label, count }) => {
        if (count === 0 && key !== 'all' && key !== 'unread') return null;
        const isActive = filter === key;

        return (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`
              relative flex-shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-lg
              text-[13px] font-medium transition-all duration-200
              ${isActive
                ? 'text-cream-200'
                : 'text-ink-400 hover:text-ink-200 hover:bg-ink-800/30'
              }
            `}
          >
            {isActive && (
              <motion.div
                layoutId="activeFilter"
                className="absolute inset-0 bg-cream-700/15 border border-cream-600/25 rounded-lg"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{label}</span>
            <span className={`relative z-10 text-[11px] ${isActive ? 'text-cream-400/70' : 'text-ink-600'}`}>
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
