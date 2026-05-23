import { Award, Target, Users } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Doctor Profile */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">About Dr. Mukhesh V. Rao</h2>
          <div className="h-1 w-24 bg-cardiac-600 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
            {/* Profile Image Placeholder */}
            <div className="md:col-span-1">
              <div className="bg-gradient-to-br from-cardiac-100 to-blue-100 rounded-lg aspect-square flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-32 h-32 text-cardiac-600 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                  <p className="text-sm text-gray-500 mt-4">Dr. Mukhesh V. Rao, MD</p>
                </div>
              </div>
            </div>

            {/* Doctor Info */}
            <div className="md:col-span-2">
              <h3 className="text-3xl font-bold text-gray-900 mb-2">
                Dr. Mukhesh V. Rao, MD, DM, FACC, FSCAI, FESC
              </h3>
              <p className="text-cardiac-600 font-semibold mb-6">
                Senior Consultant Cardiologist | Director, Cath Lab Services
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Dr. Mukhesh Rao is an experienced cardiologist with over 20 years of expertise in interventional cardiology, 
                cardiac electrophysiology, and heart failure management. Currently serving as Senior Consultant Cardiologist 
                and Director of Cath Lab Services at Gleneagles AWARE Hospital, LB Nagar, Hyderabad.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                With a patient-centered approach and commitment to latest treatment methodologies, Dr. Rao has successfully 
                managed thousands of cardiac cases, helping patients regain their quality of life.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="bg-cardiac-50 p-4 rounded-lg">
                  <p className="font-semibold text-gray-900">20+ Years</p>
                  <p className="text-sm text-gray-600">Clinical Experience</p>
                </div>
                <div className="bg-cardiac-50 p-4 rounded-lg">
                  <p className="font-semibold text-gray-900">1000+</p>
                  <p className="text-sm text-gray-600">Successful Cases</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div className="bg-gradient-to-br from-cardiac-50 to-white p-8 rounded-lg border border-cardiac-200">
            <Target className="w-12 h-12 text-cardiac-600 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To provide quality cardio-care for a happy and healthy heart for all.
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-lg border border-blue-200">
            <Users className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To be a dedicated and trusted partner in heart health management for the well-being of individuals, 
              the society, and the community at large.
            </p>
          </div>
        </div>

        {/* Specializations */}
        <div>
          <h3 className="text-3xl font-bold text-gray-900 mb-4 text-center">Areas of Expertise</h3>
          <div className="h-1 w-24 bg-cardiac-600 mx-auto mb-12"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Interventional Cardiology', desc: 'Advanced catheter-based treatments for coronary and structural heart conditions' },
              { title: 'Cardiac Electrophysiology', desc: 'Management of heart rhythm disorders and arrhythmias' },
              { title: 'Heart Failure Management', desc: 'Comprehensive treatment and monitoring of acute and chronic heart failure' },
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition duration-300">
                <Award className="w-8 h-8 text-cardiac-600 mb-3" />
                <h4 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
