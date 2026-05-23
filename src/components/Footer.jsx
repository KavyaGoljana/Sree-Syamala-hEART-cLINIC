import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react'

export default function Footer({ onAppointmentClick }) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              Sree Syamala
            </h3>
            <p className="text-[#EF4444] text-sm font-semibold mb-4">Heart Clinic</p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Excellence in cardiac care with compassion and expertise.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-6">Navigation</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Doctor', path: '/about' },
                { name: 'Services', path: '/services' },
                { name: 'Achievements', path: '/achievements' },
                { name: 'Reviews', path: '/testimonials' },
              ].map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="text-gray-400 hover:text-[#EF4444] transition text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-white mb-6">Contact</h4>
            <div className="space-y-4">
              <a href="tel:+919989964422" className="flex items-center space-x-3 text-gray-400 hover:text-[#EF4444] transition text-sm">
                <Phone className="w-4 h-4" />
                <span>+91 99899 64422</span>
              </a>
              <a href="mailto:dr.mukheshrao@gmail.com" className="flex items-center space-x-3 text-gray-400 hover:text-[#EF4444] transition text-sm">
                <Mail className="w-4 h-4" />
                <span>dr.mukheshrao@gmail.com</span>
              </a>
              <div className="flex items-start space-x-3 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Hyderabad, Telangana 500 060</span>
              </div>
            </div>
          </div>

          {/* Social & CTA */}
          <div>
            <h4 className="font-semibold text-white mb-6">Connect</h4>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-[#EF4444] rounded-lg flex items-center justify-center transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-[#EF4444] rounded-lg flex items-center justify-center transition">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-[#EF4444] rounded-lg flex items-center justify-center transition">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
            <button
              onClick={onAppointmentClick}
              className="w-full bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white py-2.5 rounded-lg font-semibold hover:shadow-premium transition text-sm"
            >
              Book Now
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-xs">
              &copy; {currentYear} Sree Syamala Heart Clinic. All rights reserved.
            </p>
            <p className="text-gray-400 text-xs">
              Designed for excellence in cardiac care
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
