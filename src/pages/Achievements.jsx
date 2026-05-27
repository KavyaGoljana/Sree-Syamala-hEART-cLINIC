import { Award, Trophy, Star, Zap } from 'lucide-react'
import { useEffect, useState } from 'react'

function AwardsShowcase() {
  const images = [
    '01-1.jpg','02-1.jpg','03-1.jpg','04-1.jpg','05-1.jpg','06-1.jpg','07-1.jpg','08-1.jpg',
    'skm_c224e23110220510_0002.jpg','skm_c224e23110220510_0005.jpg','skm_c224e23110220510_0007.jpg',
    'skm_c224e23110220510_0010.jpg','skm_c224e23110220510_0011.jpg','skm_c224e23110220510_0015.jpg',
    'skm_c224e23110221230_0001.jpg','skm_c224e23110221230_0003.jpg'
  ]

  const [activeIndex, setActiveIndex] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length)
    }, 4200)

    return () => clearInterval(timer)
  }, [images.length])

  const prevIndex = (activeIndex - 1 + images.length) % images.length
  const nextIndex = (activeIndex + 1) % images.length
  const center = `/certificates/${images[activeIndex]}`
  const left = `/certificates/${images[prevIndex]}`
  const right = `/certificates/${images[nextIndex]}`

  return (
    <div className="awards-frame">
      <button
        type="button"
        className="awards-side-card awards-left"
        onClick={() => setActiveIndex(prevIndex)}
        aria-label="Previous award"
      >
        <img src={left} alt="previous award" className="awards-side-img" loading="lazy" />
      </button>

      <div className="awards-main-card" role="img" aria-label="Current award">
        <img key={center} src={center} alt="current award" className="awards-main-img" loading="lazy" />
      </div>

      <button
        type="button"
        className="awards-side-card awards-right"
        onClick={() => setActiveIndex(nextIndex)}
        aria-label="Next award"
      >
        <img src={right} alt="next award" className="awards-side-img" loading="lazy" />
      </button>

      <div className="awards-dots" aria-hidden="true">
        {images.map((_, idx) => (
          <span key={idx} className={`awards-dot ${idx === activeIndex ? 'active' : ''}`}></span>
        ))}
      </div>
    </div>
  )
}

export default function Achievements() {
  const achievements = [
    {
      icon: Trophy,
      title: 'International Recognition',
      items: [
        'FACC - Fellow, American College of Cardiology',
        'FSCAI - Fellow, Society for Cardiovascular Angiography',
        'FESC - Fellow, European Society of Cardiology'
      ]
    },
    {
      icon: Award,
      title: 'Clinical Honors',
      items: [
        'Best Cardiologist Award 2022',
        'Excellence in Interventional Cardiology',
        'Patient Choice Award 2021'
      ]
    },
    {
      icon: Star,
      title: 'Professional Memberships',
      items: [
        'Indian Society of Cardiology',
        'Cardiological Society of India',
        'International Society of Cardiology'
      ]
    },
    {
      icon: Zap,
      title: 'Clinical Expertise',
      items: [
        '20+ Years of Clinical Experience',
        '1000+ Successful Interventions',
        'Advanced Certifications in Cardiology'
      ]
    }
  ]

  const publications = [
    'Published research in peer-reviewed cardiac journals',
    'Presented at international cardiology conferences',
    'Speaker at medical seminars and workshops',
    'Author of clinical guidelines for cardiac care'
  ]

  const trainingPrograms = [
    { title: 'Completed', desc: 'Advanced Interventional Cardiology Fellowship' },
    { title: 'Trained Under', desc: 'Renowned cardiologists from leading cardiac centers' },
    { title: 'International Experience', desc: 'Advanced training at global cardiac institutes' },
    { title: 'Continuous Learning', desc: 'Regular updates with latest cardiac advancements' }
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="page-heart-hero py-20 px-4 sm:px-6 lg:px-8 reveal-on-scroll">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Achievements & Accolades
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Recognized excellence and prestigious achievements in cardiac medicine
          </p>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 reveal-on-scroll">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Awards & Recognition
          </h2>
          <div className="h-1 w-24 bg-[#EF4444] mx-auto mb-12"></div>

          <div className="max-w-6xl mx-auto mb-12">
            <AwardsShowcase />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, idx) => {
              const Icon = achievement.icon
              return (
                <div key={idx} className="card-premium stagger" style={{ ['--delay']: `${0.06 * idx}s` }}>
                  <div className="w-12 h-12 bg-gradient-to-br from-[#DC2626] to-[#991B1B] rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">{achievement.title}</h3>
                  <ul className="space-y-2">
                    {achievement.items.map((item, i) => (
                      <li key={i} className="flex items-start space-x-2 text-sm text-gray-700 stagger" style={{ ['--delay']: `${0.03 * i}s` }}>
                        <span className="text-[#DC2626] font-bold mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Professional Credentials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white reveal-on-scroll">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Professional Credentials
          </h2>
          <div className="h-1 w-24 bg-[#EF4444] mx-auto mb-12"></div>

          <div className="card-premium shadow-premium-lg mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Degrees & Certifications</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <span className="text-[#EF4444] text-xl">•</span>
                    <span className="text-gray-700"><span className="font-semibold">MBBS</span> - Rangaraya Medical College, Kakinada (1993)</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-[#EF4444] text-xl">•</span>
                    <span className="text-gray-700"><span className="font-semibold">MD</span> - General Medicine, Dr. NTR University of Health Sciences (1998)</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-[#EF4444] text-xl">•</span>
                    <span className="text-gray-700"><span className="font-semibold">DM (Cardiology)</span> - Kasturba Medical College, Manipal University (2002)</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">International Recognition</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <span className="text-[#EF4444] text-xl">•</span>
                    <span className="text-gray-700"><span className="font-semibold">FSCAI</span> - Fellow, Society for Cardiovascular Angiography</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-[#EF4444] text-xl">•</span>
                    <span className="text-gray-700"><span className="font-semibold">FESC</span> - Fellow, European Society of Cardiology</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-[#EF4444] text-xl">•</span>
                    <span className="text-gray-700">Member of prestigious cardiac societies</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Highlights */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 reveal-on-scroll">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Training & Experience
          </h2>
          <div className="h-1 w-24 bg-[#EF4444] mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trainingPrograms.map((program, idx) => (
              <div key={idx} className="card-premium">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{program.title}</h3>
                <p className="text-gray-600 text-sm">{program.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Publications & Presentations */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white reveal-on-scroll">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Academic Contributions
          </h2>
          <div className="h-1 w-24 bg-[#EF4444] mx-auto mb-12"></div>

          <div className="card-premium shadow-premium-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Publications & Presentations</h3>
            <ul className="space-y-4">
              {publications.map((pub, idx) => (
                <li key={idx} className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-[#DC2626] to-[#991B1B] rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-sm">{idx + 1}</span>
                  </div>
                  <span className="text-gray-700 pt-1">{pub}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 reveal-on-scroll">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12" style={{ fontFamily: "'Playfair Display', serif" }}>
            By The Numbers
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Years of Experience', value: '33' },
              { label: 'Successful Cases', value: '1000+' },
              { label: 'Patient Satisfaction', value: '98%' },
              { label: 'Lives Transformed', value: '50+' }
            ].map((stat, idx) => (
              <div key={idx} className="card-premium text-center">
                <div className="text-4xl font-bold text-[#DC2626] mb-2">{stat.value}</div>
                <p className="text-gray-600 font-semibold text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
