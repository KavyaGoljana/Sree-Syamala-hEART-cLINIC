import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, HeartPulse, Zap, Pill, BarChart3, Stethoscope, Beaker } from 'lucide-react'

export default function Home({ onAppointmentClick }) {
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  const stats = [
    { value: '33+', label: 'Years Experience' },
    { value: '10K+', label: 'Patients Treated' },
    { value: '5000+', label: 'Procedures Done' },
    { value: '4', label: 'International Fellowships' }
  ]

  const services = [
    {
      icon: HeartPulse,
      title: 'Interventional Cardiology',
      desc: 'Advanced catheter-based techniques including angioplasty, stenting, and structural heart interventions.'
    },
    {
      icon: Zap,
      title: 'Cardiac Electrophysiology',
      desc: 'Diagnosis and treatment of heart rhythm disorders, arrhythmias, and pacemaker management.'
    },
    {
      icon: Pill,
      title: 'Heart Failure Management',
      desc: 'Comprehensive care for chronic heart failure with cutting-edge therapies and lifestyle optimization.'
    },
    {
      icon: BarChart3,
      title: 'ECG & 2D Echo',
      desc: 'State-of-the-art electrocardiography and echocardiography for accurate cardiac assessment.'
    },
    {
      icon: Stethoscope,
      title: 'Preventative Cardiology',
      desc: 'Proactive risk assessment and strategies to prevent heart disease before it begins.'
    },
    {
      icon: Beaker,
      title: 'Laboratory & Pharmacy',
      desc: 'On-site diagnostics, laboratory services, dietician consultation, and pharmacy support.'
    }
  ]

  const testimonials = [
    {
      name: 'A. Sree Ramani',
      text: 'Doctor Mukesh Rao garu is a well experienced doctor. I have a rare heart issue (Aorta arteries), he took up my case. Whenever I consult him, he listens and explains very patiently. I am happy with his treatment and highly recommend the doctor.',
      rating: 5
    },
    {
      name: 'Chalapathi P. Venkata',
      text: 'Excellent treatment. Diagnosing problems very skillfully and efficiently. Received timely and required treatment from Dr. Mukesh Rao garu, MD DM. This really increased my comfort in overcoming my problem. You are a big helping hand to many people. Thank you very much.',
      rating: 5
    },
    {
      name: 'Sai Krishna V.',
      text: 'I\'m being treated by Dr. Mukhesh Rao for 13 years now. Since I underwent PTCA 2007, till today my health is under good condition. With the kind of care and suggestions given by him my health is absolutely normal.',
      rating: 5
    },
    {
      name: 'Harish L.',
      text: 'Dr Mukesh Rao Sir is a very Excellent Doctor. He saved my life long back 10 years ago and under his guidance I have recovered very fast. I\'m very thankful to him and honestly I\'m speechless for his Friendly Behaviour. I strongly recommend his treatment to all my family and friends.',
      rating: 5
    }
  ]

  const whyChoose = [
    {
      title: 'International Recognition',
      desc: 'Fellowships from leading global cardiology societies — FACC, FSCAI, FESC.'
    },
    {
      title: 'Patient-First Approach',
      desc: 'Every patient is heard, every concern addressed. We believe in compassionate, personalized care.'
    },
    {
      title: 'Latest Technology',
      desc: 'Equipped with modern diagnostic tools for accurate, efficient cardiac assessment.'
    },
    {
      title: 'Easy Access',
      desc: 'Convenient evening hours and seamless appointment booking for your busy schedule.'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Background Image (16:9, centered text, left tint) */}
      <section
        className="relative w-full bg-cover bg-center"
        style={{ backgroundImage: "url('/images/bg.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        {/* force 16:9 box */}
        <div style={{ paddingTop: '56.25%' }} />

        {/* overlays: subtle full overlay + left->right gradient for darker left tint */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/20" />
          <div
            className="absolute inset-y-0 left-0 w-full"
            style={{
              background: 'linear-gradient(90deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.7) 25%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0) 85%)'
            }}
          />
        </div>

        {/* left-aligned content */}
        <div className="absolute inset-0 z-10 flex items-center justify-start px-6 md:px-12">
          <div className="max-w-2xl text-left text-white ml-2 md:ml-8">
            <p className="text-red-200 font-semibold mb-4">Sree Syamala Heart Clinic</p>
            <h1 className="text-4xl sm:text-6xl font-serif font-bold mb-6">Dr. Mukhesh V. Rao — Cardiology Specialist</h1>
            <p className="mb-6 text-lg">33 years of experience • Interventional cardiology • Patient-first care in Hyderabad</p>
            <div className="flex justify-start gap-4">
              <button onClick={onAppointmentClick} className="bg-[#DC2626] text-white px-6 py-3 rounded-full font-semibold">Book Appointment</button>
              <Link to="/contact" className="border border-white text-white px-6 py-3 rounded-full">Contact</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Minimal Style */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-5xl md:text-6xl font-serif font-bold text-[#DC2626] mb-3">{stat.value}</div>
                <p className="text-gray-600 font-medium text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section - Refined Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-4">
              Advanced Cardiac Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive care from prevention to intervention, powered by cutting-edge technology and decades of expertise.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => {
              const IconComponent = service.icon
              return (
                <div key={idx} className="card-premium group hover:border-[#DC2626] hover:shadow-xl transition-all duration-300">
                  <div className="w-14 h-14 mb-6 bg-red-50 rounded-2xl flex items-center justify-center group-hover:bg-[#DC2626] transition-all duration-300">
                    <IconComponent className="w-7 h-7 text-[#DC2626] group-hover:text-white transition-all" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Section - Elegant */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-4">
              Why Choose Us
            </h2>
            <div className="w-24 h-1 bg-[#DC2626] mx-auto mt-6"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {whyChoose.map((item, idx) => (
              <div key={idx} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                    <Heart className="h-6 w-6 text-[#DC2626]" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Premium */}
      <section className="burgundy-gradient text-white py-24 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-6xl md:text-7xl font-serif font-bold mb-6">Your Heart Deserves Excellence</h2>
          <p className="text-xl text-red-100 mb-10">Experience world-class cardiac care from India's most trusted cardiologist.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={onAppointmentClick} className="px-8 py-4 bg-white text-[#DC2626] rounded-full font-semibold hover:shadow-2xl transition text-lg">Book Appointment</button>
            <a href="tel:+919989964422" className="px-8 py-4 border-2 border-white text-white rounded-full hover:bg-white hover:text-[#DC2626] font-semibold transition text-lg">Call: +91 99899 64422</a>
          </div>
        </div>
      </section>
    </div>
  )
}
