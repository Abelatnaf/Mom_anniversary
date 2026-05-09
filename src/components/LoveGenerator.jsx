import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { loveReasons } from '../data/loveReasons'

export default function LoveGenerator() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextReason = () => {
    setCurrentIndex((previous) => {
      const randomShift = Math.floor(Math.random() * (loveReasons.length - 1)) + 1
      return (previous + randomShift) % loveReasons.length
    })
  }

  return (
    <section className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-purple-100 md:p-8">
      <h2 className="text-3xl text-slate-800 md:text-4xl">Why We Love You</h2>
      <p className="mt-2 text-slate-600">Press the button for a new reminder from our hearts.</p>
      <motion.div
        key={currentIndex}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 rounded-2xl bg-[#fed6ff]/60 p-6 text-lg text-purple-900"
      >
        {loveReasons[currentIndex]}
      </motion.div>
      <button
        type="button"
        onClick={nextReason}
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-purple-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-600"
      >
        <Sparkles size={16} />
        Show another reason
      </button>
    </section>
  )
}
