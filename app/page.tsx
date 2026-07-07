import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { Features } from '@/components/features'
import { Equipment } from '@/components/equipment'
import { Gallery } from '@/components/gallery'
import { Reviews } from '@/components/reviews'
import { Contact } from '@/components/contact'
import { FloatingWhatsApp } from '@/components/floating-whatsapp'
import { Footer } from '@/components/footer'

export default function Page() {
  return (
    <main className="w-full bg-[#080808]">
      <Navbar />
      <Hero />
      <Features />
      <Equipment />
      <Gallery />
      <Reviews />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  )
}
