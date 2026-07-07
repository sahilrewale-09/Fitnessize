'use client'

import Image from 'next/image'
import { useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const images = [
    {
      src: '/images/fitnessize-entrance.jpg',
      alt: 'Fitnessize entrance signage',
      title: 'Our Entrance',
    },
    {
      src: '/images/ozone-lobby.jpg',
      alt: 'Ozone Activity Centre lobby',
      title: 'Premium Lobby',
    },
    {
      src: '/images/gym-floor-real.jpg',
      alt: 'Strength zone with Precor equipment',
      title: 'Strength Zone',
    },
    {
      src: '/images/nautilus-equipment.jpg',
      alt: 'Nautilus equipment',
      title: 'Nautilus Equipment',
    },
    {
      src: '/images/member-training.jpg',
      alt: 'Member training at Fitnessize',
      title: 'Member Training',
    },
  ]

  const nextImage = () => {
    setSelectedImage((prev) => (prev === null ? 0 : (prev + 1) % images.length))
  }

  const prevImage = () => {
    setSelectedImage((prev) => (prev === null ? 0 : (prev - 1 + images.length) % images.length))
  }

  return (
    <section id="gallery" className="py-20 bg-[#080808] px-4">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16 text-white">
            Gallery <span className="text-[#FFE033]">Highlights</span>
          </h2>
        </Reveal>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <Reveal key={image.src} delay={index * 90}>
              <div
                onClick={() => setSelectedImage(index)}
                className="relative h-64 md:h-72 rounded-lg overflow-hidden cursor-pointer group border-2 border-[#FFE033]/20 hover:border-[#FFE033] transition-all"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-end justify-start p-4">
                  <p className="text-white font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    {image.title}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-[#FFE033] transition-colors"
          >
            <X size={32} />
          </button>

          {/* Previous Button */}
          <button
            onClick={prevImage}
            className="absolute left-4 text-white hover:text-[#FFE033] transition-colors"
          >
            <ChevronLeft size={40} />
          </button>

          {/* Main Image */}
          <div className="relative w-full h-full max-w-4xl max-h-[80vh] flex items-center justify-center">
            <Image
              src={images[selectedImage].src}
              alt={images[selectedImage].alt}
              fill
              className="object-contain"
              sizes="90vw"
            />
          </div>

          {/* Next Button */}
          <button
            onClick={nextImage}
            className="absolute right-4 text-white hover:text-[#FFE033] transition-colors"
          >
            <ChevronRight size={40} />
          </button>

          {/* Image Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm">
            {selectedImage + 1} / {images.length}
          </div>
        </div>
      )}
    </section>
  )
}
