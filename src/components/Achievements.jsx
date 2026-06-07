import { motion } from 'framer-motion'
import { Sparkles, BarChart3, GraduationCap, Award } from 'lucide-react'
import SectionHeader from './SectionHeader.jsx'
import { achievements } from '../data/profile.js'

const icons = { Sparkles, BarChart3, GraduationCap, Award }

export default function Achievements() {
  return (
    <section id="achievements" className="scroll-mt-24 py-24">
      <div className="section-pad">
        <SectionHeader
          eyebrow="Achievements"
          title="Certifications & milestones"
          subtitle="Recognized credentials and academic wins along the way."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((a, i) => {
            const Icon = icons[a.icon] || Award
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="glass group relative overflow-hidden rounded-2xl p-5"
              >
                <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-accent/20 blur-2xl transition group-hover:bg-accent/40" />
                <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/30 to-accent-cyan/20 text-accent">
                  <Icon size={20} />
                </span>
                <span className="mt-4 block text-[11px] font-semibold uppercase tracking-wide text-accent">
                  {a.type}
                </span>
                <h3 className="mt-1 text-sm font-semibold leading-snug t-strong">{a.title}</h3>
                <p className="mt-1.5 text-xs t-faint">{a.issuer}</p>
                <p className="mt-1 text-xs t-faint">{a.date}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
