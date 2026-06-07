import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader.jsx'
import { journey } from '../data/profile.js'

export default function Journey() {
  return (
    <section id="journey" className="scroll-mt-24 py-24">
      <div className="section-pad">
        <SectionHeader
          eyebrow="The Journey"
          title="From curious student to AI builder"
          subtitle="A timeline of the milestones that shaped how I think and build."
        />

        <div className="relative mx-auto max-w-3xl">
          {/* center line */}
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-accent/60 via-white/10 to-transparent sm:left-1/2" />

          <div className="space-y-8">
            {journey.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`relative flex flex-col sm:flex-row sm:items-center ${
                  i % 2 === 0 ? 'sm:justify-start' : 'sm:flex-row-reverse'
                }`}
              >
                {/* dot */}
                <span
                  className={`absolute left-4 z-10 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full sm:left-1/2 ${
                    item.future ? 'bg-accent-cyan' : 'bg-accent'
                  } ring-4 ring-[color:var(--bg)]`}
                >
                  {item.future && <span className="absolute h-3 w-3 animate-ping rounded-full bg-accent-cyan/70" />}
                </span>

                <div className="ml-10 w-full sm:ml-0 sm:w-[calc(50%-2rem)]">
                  <div className="glass group rounded-2xl p-5 transition hover:border-accent/40 hover:bg-black/5 dark:hover:bg-white/[0.06]">
                    <span
                      className={`text-xs font-bold ${
                        item.future ? 'text-accent' : 'text-accent'
                      }`}
                    >
                      {item.year}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold t-strong">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed t-faint">{item.body}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
