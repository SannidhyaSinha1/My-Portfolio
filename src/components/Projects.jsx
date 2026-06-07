import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, ChevronDown, Target, Lightbulb, Mountain, GraduationCap } from 'lucide-react'
import SectionHeader from './SectionHeader.jsx'
import { projects } from '../data/profile.js'

function Detail({ icon: Icon, label, text }) {
  return (
    <div>
      <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-accent">
        <Icon size={13} /> {label}
      </p>
      <p className="text-sm leading-relaxed t-soft">{text}</p>
    </div>
  )
}

function ProjectCard({ p, index }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-3xl"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${p.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
      <div className="glass relative flex h-full flex-col rounded-3xl p-6 transition-transform duration-300 group-hover:-translate-y-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            {p.featured && (
              <span className="chip mb-2 !py-0.5 !text-[10px] uppercase tracking-wide text-accent">
                Featured
              </span>
            )}
            <h3 className="text-xl font-bold t-strong">{p.title}</h3>
            <p className="mt-0.5 text-xs t-faint">{p.period}</p>
          </div>
          <div className="flex gap-1.5">
            {p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[color:var(--border)] bg-[color:var(--card)] p-2 t-soft transition hover:bg-black/5 dark:hover:bg-white/10 hover:t-strong"
                title="GitHub"
              >
                <Github size={15} />
              </a>
            )}
            {p.demo && (
              <a
                href={p.demo}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[color:var(--border)] bg-[color:var(--card)] p-2 t-soft transition hover:bg-black/5 dark:hover:bg-white/10 hover:t-strong"
                title="Live demo"
              >
                <ExternalLink size={15} />
              </a>
            )}
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed t-soft">{p.tagline}</p>

        {/* metrics */}
        <div className="mt-5 grid grid-cols-3 gap-2">
          {p.metrics.map((m) => (
            <div key={m.label} className="rounded-xl border border-[color:var(--border)] bg-[color:var(--card)] px-2 py-2.5 text-center">
              <p className="text-base font-bold t-strong">{m.value}</p>
              <p className="text-[10px] leading-tight t-faint">{m.label}</p>
            </div>
          ))}
        </div>

        {/* tech */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tech.map((t) => (
            <span key={t} className="chip !py-0.5 !text-[11px]">
              {t}
            </span>
          ))}
        </div>

        {/* expandable case study */}
        <button
          onClick={() => setOpen((o) => !o)}
          className="mt-5 flex items-center justify-center gap-1.5 rounded-full border border-[color:var(--border)] bg-[color:var(--card)] py-2.5 text-sm font-medium t-soft transition hover:bg-black/5 dark:hover:bg-white/[0.07]"
        >
          {open ? 'Hide case study' : 'Read the full case study'}
          <ChevronDown size={15} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden"
            >
              <div className="mt-5 space-y-4 border-t border-[color:var(--border)] pt-5">
                <Detail icon={Target} label="Problem" text={p.problem} />
                <Detail icon={Lightbulb} label="Solution" text={p.solution} />
                <Detail icon={Mountain} label="Challenges" text={p.challenges} />
                <Detail icon={GraduationCap} label="Key learnings" text={p.learnings} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-24">
      <div className="section-pad">
        <SectionHeader
          eyebrow="Projects"
          title="Things I've built"
          subtitle="Real projects with real outcomes — click any card for the full problem-to-impact case study."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
