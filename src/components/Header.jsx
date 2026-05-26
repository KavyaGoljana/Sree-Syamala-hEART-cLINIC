import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, MoonStar, SunMedium, X } from 'lucide-react'

export default function Header({ onAppointmentClick, theme, onToggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const isDark = theme === 'dark'

  const menuItems = [
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Achievements', path: '/achievements' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <header className="fixed w-full top-0 z-50 header-shell border-b border-gray-100/80">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition">
            <img src="/images/logo.png" alt="Sree Syamala Heart Clinic Logo" className="h-12 w-auto" />
            <div>
              <h1 className="text-lg font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                Sree Syamala
              </h1>
              <p className="text-xs text-[#EF4444] font-semibold">Heart Clinic</p>
            </div>
          </Link>

          <nav className="hidden lg:flex space-x-1">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-gray-700 hover:text-[#DC2626] px-4 py-2 font-medium transition duration-300 text-sm"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center space-x-4">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              className="theme-toggle-btn"
            >
              {isDark ? <SunMedium className="w-4 h-4" /> : <MoonStar className="w-4 h-4" />}
            </button>
            <button
              onClick={onAppointmentClick}
              className="bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white px-8 py-3 rounded-full hover:shadow-lg font-semibold transition duration-300 text-sm"
            >
              Book Appointment
            </button>
          </div>

          <div className="lg:hidden flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              className="theme-toggle-btn"
            >
              {isDark ? <SunMedium className="w-4 h-4" /> : <MoonStar className="w-4 h-4" />}
            </button>
            <button
              className="p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-gray-900" />
              ) : (
                <Menu className="w-6 h-6 text-gray-900" />
              )}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 py-4">
            <nav className="flex flex-col space-y-2">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-700 hover:text-[#DC2626] px-4 py-2 font-medium text-sm"
                >
                  {item.name}
                </Link>
              ))}
              <button
                onClick={() => {
                  setIsMenuOpen(false)
                  onAppointmentClick()
                }}
                className="bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white px-4 py-2 rounded-full font-semibold mx-4 mt-2 text-sm"
              >
                Book Appointment
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
