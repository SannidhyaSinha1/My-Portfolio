import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, Download, Sun, Moon } from 'lucide-react'
import { profile } from '../data/profile.js'
import { useTheme } from '../lib/theme.jsx'

const links = [
  { label: 'Journey', href: '#journey' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

function ThemeToggle() {
  const { theme, toggle } = useTheme()
  return (
    <button
      onClick={toggle}
      className="glass flex h-9 w-9 items-center justify-center rounded-full transition hover:-translate-y-0.5"
      title={theme === 'dark' ? 'Switch to light' : 'Switch to dark'}
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? <Sun size={16} className="text-amber-300" /> : <Moon size={16} className="t-soft" />}
    </button>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'py-2.5' : 'py-4'}`}
    >
      <nav
        className={`section-pad flex items-center justify-between rounded-2xl transition-all duration-300 ${
          scrolled ? 'glass-strong !max-w-5xl px-4 py-2.5' : ''
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-cyan text-sm font-extrabold text-white">
            S
          </span>
          <span className="text-sm font-semibold t-strong">{profile.firstName}</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-sm t-faint transition hover:bg-black/5 hover:t-strong dark:hover:bg-white/5"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href={profile.links.resume} download className="btn-primary hidden !px-4 !py-2.5 sm:inline-flex">
            <Download size={15} /> Resume
          </a>
          <button className="rounded-lg p-2 t-strong md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="section-pad mt-2 md:hidden">
          <div className="glass-strong flex flex-col gap-1 rounded-2xl p-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm t-soft transition hover:bg-black/5 dark:hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
            <a href={profile.links.resume} download className="btn-primary mt-1 justify-center">
              <Download size={15} /> Download Resume
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}
