'use client'

import Image from 'next/image'
import { ChevronDown, Phone, MapPin } from 'lucide-react'
import { useEffect, useState } from 'react'

export function Hero() {
  const [bounce, setBounce] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const interval = setInterval(() => {
      setBounce((prev) => !prev)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const scrollToNext = () => {
    const element = document.getElementById('features')
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/gym-floor-real.jpg"
          alt="Fitnessize gym floor"
          fill
          className={`object-cover brightness-50 transition-transform duration-[3000ms] ease-out ${mounted ? 'scale-100' : 'scale-110'}`}
          priority
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 z-10" />

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center px-4 text-center">
        <div className="max-w-4xl">
          {/* Main Heading */}
          <h1
            className={`text-5xl md:text-7xl font-black mb-2 leading-tight transition-all duration-700 ease-out ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <span className="text-white block">YOUR SIZE.</span>
            <span className="text-[#FFE033] block">YOUR FITNESS.</span>
          </h1>

          {/* Subheading */}
          <p
            className={`text-base md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto font-light transition-all duration-700 ease-out delay-100 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Goregaon&apos;s most premium gym — Nautilus & Precor USA equipment, steam room, expert trainers.
          </p>

          {/* Rating Badge */}
          <div
            className={`flex items-center justify-center gap-2 mb-8 text-sm md:text-base text-gray-300 flex-wrap transition-all duration-700 ease-out delay-200 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <span className="text-2xl">⭐</span>
            <span className="font-semibold">4.7 / 5</span>
            <span>·</span>
            <span>217 Google Reviews</span>
            <span>·</span>
            <span>Goregaon West</span>
          </div>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center mb-12 transition-all duration-700 ease-out delay-300 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <a
              href="tel:+918007400050"
              className="flex items-center justify-center gap-2 px-8 py-3 bg-[#FFE033] text-[#080808] font-bold rounded-lg hover:bg-[#FFD700] hover:scale-[1.03] transition-all"
            >
              <Phone size={20} />
              Call Now
            </a>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=FITNESSIZE,+Ozone+Activity+Centre,+Goregaon+West,+Mumbai&destination_place_id=ChIJl9eUM-a35zsRpQ6wMa6fAt4"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-8 py-3 border-2 border-[#FFE033] text-[#FFE033] font-bold rounded-lg hover:bg-[#FFE033]/10 hover:scale-[1.03] transition-all"
            >
              <MapPin size={20} />
              Get Directions
            </a>
          </div>

          {/* Stats */}
          <div
            className={`grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-sm md:text-base transition-all duration-700 ease-out delay-[400ms] ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div>
              <div className="text-2xl md:text-3xl font-bold text-[#FFE033]">217+</div>
              <div className="text-gray-300 text-xs md:text-sm">Reviews</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-[#FFE033]">Nautilus</div>
              <div className="text-gray-300 text-xs md:text-sm">& Precor</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-[#FFE033]">Steam</div>
              <div className="text-gray-300 text-xs md:text-sm">Room</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-[#FFE033]">6AM–11PM</div>
              <div className="text-gray-300 text-xs md:text-sm">Daily</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <button
        onClick={scrollToNext}
        aria-label="Scroll down to see more"
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 text-[#FFE033] hover:text-white transition-all duration-500 ${
          bounce ? 'translate-y-0' : 'translate-y-2'
        }`}
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70">Scroll</span>
        <ChevronDown size={28} />
      </button>
    </section>
  )
}
