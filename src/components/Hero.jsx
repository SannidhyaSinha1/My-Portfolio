import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, ArrowDown, User, FolderGit2, Sparkles, Gamepad2, Mail } from 'lucide-react'
import ChatExperience from './ChatExperience.jsx'
import Background from './Background.jsx'
import { profile } from '../data/profile.js'

// Big "memoji"-style avatar. Uses /profile.jpg if present, else a stylized gradient face.
function Memoji() {
  const [err, setErr] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.1 }}
      className="relative mx-auto"
    >
      <div className="animate-float">
        {!err ? (
          <img
            src="/profile.jpg"
            onError={() => setErr(true)}
            alt={profile.name}
            className="h-40 w-40 rounded-full object-cover shadow-2xl shadow-accent/20 ring-4 ring-white/40 dark:ring-white/10 sm:h-48 sm:w-48"
          />
        ) : (
          <div className="flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br from-accent via-accent-violet to-accent-cyan text-6xl font-black text-white shadow-2xl shadow-accent/30 ring-4 ring-white/40 dark:ring-white/10 sm:h-48 sm:w-48 sm:text-7xl">
            S
          </div>
        )}
      </div>
      <span className="glass absolute bottom-2 right-2 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium text-emerald-500 dark:text-emerald-400">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-soft" /> online
      </span>
    </motion.div>
  )
}

const pills = [
  { label: 'Me', icon: User, q: 'Tell me about yourself' },
  { label: 'Projects', icon: FolderGit2, q: 'What projects have you built?' },
  { label: 'Skills', icon: Sparkles, q: 'What technologies and skills do you have?' },
  { label: 'Fun', icon: Gamepad2, q: 'What do you do beyond coding for fun?' },
  { label: 'Contact', icon: Mail, q: 'How can I contact you?' },
]

export default function Hero() {
  const [input, setInput] = useState('')
  const [chatOpen, setChatOpen] = useState(false)
  const [query, setQuery] = useState('')

  const ask = (q) => {
    if (!q || !q.trim()) return
    setQuery(q.trim())
    setChatOpen(true)
    setInput('')
  }

  return (
    <section id="top" className="relative min-h-screen overflow-hidden">
      {/* fluid background — confined to the hero only */}
      <Background />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-5 pb-12 pt-24">
      {/* greeting */}
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-2 text-lg font-semibold t-strong"
      >
        Hey, I'm {profile.firstName} 👋
      </motion.p>

      {/* big title */}
      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className="mb-7 text-center text-5xl font-black leading-[1.02] tracking-tight t-strong sm:text-7xl"
      >
        Full&nbsp;Stack <span className="gradient-accent">&amp; AI</span>
        <br className="sm:hidden" /> Developer
      </motion.h1>

      {/* memoji */}
      <Memoji />

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-7 max-w-md text-center t-faint text-balance"
      >
        Skip the portfolio — talk to my AI twin and ask me anything about my work, skills and story.
      </motion.p>

      {/* input bar */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-6 w-full max-w-xl"
      >
        <div className="glass-strong flex items-center gap-2 rounded-full p-2 shadow-2xl shadow-black/10 dark:shadow-black/40 focus-within:border-accent/50">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && ask(input)}
            placeholder="Ask me anything…"
            className="flex-1 bg-transparent px-4 text-[15px] t-strong placeholder:text-[color:var(--text-faint)] focus:outline-none"
          />
          <button
            onClick={() => ask(input)}
            disabled={!input.trim()}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-accent to-accent-violet text-white shadow-lg shadow-accent/30 transition hover:shadow-accent/50 disabled:opacity-40"
            aria-label="Send"
          >
            <Send size={18} />
          </button>
        </div>
      </motion.div>

      {/* category pills */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mt-5 flex flex-wrap items-center justify-center gap-2.5"
      >
        {pills.map((p) => (
          <button
            key={p.label}
            onClick={() => ask(p.q)}
            className="glass group flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-medium t-soft transition hover:-translate-y-1 hover:t-strong"
          >
            <p.icon size={16} className="text-accent transition group-hover:scale-110" />
            {p.label}
          </button>
        ))}
      </motion.div>

      {/* scroll cue */}
      <motion.a
        href="#journey"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="mt-12 flex flex-col items-center gap-1 text-xs t-faint transition hover:t-soft"
      >
        Or scroll to explore the full portfolio
        <ArrowDown size={14} className="animate-bounce" />
      </motion.a>
      </div>

      <ChatExperience open={chatOpen} onClose={() => setChatOpen(false)} initialQuery={query} />
    </section>
  )
}
