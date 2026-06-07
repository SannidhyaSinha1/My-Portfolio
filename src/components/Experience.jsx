import { motion } from 'framer-motion'
import { Briefcase, GraduationCap } from 'lucide-react'
import SectionHeader from './SectionHeader.jsx'
import { experience, education } from '../data/profile.js'

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-24">
      <div className="section-pad">
        <SectionHeader
          eyebrow="Experience & Education"
          title="Where I've worked and studied"
        />

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Experience */}
          <div>
            <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold t-strong">
              <Briefcase size={18} className="text-accent" /> Experience
            </h3>
            <div className="space-y-5">
              {experience.map((e, i) => (
                <motion.div
                  key={e.company}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="glass rounded-2xl p-5 transition hover:border-accent/40"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-semibold t-strong">{e.role}</h4>
                    <span className="text-xs t-faint">{e.period}</span>
                  </div>
                  <p className="mt-0.5 text-sm text-accent">
                    {e.company} · {e.mode}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {e.points.map((pt, idx) => (
                      <li key={idx} className="flex gap-2 text-sm leading-relaxed t-faint">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-cyan" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {e.stack.map((t) => (
                      <span key={t} className="chip !py-0.5 !text-[11px]">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold t-strong">
              <GraduationCap size={18} className="text-accent" /> Education
            </h3>
            <div className="space-y-5">
              {education.map((ed, i) => (
                <motion.div
                  key={ed.school}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`glass rounded-2xl p-5 transition hover:border-accent/40 ${
                    ed.highlight ? 'ring-1 ring-accent/30' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-semibold t-strong">{ed.school}</h4>
                    <span className="text-xs t-faint">{ed.period}</span>
                  </div>
                  <p className="mt-0.5 text-sm t-faint">{ed.degree}</p>
                  <p className="mt-2 inline-block rounded-lg bg-accent/10 px-2.5 py-1 text-sm font-semibold text-accent">
                    {ed.detail}
                  </p>
                  <p className="mt-2 text-xs t-faint">{ed.place}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
