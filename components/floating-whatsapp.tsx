'use client'

import { useState } from 'react'
import { MessageCircle } from 'lucide-react'

type Ripple = { id: number; x: number; y: number; size: number }

export function FloatingWhatsApp() {
  const [ripples, setRipples] = useState<Ripple[]>([])

  const addRipple = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = e.currentTarget
    const rect = target.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height)
    const x = e.clientX - rect.left - size / 2
    const y = e.clientY - rect.top - size / 2
    const id = Date.now()

    setRipples((prev) => [...prev, { id, x, y, size }])
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id))
    }, 650)
  }

  return (
    <a
      href="https://wa.me/918007400050?text=Hi%2C%20I%27m%20interested%20in%20joining%20Fitnessize.%20Can%20you%20share%20membership%20details%3F"
      target="_blank"
      rel="noopener noreferrer"
      onClick={addRipple}
      className="animate-pulse-ring fixed bottom-8 right-8 z-40 p-4 bg-[#25D366] text-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 overflow-hidden"
      aria-label="WhatsApp"
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          className="animate-ripple absolute rounded-full bg-white/70 pointer-events-none"
          style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
        />
      ))}
      <MessageCircle size={32} fill="currentColor" />
    </a>
  )
}
