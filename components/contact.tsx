'use client'

import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-[#080808] px-4">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16 text-white">
            Get In <span className="text-[#FFE033]">Touch</span>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          {/* Contact Info */}
          <Reveal>
            <div className="space-y-8">
              {/* Phone */}
              <div className="flex gap-4">
                <div className="p-4 bg-[#FFE033]/10 rounded-lg h-fit">
                  <Phone className="text-[#FFE033]" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Call Us</h3>
                  <a
                    href="tel:+918007400050"
                    className="text-[#FFE033] hover:text-white transition-colors text-lg font-semibold"
                  >
                    080074 00050
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex gap-4">
                <div className="p-4 bg-[#FFE033]/10 rounded-lg h-fit">
                  <MessageCircle className="text-[#FFE033]" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">WhatsApp</h3>
                  <a
                    href="https://wa.me/918007400050?text=Hi%2C%20I%27m%20interested%20in%20joining%20Fitnessize.%20Can%20you%20share%20membership%20details%3F"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FFE033] hover:text-white transition-colors font-semibold"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex gap-4">
                <div className="p-4 bg-[#FFE033]/10 rounded-lg h-fit">
                  <MapPin className="text-[#FFE033]" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Address</h3>
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=FITNESSIZE,+Ozone+Activity+Centre,+Goregaon+West,+Mumbai&destination_place_id=ChIJl9eUM-a35zsRpQ6wMa6fAt4"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-[#FFE033] transition-colors"
                  >
                    Ozone Activity Centre
                    <br />
                    Shrirang Sabde Marg
                    <br />
                    Siddharth Nagar, Goregaon West
                    <br />
                    Mumbai 400104
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="p-4 bg-[#FFE033]/10 rounded-lg h-fit">
                  <Clock className="text-[#FFE033]" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Hours</h3>
                  <p className="text-gray-300">
                    Mon – Sat: 6:00 AM – 11:00 PM
                    <br />
                    Sunday: 8:00 AM – 12:00 PM
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Map */}
          <Reveal delay={100}>
            <div className="rounded-lg overflow-hidden border-2 border-[#FFE033]/20 h-96">
              <iframe
                src="https://maps.google.com/maps?q=FITNESSIZE,Ozone+Activity+Centre,Goregaon+West,Mumbai&ll=19.158975,72.8426243&z=17&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>

        {/* CTA */}
        <Reveal>
          <div className="text-center space-y-4">
            <p className="text-gray-400 text-lg">Ready to start your fitness journey?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+918007400050"
                className="px-8 py-3 bg-[#FFE033] text-[#080808] font-bold rounded-lg hover:bg-[#FFD700] hover:scale-[1.03] transition-all"
              >
                Call Now
              </a>
              <a
                href="https://wa.me/918007400050?text=Hi%2C%20I%27m%20interested%20in%20joining%20Fitnessize.%20Can%20you%20share%20membership%20details%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 border-2 border-[#FFE033] text-[#FFE033] font-bold rounded-lg hover:bg-[#FFE033]/10 hover:scale-[1.03] transition-all"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
