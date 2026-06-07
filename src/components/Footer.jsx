import { Linkedin, Github, Mail, ArrowUp } from 'lucide-react'
import { profile } from '../data/profile.js'

export default function Footer() {
  return (
    <footer className="border-t border-[color:var(--border)] py-10">
      <div className="section-pad flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold t-strong">{profile.name}</p>
          <p className="text-xs t-faint">{profile.title}</p>
        </div>

        <div className="flex items-center gap-2">
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-[color:var(--border)] bg-[color:var(--card)] p-2.5 t-soft transition hover:bg-black/5 dark:hover:bg-white/10 hover:t-strong">
            <Linkedin size={16} />
          </a>
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="rounded-full border border-[color:var(--border)] bg-[color:var(--card)] p-2.5 t-soft transition hover:bg-black/5 dark:hover:bg-white/10 hover:t-strong">
            <Github size={16} />
          </a>
          <a href={profile.links.email} className="rounded-full border border-[color:var(--border)] bg-[color:var(--card)] p-2.5 t-soft transition hover:bg-black/5 dark:hover:bg-white/10 hover:t-strong">
            <Mail size={16} />
          </a>
          <a href="#top" className="ml-2 rounded-full border border-[color:var(--border)] bg-[color:var(--card)] p-2.5 t-soft transition hover:bg-black/5 dark:hover:bg-white/10 hover:t-strong" title="Back to top">
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
      <p className="mt-6 text-center text-xs t-faint">
        © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind & Framer Motion.
      </p>
    </footer>
  )
}
