import Image from 'next/image'
import { Reveal } from '@/components/reveal'

export function Equipment() {
  const zones = [
    {
      title: 'Strength Zone',
      image: '/images/gym-floor-real.jpg',
      description: 'Precor USA machines, dumbbells, barbells, bench press, squat rack',
    },
    {
      title: 'Cardio Zone',
      image: '/images/nautilus-equipment.jpg',
      description: 'Nautilus machines, treadmills, ellipticals, bikes',
    },
    {
      title: 'Wellness Zone',
      image: '/images/ozone-lobby.jpg',
      description: 'Steam room, stretching area, clean changing rooms, premium flooring',
    },
  ]

  return (
    <section id="equipment" className="py-20 bg-[#0a0a0a] px-4">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16 text-white">
            Our <span className="text-[#FFE033]">Facilities</span>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8">
          {zones.map((zone, index) => (
            <Reveal key={index} delay={index * 120}>
              <div className="group cursor-pointer">
                <div className="relative h-64 md:h-80 mb-4 rounded-lg overflow-hidden border-2 border-[#FFE033]/20 group-hover:border-[#FFE033] transition-all">
                  <Image
                    src={zone.image}
                    alt={zone.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{zone.title}</h3>
                <p className="text-gray-400 text-sm">{zone.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
