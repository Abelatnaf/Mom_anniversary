import { motion } from 'framer-motion'

const flowers = Array.from({ length: 16 }).map((_, index) => ({
  id: index,
  delay: index * 0.08
}))

export default function VirtualGardenFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-rose-100 bg-gradient-to-b from-[#fff8fb] to-[#fdfcf0] px-6 py-16 text-center">
      <h2 className="text-3xl text-slate-800 md:text-4xl">Our Virtual Garden</h2>
      <p className="mx-auto mt-3 max-w-2xl text-slate-600">
        Every bloom below is a small thank you for the countless ways you care for us every day.
      </p>
      <div className="mt-10 flex flex-wrap items-end justify-center gap-5">
        {flowers.map((flower) => (
          <motion.div
            key={flower.id}
            initial={{ scaleY: 0.2, opacity: 0.3 }}
            whileInView={{ scaleY: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: flower.delay }}
            className="flex origin-bottom flex-col items-center"
          >
            <div className="h-12 w-1 rounded-full bg-green-400" />
            <div className="relative h-10 w-10">
              <span className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-300" />
              <span className="absolute left-1/2 top-0 h-5 w-5 -translate-x-1/2 rounded-full bg-pink-300/90" />
              <span className="absolute bottom-0 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full bg-pink-300/90" />
              <span className="absolute left-0 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-pink-300/90" />
              <span className="absolute right-0 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-pink-300/90" />
            </div>
          </motion.div>
        ))}
      </div>
    </footer>
  )
}
