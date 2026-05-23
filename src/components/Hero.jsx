import { ArrowRight, CheckCircle } from 'lucide-react'

export default function Hero({ onAppointmentClick }) {
  return (
    <section
      id="home"
      className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-50 to-blue-50"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Your Heart <span className="text-cardiac-600">Deserves</span> Expert Care
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Welcome to Sree Syamala Heart Clinic. We are dedicated to providing top-notch care for your heart health.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-cardiac-600 flex-shrink-0 mt-1" />
                <p className="text-gray-700">20+ years of expertise in interventional cardiology</p>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-cardiac-600 flex-shrink-0 mt-1" />
                <p className="text-gray-700">Latest diagnostic and treatment technologies</p>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-cardiac-600 flex-shrink-0 mt-1" />
                <p className="text-gray-700">Compassionate, patient-centered approach</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onAppointmentClick}
                className="bg-cardiac-600 text-white px-8 py-4 rounded-lg hover:bg-cardiac-700 font-semibold transition duration-300 flex items-center justify-center gap-2"
              >
                Book Appointment <ArrowRight className="w-5 h-5" />
              </button>
              <button className="border-2 border-cardiac-600 text-cardiac-600 px-8 py-4 rounded-lg hover:bg-cardiac-50 font-semibold transition duration-300">
                Learn More
              </button>
            </div>

            <p className="text-sm text-gray-500 mt-8">
              Trusted by hundreds of patients for preventative care and treatment
            </p>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-cardiac-100 to-blue-100 rounded-2xl p-8 aspect-square flex items-center justify-center">
              <div className="text-center">
                <div className="inline-block p-8 bg-white rounded-full mb-4">
                  <svg className="w-24 h-24 text-cardiac-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Expert Care</h3>
                <p className="text-gray-600">Specialized cardiology services for heart health</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
