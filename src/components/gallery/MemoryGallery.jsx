import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import memories from '../../data/memories.json'
import MemoryCard from './MemoryCard'
import MemoryModal from './MemoryModal'

const allTags = ['All', ...new Set(memories.flatMap((memory) => memory.tags))]

export default function MemoryGallery() {
  const [activeTag, setActiveTag] = useState('All')
  const [selectedMemory, setSelectedMemory] = useState(null)

  const groupedMemories = useMemo(() => {
    const filtered = activeTag === 'All' ? memories : memories.filter((memory) => memory.tags.includes(activeTag))
    return Object.entries(
      filtered.reduce((acc, memory) => {
        const yearKey = String(memory.year)
        if (!acc[yearKey]) acc[yearKey] = []
        acc[yearKey].push(memory)
        return acc
      }, {})
    ).sort((a, b) => Number(a[0]) - Number(b[0]))
  }, [activeTag])

  return (
    <section id="memories" className="rounded-3xl bg-white/80 p-6 shadow-lg ring-1 ring-rose-100 backdrop-blur md:p-8">
      <div className="mb-8">
        <h2 className="text-3xl text-slate-800 md:text-4xl">Memory Timeline</h2>
        <p className="mt-2 text-slate-600">A journey through the years, one precious moment at a time.</p>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {allTags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setActiveTag(tag)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              activeTag === tag ? 'bg-[#ff8c8c] text-white shadow' : 'bg-rose-100 text-rose-700 hover:bg-rose-200'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="space-y-10">
        {groupedMemories.map(([year, yearMemories]) => (
          <motion.div key={year} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="mb-4 inline-flex rounded-full bg-[#fed6ff] px-4 py-1 text-sm font-semibold text-purple-800">{year}</div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {yearMemories.map((memory, index) => (
                <MemoryCard key={memory.id} memory={memory} index={index} onOpen={setSelectedMemory} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {groupedMemories.length === 0 && (
        <p className="rounded-xl bg-rose-50 p-4 text-sm text-rose-700">No memories found for this filter yet.</p>
      )}

      <MemoryModal memory={selectedMemory} onClose={() => setSelectedMemory(null)} />
    </section>
  )
}
