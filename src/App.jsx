import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import AppointmentModal from './components/AppointmentModal'

// Pages
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Achievements from './pages/Achievements'
import Testimonials from './pages/Testimonials'
import Contact from './pages/Contact'

function App() {
  const [showAppointmentModal, setShowAppointmentModal] = useState(false)

  return (
    <Router>
      <div className="min-h-screen bg-white flex flex-col">
        <Header onAppointmentClick={() => setShowAppointmentModal(true)} />
        
        <main className="flex-grow">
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
      </div>
    </Router>
  )
}

export default App
