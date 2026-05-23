import { Activity, HeartPulse, Pill, Users, Stethoscope, FileText } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Activity,
      title: 'Outpatient Evaluation',
      description: 'Comprehensive evaluation and diagnosis for all cardiac conditions'
    },
    {
      icon: HeartPulse,
      title: 'ECG Services',
      description: 'Electrocardiogram testing for heart rhythm and function assessment'
    },
    {
      icon: FileText,
      title: '2D Echo',
      description: 'Advanced echocardiography for detailed heart structure and function imaging'
    },
    {
      icon: Stethoscope,
      title: 'Laboratory Services',
      description: 'Complete cardiac laboratory testing and biomarker analysis'
    },
    {
      icon: Pill,
      title: 'Pharmacy Services',
      description: 'Expert medication management and prescription guidance'
    },
    {
      icon: Users,
      title: 'Dietician Services',
      description: 'Personalized nutrition planning for optimal heart health'
    },
    {
      icon: Activity,
      title: 'Preventative Cardiology',
      description: 'Proactive heart health management to prevent future complications'
    },
    {
      icon: HeartPulse,
      title: 'Interventional Procedures',
      description: 'Advanced catheter-based treatments for coronary artery disease'
    },
  ]

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Our Services</h2>
        <p className="text-xl text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Comprehensive cardiac care tailored to your individual needs
        </p>
        <div className="h-1 w-24 bg-cardiac-600 mx-auto mb-12"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-xl hover:border-cardiac-300 transition duration-300 transform hover:-translate-y-1"
              >
                <div className="bg-cardiac-50 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  <IconComponent className="w-7 h-7 text-cardiac-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            )
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-cardiac-600 to-cardiac-700 rounded-lg p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-3">Preventative Cardiology</h3>
          <p className="mb-6 text-lg">A Proactive Approach to Optimal Heart Health</p>
          <p className="mb-8 text-cardiac-100">
            We're here to safeguard your heart for a lifetime of optimal health. Book an appointment with us today 
            and take the first step towards a healthier, happier heart.
          </p>
          <p className="text-2xl font-bold">Healthy heart is a healthy life!</p>
        </div>
      </div>
    </section>
  )
}
