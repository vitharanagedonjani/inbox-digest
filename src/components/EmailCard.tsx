import { motion } from 'framer-motion';
import { ChevronRight, Clock } from 'lucide-react';
import type { GmailMessage, EmailSummary } from '@/lib/types';
import { CATEGORIES } from '@/lib/types';
import { timeAgo, getInitials, truncate } from '@/lib/gmail';

interface EmailCardProps {
  email: GmailMessage;
  summary?: EmailSummary;
  isSelected: boolean;
  index: number;
  onSelect: () => void;
  onSummarize: () => void;
}

// Deterministic avatar color from name
function avatarColor(name: string): string {
  const colors = [
    'bg-amber-600/20 text-amber-400',
    'bg-rose-600/20 text-rose-400',
    'bg-sky-600/20 text-sky-400',
    'bg-emerald-600/20 text-emerald-400',
    'bg-violet-600/20 text-violet-400',
    'bg-orange-600/20 text-orange-400',
    'bg-teal-600/20 text-teal-400',
    'bg-pink-600/20 text-pink-400',
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
}

export function EmailCard({ email, summary, isSelected, index, onSelect, onSummarize }: EmailCardProps) {
  const cat = summary?.category ? CATEGORIES[summary.category] : null;
  const hasLoading = summary?.loading;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.3 }}
      onClick={() => {
        onSelect();
        if (!summary && !hasLoading) onSummarize();
      }}
      className={`
        group relative cursor-pointer rounded-xl border transition-all duration-200
        ${isSelected
          ? 'glass-card border-cream-600/30 glow-cream'
          : 'bg-ink-900/30 border-ink-800/30 hover:border-ink-700/50 hover:bg-ink-900/50'
        }
        ${email.isUnread ? 'border-l-2 border-l-cream-500' : ''}
      `}
    >
      <div className="p-4 sm:p-5">
        {/* Top row: avatar + meta */}
        <div className="flex items-start gap-3">
          {/* Avatar */}
          <div className={`
            flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center
            text-xs font-semibold tracking-wide
            ${avatarColor(email.fromName)}
          `}>
            {getInitials(email.fromName)}
          </div>

          <div className="flex-1 min-w-0">
            {/* Name + time row */}
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className={`text-sm truncate ${email.isUnread ? 'font-semibold text-cream-100' : 'font-medium text-ink-200'}`}>
                {email.fromName}
              </span>
              <div className="flex items-center gap-2 flex-shrink-0">
                {email.isUnread && (
                  <span className="w-2 h-2 rounded-full bg-cream-500" />
                )}
                <span className="text-xs text-ink-500 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {timeAgo(email.timestamp)}
                </span>
              </div>
            </div>

            {/* Subject */}
            <h3 className={`text-[15px] leading-snug mb-1.5 ${email.isUnread ? 'font-semibold text-white' : 'font-medium text-ink-100'}`}>
              {email.subject}
            </h3>

            {/* Category badges */}
            {cat && !hasLoading && (
              <div className="flex items-center gap-2 mb-2">
                <span className={`
                  inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-md
                  border ${cat.bgColor} ${cat.color} ${cat.borderColor}
                `}>
                  {cat.icon} {cat.label}
                </span>
                {summary?.priority && summary.priority <= 2 && (
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-red-500/10 text-red-400 border border-red-500/20">
                    P{summary.priority}
                  </span>
                )}
              </div>
            )}

            {/* Summary or snippet */}
            {hasLoading ? (
              <div className="flex items-center gap-2 mt-2">
                <div className="w-3 h-3 rounded-full border-2 border-cream-500/30 border-t-cream-500 animate-spin" />
                <span className="text-xs text-ink-400">Summarizing…</span>
              </div>
            ) : summary?.summary ? (
              <p className="text-sm text-ink-300 leading-relaxed mt-1 pl-3 border-l-2 border-cream-600/25">
                {summary.summary}
              </p>
            ) : (
              <p className="text-sm text-ink-500 leading-relaxed mt-1 line-clamp-2">
                {truncate(email.snippet, 140)}
              </p>
            )}
          </div>

          {/* Chevron */}
          <ChevronRight className={`
            w-4 h-4 flex-shrink-0 mt-3 transition-transform duration-200
            ${isSelected ? 'text-cream-500 rotate-90' : 'text-ink-700 group-hover:text-ink-500'}
          `} />
        </div>

        {/* Expanded content */}
        {isSelected && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="mt-4 pt-4 border-t border-ink-800/40">
              <p className="text-sm text-ink-400 leading-relaxed whitespace-pre-wrap">
                {truncate(email.body, 1200)}
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
