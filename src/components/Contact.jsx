import { useState } from 'react'
import { motion } from 'framer-motion'
import { Linkedin, Github, Mail, Send, Check, Copy } from 'lucide-react'
import SectionHeader from './SectionHeader.jsx'
import { profile } from '../data/profile.js'

const socials = [
  { icon: Linkedin, label: 'LinkedIn', value: 'sannidhya-sinha', href: profile.links.linkedin },
  { icon: Github, label: 'GitHub', value: 'SannidhyaSinha1', href: profile.links.github },
  { icon: Mail, label: 'Email', value: profile.email, href: profile.links.email },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name || 'someone'}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="scroll-mt-24 py-24">
      <div className="section-pad">
        <SectionHeader
          eyebrow="Contact"
          title="Let's build something"
          subtitle="Recruiting, collaborating, or just want to talk F1 and football? Reach out."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left: socials */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-3"
          >
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="glass group flex items-center gap-4 rounded-2xl p-5 transition hover:border-accent/40 hover:bg-black/5 dark:hover:bg-white/[0.06]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent/30 to-accent-cyan/20 text-accent transition group-hover:scale-110">
                  <s.icon size={22} />
                </span>
                <div>
                  <p className="text-sm font-semibold t-strong">{s.label}</p>
                  <p className="text-xs t-faint">{s.value}</p>
                </div>
              </a>
            ))}
            <button
              onClick={copyEmail}
              className="btn-ghost mt-1 justify-center"
            >
              {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
              {copied ? 'Email copied!' : 'Copy email address'}
            </button>
          </motion.div>

          {/* Right: form */}
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="glass flex flex-col gap-4 rounded-2xl p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="rounded-xl border border-[color:var(--border)] bg-[color:var(--card)] px-4 py-3 text-sm t-strong placeholder:text-[color:var(--text-faint)] focus:border-accent/50 focus:outline-none"
              />
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Your email"
                className="rounded-xl border border-[color:var(--border)] bg-[color:var(--card)] px-4 py-3 text-sm t-strong placeholder:text-[color:var(--text-faint)] focus:border-accent/50 focus:outline-none"
              />
            </div>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="What's on your mind?"
              className="resize-none rounded-xl border border-[color:var(--border)] bg-[color:var(--card)] px-4 py-3 text-sm t-strong placeholder:text-[color:var(--text-faint)] focus:border-accent/50 focus:outline-none"
            />
            <button type="submit" className="btn-primary justify-center">
              {sent ? <Check size={16} /> : <Send size={16} />}
              {sent ? 'Opening your mail app…' : 'Send message'}
            </button>
            <p className="text-center text-[11px] t-faint">
              Opens your email client pre-filled — no server required.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
