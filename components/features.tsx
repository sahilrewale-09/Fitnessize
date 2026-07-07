import { Dumbbell, Droplets, Users, Heart } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function Features() {
  const features = [
    {
      icon: Dumbbell,
      title: 'Premium Equipment',
      description:
        'Nautilus and Precor USA machines — the same brands used by international professional athletes',
    },
    {
      icon: Droplets,
      title: 'Steam Room',
      description:
        'Recover faster after every session with our in-house steam facility included in all memberships',
    },
    {
      icon: Users,
      title: 'Expert Trainers',
      description:
        'Avinash Sir and Santosh Sir personally guide every member. Beginners feel at home here.',
    },
    {
      icon: Heart,
      title: 'Real Community',
      description:
        'Birthdays celebrated, milestones shared. More than a gym — a family of fitness enthusiasts.',
    },
  ]

  return (
    <section id="features" className="py-20 bg-[#080808] px-4">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16 text-white">
            Why <span className="text-[#FFE033]">Fitnessize?</span>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Reveal key={index} delay={index * 100}>
                <div className="bg-[#111111] p-8 rounded-lg border border-[#FFE033]/20 hover:border-[#FFE033]/50 transition-all hover:shadow-lg hover:shadow-[#FFE033]/10 group h-full">
                  <div className="mb-4 p-4 bg-[#FFE033]/10 rounded-lg w-fit group-hover:bg-[#FFE033]/20 transition-colors">
                    <Icon size={32} className="text-[#FFE033]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
