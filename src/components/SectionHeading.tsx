import { motion } from 'framer-motion'

/** Editorial section header: mono index number + oversized title + optional kicker. */
export default function SectionHeading({
  index,
  title,
  kicker,
}: {
  index: string
  title: string
  kicker?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-14"
    >
      <div className="flex items-baseline gap-4 hairline-b pb-4">
        <span className="font-mono text-xs text-[#ccff00] tracking-widest">{index}</span>
        {kicker && (
          <span className="font-mono text-xs text-[#8a8a93] tracking-[0.25em] uppercase">{kicker}</span>
        )}
      </div>
      <h2 className="mt-6 text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#f2f0ea] uppercase leading-[0.95]">
        {title}
      </h2>
    </motion.div>
  )
}
