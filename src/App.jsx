import { useEffect, useRef, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import AppointmentModal from './components/AppointmentModal'
import PulseLoader from './components/PulseLoader'
import HeartBackground from './components/HeartBackground'
import BlobCursor from './components/BlobCursor'

// Pages
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Achievements from './pages/Achievements'
import Testimonials from './pages/Testimonials'
import Contact from './pages/Contact'

function AppShell() {
  const location = useLocation()
  const [showAppointmentModal, setShowAppointmentModal] = useState(false)
  const [loading, setLoading] = useState(true)
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light'
    return window.localStorage.getItem('doctor-theme') || 'light'
  })
  const hasBooted = useRef(false)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false)
      hasBooted.current = true
    }, 1000)

    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    document.documentElement.scrollTop = 0
  }, [])

  useEffect(() => {
    if (!hasBooted.current) return

    setLoading(true)
    const timer = window.setTimeout(() => setLoading(false), 700)

    return () => window.clearTimeout(timer)
  }, [location.pathname])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  useEffect(() => {
    if (!hasBooted.current) return

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    document.documentElement.scrollTop = 0

    setLoading(true)
    const timer = window.setTimeout(() => setLoading(false), 700)

    return () => window.clearTimeout(timer)
  }, [location.pathname])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    const reveals = document.querySelectorAll('.reveal-on-scroll')
    reveals.forEach((node) => observer.observe(node))

    return () => observer.disconnect()
  }, [location.pathname])

  useEffect(() => {
    document.body.classList.toggle('theme-dark', theme === 'dark')
    document.body.classList.toggle('theme-light', theme === 'light')
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('doctor-theme', theme)
    }
  }, [theme])

  return (
    <div className="relative min-h-screen flex flex-col">
      <HeartBackground />
      {loading && <PulseLoader />}
      <Header
        onAppointmentClick={() => setShowAppointmentModal(true)}
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
      />
      <main className="relative z-10 flex-grow page-shell">
        <Routes>
          <Route path="/" element={<Home onAppointmentClick={() => setShowAppointmentModal(true)} />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer onAppointmentClick={() => setShowAppointmentModal(true)} />
      {showAppointmentModal && (
        <AppointmentModal onClose={() => setShowAppointmentModal(false)} />
      )}
      <BlobCursor />
    </div>
  )
}

function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  )
}

export default App
