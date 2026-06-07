import { motion } from 'framer-motion'
import { Code2, Boxes, BrainCircuit, Database } from 'lucide-react'
import SectionHeader from './SectionHeader.jsx'
import { skills } from '../data/profile.js'

const icons = { Code2, Boxes, BrainCircuit, Database }

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-24">
      <div className="section-pad">
        <SectionHeader
          eyebrow="Skills"
          title="My technical toolkit"
          subtitle="The languages, frameworks and tools I use to take ideas from zero to shipped."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {skills.map((group, gi) => {
            const Icon = icons[group.icon] || Code2
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: gi * 0.08 }}
                className="glass group rounded-3xl p-6 transition hover:border-accent/40 hover:bg-black/5 dark:hover:bg-white/[0.06]"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent/30 to-accent-cyan/20 text-accent">
                    <Icon size={20} />
                  </span>
                  <h3 className="text-lg font-semibold t-strong">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item, ii) => (
                    <motion.span
                      key={item}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: ii * 0.03 }}
                      whileHover={{ y: -3 }}
                      className="cursor-default rounded-xl border border-[color:var(--border)] bg-[color:var(--card)] px-3.5 py-2 text-sm font-medium t-soft transition hover:border-accent/50 hover:bg-accent/10 hover:t-strong"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
