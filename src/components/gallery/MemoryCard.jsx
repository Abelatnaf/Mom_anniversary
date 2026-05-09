import { motion } from 'framer-motion'

export default function MemoryCard({ memory, index, onOpen }) {
  const baseRotation = (index % 2 === 0 ? -1 : 1) * (2 + (index % 3))

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(memory)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: (index % 6) * 0.05 }}
      whileHover={{ rotate: 0, y: -6 }}
      className="w-full rounded-xl bg-white p-3 text-left shadow-md ring-1 ring-slate-200/70 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
      style={{ rotate: `${baseRotation}deg` }}
    >
      <div className="aspect-[4/3] overflow-hidden rounded-md bg-pink-50">
        <img src={memory.src} alt={memory.alt} className="h-full w-full object-cover" loading="lazy" />
      </div>
      <p className="mt-3 line-clamp-2 text-sm text-slate-600">{memory.caption}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {memory.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-[#fed6ff] px-2.5 py-0.5 text-xs font-medium text-purple-700">
            {tag}
          </span>
        ))}
      </div>
    </motion.button>
  )
}
