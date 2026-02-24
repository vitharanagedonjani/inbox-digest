export interface GmailMessage {
  id: string;
  threadId: string;
  subject: string;
  from: string;
  fromName: string;
  to: string;
  date: string;
  timestamp: number;
  snippet: string;
  body: string;
  labels: string[];
  isUnread: boolean;
}

export type EmailCategory = 'urgent' | 'action' | 'info' | 'social' | 'promo' | 'other';

export interface EmailSummary {
  id: string;
  summary: string;
  category: EmailCategory;
  priority: number;
  loading?: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  picture?: string;
}

export interface CategoryConfig {
  label: string;
  color: string;
  bgColor: string;
  borderColor: string;
  icon: string;
}

export const CATEGORIES: Record<EmailCategory, CategoryConfig> = {
  urgent: {
    label: 'Urgent',
    color: 'text-red-400',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/20',
    icon: '🔴',
  },
  action: {
    label: 'Action Needed',
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/20',
    icon: '⚡',
  },
  info: {
    label: 'FYI',
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/20',
    icon: '📋',
  },
  social: {
    label: 'Social',
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/20',
    icon: '💬',
  },
  promo: {
    label: 'Promos',
    color: 'text-ink-400',
    bgColor: 'bg-ink-500/10',
    borderColor: 'border-ink-500/20',
    icon: '📢',
  },
  other: {
    label: 'Other',
    color: 'text-ink-300',
    bgColor: 'bg-ink-600/10',
    borderColor: 'border-ink-600/20',
    icon: '📧',
  },
};
