import { Activity, Heart, Pill, Users, Stethoscope, FileText, Zap, TrendingUp } from 'lucide-react'
import Testimonials from './Testimonials'

export default function Services() {
  const services = [
    {
      icon: Activity,
      title: 'Outpatient Evaluation',
      description: 'Comprehensive cardiac evaluation and diagnosis with latest diagnostic protocols',
      details: ['Complete cardiovascular history', 'Physical examination', 'Risk assessment', 'Treatment planning']
    },
    {
      icon: Heart,
      title: 'ECG Services',
      description: 'Advanced electrocardiography for heart rhythm and function assessment',
      details: ['12-lead ECG', 'Holter monitoring', 'Stress ECG', 'Real-time analysis']
    },
    {
      icon: FileText,
      title: '2D Echocardiography',
      description: 'Detailed ultrasound imaging of heart structure and function',
      details: ['Structural assessment', 'Valve function', 'Ejection fraction measurement', 'Real-time visualization']
    },
    {
      icon: Stethoscope,
      title: 'Laboratory Services',
      description: 'Complete cardiac laboratory testing and biomarker analysis',
      details: ['Cardiac enzymes', 'Lipid profile', 'Troponin levels', 'NT-ProBNP testing']
    },
    {
      icon: Pill,
      title: 'Medication Management',
      description: 'Expert prescription and medication optimization for cardiac health',
      details: ['Personalized medications', 'Drug interactions review', 'Dosage optimization', 'Side effect monitoring']
    },
    {
      icon: Users,
      title: 'Dietician Services',
      description: 'Professional nutritional guidance for optimal cardiac wellness',
      details: ['Heart-healthy diet plans', 'Lifestyle modifications', 'Weight management', 'Regular follow-ups']
    },
    {
      icon: Zap,
      title: 'Preventative Cardiology',
      description: 'Proactive heart health management to prevent future complications',
      details: ['Risk assessment', 'Lifestyle counseling', 'Exercise programs', 'Long-term monitoring']
    },
    {
      icon: TrendingUp,
      title: 'Interventional Procedures',
      description: 'Advanced catheter-based treatments for coronary and structural heart conditions',
      details: ['Coronary angiography', 'Angioplasty & stenting', 'Arrhythmia management', 'Advanced interventions']
    }
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="page-heart-hero py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden reveal-on-scroll">
        <div className="absolute -top-10 -right-10 w-80 h-80 opacity-60">
          <img src="/images/heart.jpg" alt="Heart decoration" className="w-full h-full object-cover rounded-full" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <h1 className="text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Comprehensive Cardiac Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            From preventative care to advanced interventions, we offer a complete spectrum of cardiac services
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white reveal-on-scroll">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, idx) => {
              const Icon = service.icon
              return (
                <div key={idx} className="card-premium group hover:shadow-premium-lg transition">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#DC2626] to-[#991B1B] rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.details.map((detail, i) => (
                      <li key={i} className="flex items-start space-x-2 text-sm text-gray-700">
                        <span className="text-[#EF4444] font-bold mt-0.5">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 reveal-on-scroll">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12" style={{ fontFamily: "'Playfair Display', serif" }}>
            Service Categories
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Diagnostic Services',
                description: 'State-of-the-art cardiac diagnostic services',
                items: ['ECG', '2D Echo', 'Stress Testing', 'Holter Monitoring', 'Laboratory Tests']
              },
              {
                title: 'Therapeutic Services',
                description: 'Advanced treatment and management options',
                items: ['Angiography', 'Angioplasty', 'Stenting', 'Medication Therapy', 'Lifestyle Management']
              },
              {
                title: 'Preventative Services',
                description: 'Proactive cardiac health management',
                items: ['Risk Assessment', 'Health Screening', 'Counseling', 'Exercise Programs', 'Diet Planning']
              }
            ].map((category, idx) => (
              <div key={idx} className="card-premium">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{category.title}</h3>
                <p className="text-gray-600 mb-6 text-sm">{category.description}</p>
                <ul className="space-y-2">
                  {category.items.map((item, i) => (
                    <li key={i} className="flex items-center space-x-2 text-gray-700">
                      <span className="w-2 h-2 bg-[#DC2626] rounded-full"></span>
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Our Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white reveal-on-scroll">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Why Choose Our Services
          </h2>
          <div className="h-1 w-24 bg-[#EF4444] mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Expert Care', desc: 'Led by highly qualified cardiologist' },
              { title: 'Latest Technology', desc: 'State-of-the-art diagnostic equipment' },
              { title: 'Personalized Plans', desc: 'Customized treatment for each patient' },
              { title: 'Affordable', desc: 'Transparent pricing with flexible options' }
            ].map((item, idx) => (
              <div key={idx} className="card-premium text-center">
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Embedded Testimonials (moved from Reviews) */}
      <Testimonials />
    </div>
  )
}
