import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

const floatingHearts = Array.from({ length: 14 }).map((_, index) => ({
  id: index,
  left: `${8 + index * 6.5}%`,
  duration: 7 + (index % 4) * 1.2,
  delay: (index % 5) * 0.6,
  size: 12 + (index % 3) * 4
}))

export default function Hero() {
  return (
    <header className="relative isolate overflow-hidden px-4 pb-20 pt-24 text-center md:pb-24 md:pt-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        {floatingHearts.map((heart) => (
          <motion.span
            key={heart.id}
            className="absolute top-full text-pink-300/60"
            style={{ left: heart.left }}
            animate={{ y: ['0%', '-125vh'], x: [0, 10, -10, 0], opacity: [0, 0.9, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: heart.duration, delay: heart.delay, ease: 'easeInOut' }}
          >
            <Heart fill="currentColor" size={heart.size} />
          </motion.span>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-rose-500"
      >
        For the best mom in the world
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="mx-auto max-w-4xl text-5xl leading-tight text-slate-800 md:text-7xl"
      >
        Happy Mother&apos;s Day
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mx-auto mt-6 max-w-2xl text-base text-slate-600 md:text-lg"
      >
        A little digital scrapbook made with love, full of memories, gratitude, and tiny surprises just for you.
      </motion.p>
    </header>
  )
}
