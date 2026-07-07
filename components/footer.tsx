export function Footer() {
  return (
    <footer className="bg-[#000000] border-t border-[#FFE033]/20 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-[#FFE033] rounded-full flex items-center justify-center font-bold text-[#080808] text-sm">
                F
              </div>
              <span className="text-lg font-bold text-white">Fitnessize</span>
            </div>
            <p className="text-gray-400 text-sm">Your Size. Your Fitness.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#features" className="text-gray-400 hover:text-[#FFE033] transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#equipment" className="text-gray-400 hover:text-[#FFE033] transition-colors">
                  Equipment
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-gray-400 hover:text-[#FFE033] transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#reviews" className="text-gray-400 hover:text-[#FFE033] transition-colors">
                  Reviews
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-3">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="tel:+918007400050"
                  className="text-gray-400 hover:text-[#FFE033] transition-colors"
                >
                  080074 00050
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/918007400050"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-[#FFE033] transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li className="text-gray-400">
                Goregaon West, Mumbai
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#FFE033]/20 pt-8">
          <p className="text-center text-gray-500 text-sm">
            © 2024 Fitnessize. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
