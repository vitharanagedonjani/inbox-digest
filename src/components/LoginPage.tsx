import { motion } from 'framer-motion';
import { Shield, Sparkles, Inbox, ArrowRight } from 'lucide-react';
import { useAuth } from '@/lib/auth';

export function LoginPage() {
  const { signIn, gsiReady } = useAuth();
  const missingConfig = !import.meta.env.VITE_GOOGLE_CLIENT_ID;

  if (missingConfig) {
    return <SetupGuide />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center noise-overlay overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cream-600/[0.03] rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-amber-600/[0.02] rounded-full blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 text-center px-6 max-w-md"
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="mx-auto mb-8 w-16 h-16 rounded-2xl bg-ink-900 border border-ink-800/60 flex items-center justify-center glow-cream"
        >
          <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
            <path d="M8 14L20 8L32 14V26L20 32L8 26V14Z" stroke="#E2C896" strokeWidth="1.5" fill="none" />
            <path d="M8 14L20 20L32 14" stroke="#E2C896" strokeWidth="1.5" />
            <path d="M20 20V32" stroke="#E2C896" strokeWidth="1.5" />
          </svg>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="font-display text-5xl sm:text-6xl text-white mb-4 leading-[1.1] tracking-tight"
        >
          Inbox
          <span className="text-cream-500"> Digest</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-ink-400 text-lg mb-10 leading-relaxed max-w-sm mx-auto"
        >
          AI-powered summaries for your email. 
          Cut through the noise, focus on what matters.
        </motion.p>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex justify-center gap-6 mb-10"
        >
          {[
            { icon: Sparkles, label: 'AI Summaries' },
            { icon: Inbox, label: 'Smart Triage' },
            { icon: Shield, label: 'Read-Only' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-ink-800/40 border border-ink-700/30 flex items-center justify-center">
                <Icon className="w-4 h-4 text-cream-500/70" />
              </div>
              <span className="text-[11px] text-ink-500 font-medium">{label}</span>
            </div>
          ))}
        </motion.div>

        {/* Sign in button */}
        <motion.button
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          onClick={signIn}
          disabled={!gsiReady}
          className={`
            group inline-flex items-center gap-3 px-8 py-4 rounded-2xl
            bg-white text-ink-950 font-semibold text-[15px]
            shadow-lg shadow-black/20
            transition-all duration-300
            ${gsiReady
              ? 'hover:shadow-xl hover:shadow-cream-500/10 hover:-translate-y-0.5 cursor-pointer'
              : 'opacity-50 cursor-not-allowed'
            }
          `}
        >
          <svg width="20" height="20" viewBox="0 0 48 48" className="flex-shrink-0">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
          </svg>
          Sign in with Google
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-ink-600 text-xs mt-6"
        >
          Read-only access to Gmail. We never store your emails.
        </motion.p>
      </motion.div>
    </div>
  );
}

function SetupGuide() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="glass-card max-w-lg p-8 rounded-2xl">
        <div className="text-4xl mb-4">⚙️</div>
        <h1 className="font-display text-3xl text-white mb-3">Setup Required</h1>
        <p className="text-ink-400 text-sm leading-relaxed mb-6">
          Add your Google OAuth Client ID to get started:
        </p>
        <div className="space-y-3 text-sm text-ink-300">
          <div className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-lg bg-cream-600/10 text-cream-500 text-xs font-bold flex items-center justify-center">1</span>
            <span>Go to <strong className="text-white">Google Cloud Console</strong> → APIs & Services → Credentials</span>
          </div>
          <div className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-lg bg-cream-600/10 text-cream-500 text-xs font-bold flex items-center justify-center">2</span>
            <span>Create an <strong className="text-white">OAuth 2.0 Client ID</strong> (Web application)</span>
          </div>
          <div className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-lg bg-cream-600/10 text-cream-500 text-xs font-bold flex items-center justify-center">3</span>
            <span>Enable the <strong className="text-white">Gmail API</strong> in your project</span>
          </div>
          <div className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-lg bg-cream-600/10 text-cream-500 text-xs font-bold flex items-center justify-center">4</span>
            <span>Create a <code className="px-1.5 py-0.5 rounded bg-ink-800 text-cream-400 text-xs font-mono">.env.local</code> file with:</span>
          </div>
        </div>
        <pre className="mt-4 p-4 bg-ink-950 rounded-xl text-xs font-mono text-cream-400 border border-ink-800/50 overflow-x-auto">
{`VITE_GOOGLE_CLIENT_ID=your-id.apps.googleusercontent.com
ANTHROPIC_API_KEY=sk-ant-...`}
        </pre>
      </div>
    </div>
  );
}
