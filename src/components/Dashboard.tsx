import { useState, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RefreshCw, LogOut, Settings, ChevronDown } from 'lucide-react';
import { Toaster, toast } from 'sonner';

import { useAuth } from '@/lib/auth';
import { fetchGmailMessages } from '@/lib/gmail';
import { summarizeAllEmails, summarizeSingleEmail } from '@/lib/ai';
import type { EmailSummary } from '@/lib/types';

import { EmailCard } from './EmailCard';
import { FilterBar } from './FilterBar';
import { StatsBar } from './StatsBar';

export function Dashboard() {
  const { user, accessToken, signOut } = useAuth();
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [summaries, setSummaries] = useState<Record<string, EmailSummary>>({});
  const [emailCount, setEmailCount] = useState(20);
  const [showSettings, setShowSettings] = useState(false);

  // Fetch emails
  const {
    data: emails = [],
    isLoading,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ['emails', emailCount],
    queryFn: () => fetchGmailMessages(accessToken!, emailCount),
    enabled: !!accessToken,
    staleTime: 3 * 60 * 1000,
    retry: 1,
  });

  // Summarize all mutation
  const summarizeAllMutation = useMutation({
    mutationFn: () => summarizeAllEmails(emails),
    onSuccess: (data) => {
      setSummaries((prev) => ({ ...prev, ...data }));
      toast.success(`Summarized ${Object.keys(data).length} emails`);
    },
    onError: () => {
      toast.error('Failed to summarize. Check your API key.');
    },
  });

  // Summarize single
  const handleSummarizeSingle = useCallback(
    async (email: (typeof emails)[0]) => {
      if (summaries[email.id]) return;
      setSummaries((prev) => ({ ...prev, [email.id]: { id: email.id, summary: '', category: 'other', priority: 3, loading: true } }));
      try {
        const result = await summarizeSingleEmail(email);
        setSummaries((prev) => ({ ...prev, [email.id]: result }));
      } catch {
        setSummaries((prev) => ({
          ...prev,
          [email.id]: { id: email.id, summary: 'Could not summarize.', category: 'other', priority: 3 },
        }));
      }
    },
    [summaries]
  );

  // Filter emails
  const filteredEmails =
    filter === 'all'
      ? emails
      : filter === 'unread'
        ? emails.filter((e) => e.isUnread)
        : emails.filter((e) => summaries[e.id]?.category === filter);

  const hasSummaries = Object.keys(summaries).filter((k) => !summaries[k].loading).length > 0;

  return (
    <div className="min-h-screen noise-overlay">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#2A2722',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#EDEBE5',
            fontSize: '13px',
          },
        }}
      />

      {/* ── Header ─────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 glass-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-ink-800 border border-ink-700/50 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 40 40" fill="none">
                <path d="M8 14L20 8L32 14V26L20 32L8 26V14Z" stroke="#E2C896" strokeWidth="2" fill="none" />
                <path d="M8 14L20 20L32 14" stroke="#E2C896" strokeWidth="2" />
                <path d="M20 20V32" stroke="#E2C896" strokeWidth="2" />
              </svg>
            </div>
            <h1 className="font-display text-xl text-white tracking-tight">
              Inbox <span className="text-cream-500">Digest</span>
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {user && (
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-ink-800/30 border border-ink-700/30">
                {user.picture && (
                  <img src={user.picture} alt="" className="w-6 h-6 rounded-full" />
                )}
                <span className="text-xs text-ink-400">{user.name || user.email}</span>
              </div>
            )}
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 rounded-lg text-ink-500 hover:text-ink-200 hover:bg-ink-800/40 transition-colors"
            >
              <Settings className="w-4 h-4" />
            </button>
            <button
              onClick={signOut}
              className="p-2 rounded-lg text-ink-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
              title="Sign out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* ── Main Content ───────────────────────────────────── */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-5 relative z-10">
        {/* Settings dropdown */}
        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="glass-card rounded-xl p-5 mb-1">
                <h3 className="text-sm font-semibold text-white mb-3">Settings</h3>
                <div className="flex items-center gap-4">
                  <label className="text-xs text-ink-400">Emails to fetch:</label>
                  <div className="flex gap-1.5">
                    {[10, 20, 30, 50].map((n) => (
                      <button
                        key={n}
                        onClick={() => {
                          setEmailCount(n);
                          queryClient.invalidateQueries({ queryKey: ['emails'] });
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          emailCount === n
                            ? 'bg-cream-600/15 text-cream-400 border border-cream-600/25'
                            : 'bg-ink-800/30 text-ink-400 border border-ink-700/30 hover:border-ink-600/40'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stats */}
        {emails.length > 0 && <StatsBar emails={emails} summaries={summaries} />}

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => summarizeAllMutation.mutate()}
            disabled={summarizeAllMutation.isPending || emails.length === 0}
            className={`
              inline-flex items-center gap-2.5 px-6 py-3 rounded-xl
              font-semibold text-sm transition-all duration-200
              ${summarizeAllMutation.isPending || emails.length === 0
                ? 'bg-cream-700/20 text-cream-600/50 cursor-not-allowed'
                : 'bg-gradient-to-r from-cream-600 to-cream-500 text-ink-950 hover:shadow-lg hover:shadow-cream-600/20 hover:-translate-y-0.5 cursor-pointer'
              }
            `}
          >
            {summarizeAllMutation.isPending ? (
              <>
                <div className="w-4 h-4 rounded-full border-2 border-ink-950/30 border-t-ink-950 animate-spin" />
                Summarizing…
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Summarize All
              </>
            )}
          </button>

          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-ink-800/30 border border-ink-700/30 text-ink-300 text-sm font-medium hover:border-ink-600/40 hover:text-ink-100 transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isFetching ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {/* Filters */}
        {hasSummaries && (
          <FilterBar filter={filter} setFilter={setFilter} emails={emails} summaries={summaries} />
        )}

        {/* Email List */}
        <div className="space-y-2">
          {isLoading ? (
            <div className="space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="glass-card rounded-xl p-5 shimmer" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-ink-800/40" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3 bg-ink-800/30 rounded-full w-1/3" />
                      <div className="h-4 bg-ink-800/30 rounded-full w-2/3" />
                      <div className="h-3 bg-ink-800/20 rounded-full w-full" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : emails.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="text-5xl mb-4">📭</div>
              <p className="text-ink-500 text-lg">No emails found</p>
            </motion.div>
          ) : filteredEmails.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-ink-500">No emails match this filter.</p>
              <button
                onClick={() => setFilter('all')}
                className="mt-3 text-sm text-cream-500 hover:text-cream-400 transition-colors"
              >
                Show all emails
              </button>
            </motion.div>
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredEmails.map((email, i) => (
                <EmailCard
                  key={email.id}
                  email={email}
                  summary={summaries[email.id]}
                  isSelected={selectedId === email.id}
                  index={i}
                  onSelect={() => setSelectedId(selectedId === email.id ? null : email.id)}
                  onSummarize={() => handleSummarizeSingle(email)}
                />
              ))}
            </AnimatePresence>
          )}
        </div>

        {/* Footer spacer */}
        <div className="h-8" />
      </main>
    </div>
  );
}
