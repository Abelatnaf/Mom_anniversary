import Hero from './components/Hero'
import CouponBook from './components/CouponBook'
import LoveGenerator from './components/LoveGenerator'
import VirtualGardenFooter from './components/VirtualGardenFooter'
import MemoryGallery from './components/gallery/MemoryGallery'

function App() {
  return (
    <div className="min-h-screen text-slate-700">
      <Hero />
      <main className="mx-auto w-full max-w-6xl space-y-16 px-4 pb-24 md:px-8">
        <MemoryGallery />
        <CouponBook />
        <LoveGenerator />
      </main>
      <VirtualGardenFooter />
    </div>
  )
}

export default App
