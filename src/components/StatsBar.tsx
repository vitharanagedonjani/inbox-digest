import { motion } from 'framer-motion';
import { Mail, MailOpen, Zap, AlertTriangle } from 'lucide-react';
import type { GmailMessage, EmailSummary } from '@/lib/types';

interface StatsBarProps {
  emails: GmailMessage[];
  summaries: Record<string, EmailSummary>;
}

export function StatsBar({ emails, summaries }: StatsBarProps) {
  const total = emails.length;
  const unread = emails.filter((e) => e.isUnread).length;
  const summarized = Object.keys(summaries).filter((k) => !summaries[k].loading).length;
  const urgent = Object.values(summaries).filter(
    (s) => s.category === 'urgent' || s.priority <= 2
  ).length;

  const stats = [
    { label: 'Total', value: total, icon: Mail, color: 'text-ink-300' },
    { label: 'Unread', value: unread, icon: MailOpen, color: 'text-cream-500' },
    { label: 'Summarized', value: summarized, icon: Zap, color: 'text-emerald-400' },
    { label: 'Urgent', value: urgent, icon: AlertTriangle, color: 'text-red-400' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className="glass-card rounded-xl px-4 py-3 flex items-center gap-3"
        >
          <stat.icon className={`w-4 h-4 ${stat.color}`} />
          <div>
            <div className="text-lg font-semibold text-white leading-none">{stat.value}</div>
            <div className="text-[11px] text-ink-500 mt-0.5">{stat.label}</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
