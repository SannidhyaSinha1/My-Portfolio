import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader.jsx'
import { interests } from '../data/profile.js'

export default function BeyondCode() {
  return (
    <section id="beyond" className="scroll-mt-24 py-24">
      <div className="section-pad">
        <SectionHeader
          eyebrow="Personality"
          title="Beyond the Code"
          subtitle="What keeps me curious, competitive and inspired when I'm away from the keyboard."
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {interests.map((it, i) => (
            <motion.div
              key={it.label}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              whileHover={{ y: -8 }}
              className="glass group relative flex flex-col items-center overflow-hidden rounded-2xl p-6 text-center"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-accent/0 to-accent/10 opacity-0 transition group-hover:opacity-100" />
              <span className="relative text-4xl transition-transform duration-300 group-hover:scale-125">
                {it.emoji}
              </span>
              <h3 className="relative mt-3 text-sm font-semibold t-strong">{it.label}</h3>
              <p className="relative mt-1.5 text-xs leading-relaxed t-faint">{it.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
