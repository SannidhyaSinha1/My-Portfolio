import { motion } from 'framer-motion'

export default function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className="mx-auto mb-12 max-w-2xl text-center"
    >
      {eyebrow && (
        <span className="chip mb-4 !text-[11px] uppercase tracking-wider text-accent">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl font-extrabold tracking-tight t-strong sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && <p className="mx-auto mt-4 max-w-xl t-faint text-balance">{subtitle}</p>}
    </motion.div>
  )
}
