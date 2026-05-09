import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { X } from 'lucide-react'

export default function MemoryModal({ memory, onClose }) {
  useEffect(() => {
    if (!memory) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [memory, onClose])

  return (
    <AnimatePresence>
      {memory && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-label={`Memory from ${memory.year}`}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.98, opacity: 0 }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-3xl rounded-2xl bg-white p-4 shadow-xl md:p-6"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-3 top-3 rounded-full bg-white p-2 text-slate-500 shadow ring-1 ring-slate-200 transition hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
            >
              <span className="sr-only">Close memory modal</span>
              <X size={18} />
            </button>
            <img src={memory.src} alt={memory.alt} className="max-h-[70vh] w-full rounded-xl object-contain" />
            <p className="mt-4 text-sm text-slate-600 md:text-base">{memory.caption}</p>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
