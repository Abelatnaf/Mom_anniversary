import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Gift } from 'lucide-react'
import { coupons } from '../data/coupons'

const STORAGE_KEY = 'mothers-day-redeemed-coupons'

function readRedeemedCoupons() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    return JSON.parse(raw)
  } catch {
    return {}
  }
}

export default function CouponBook() {
  const [redeemed, setRedeemed] = useState(() => readRedeemedCoupons())
  const [burstCoupon, setBurstCoupon] = useState('')

  const couponItems = useMemo(() => coupons.map((coupon) => ({ ...coupon, redeemed: Boolean(redeemed[coupon.id]) })), [redeemed])

  const redeemCoupon = (id) => {
    if (redeemed[id]) return
    const next = { ...redeemed, [id]: true }
    setRedeemed(next)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    setBurstCoupon(id)
    window.setTimeout(() => setBurstCoupon(''), 900)
  }

  return (
    <section className="rounded-3xl bg-[#fff7f7] p-6 shadow-lg ring-1 ring-rose-100 md:p-8">
      <h2 className="text-3xl text-slate-800 md:text-4xl">Digital Coupon Book</h2>
      <p className="mt-2 text-slate-600">Tap a coupon to redeem a little treat made with love.</p>
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {couponItems.map((coupon) => (
          <div key={coupon.id} className="relative overflow-hidden rounded-2xl border-2 border-dashed border-rose-300 bg-white p-5">
            {burstCoupon === coupon.id && (
              <div className="pointer-events-none absolute inset-0">
                {Array.from({ length: 10 }).map((_, index) => (
                  <motion.span
                    key={index}
                    className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full bg-pink-400"
                    initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                    animate={{
                      opacity: 0,
                      scale: 0.3,
                      x: Math.cos((index / 10) * Math.PI * 2) * 60,
                      y: Math.sin((index / 10) * Math.PI * 2) * 60
                    }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                  />
                ))}
              </div>
            )}
            <div className="flex items-start gap-3">
              <Gift className="mt-0.5 text-rose-500" size={20} />
              <div>
                <h3 className="text-xl text-slate-800">{coupon.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{coupon.details}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => redeemCoupon(coupon.id)}
              disabled={coupon.redeemed}
              className={`mt-4 rounded-full px-4 py-2 text-sm font-semibold transition ${
                coupon.redeemed
                  ? 'cursor-not-allowed bg-emerald-100 text-emerald-700'
                  : 'bg-[#ff8c8c] text-white hover:bg-rose-500'
              }`}
            >
              {coupon.redeemed ? 'Redeemed' : 'Redeem'}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
