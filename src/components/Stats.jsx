import { motion } from 'framer-motion'
import { stats } from '../data/profile.js'

export default function Stats() {
  return (
    <section className="border-y border-[color:var(--border)] py-12">
      <div className="section-pad grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="text-center"
          >
            <p className="bg-gradient-to-r from-accent to-accent-violet bg-clip-text text-3xl font-extrabold text-transparent sm:text-4xl">
              {s.value}
            </p>
            <p className="mt-1 text-xs t-faint sm:text-sm">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
