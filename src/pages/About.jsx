import { Award, Target, Users, Briefcase } from 'lucide-react'
import VideoCarousel from '../components/VideoCarousel'

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="page-heart-hero py-20 px-4 sm:px-6 lg:px-8 reveal-on-scroll">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            About Dr. Mukhesh V. Rao
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            A pioneering cardiologist dedicated to transforming heart health with expertise, compassion, and innovation
          </p>
        </div>
      </section>

      {/* Doctor Profile */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white reveal-on-scroll">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image Placeholder */}
            <div>
              <div className="card-premium shadow-premium-lg">
                <div className="aspect-square rounded-2xl overflow-hidden mb-6">
                  <img src="/images/ChatGPT Image May 22, 2026, 10_11_20 PM.png" alt="Dr. Mukhesh V. Rao" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            {/* Profile Content */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                Dr. Mukhesh V. Rao
              </h2>
              <p className="text-lg text-[#DC2626] font-semibold mb-6">
                MD, DM, FACC, FSCAI, FESC
              </p>

              <div className="space-y-4 mb-8">
                <p className="text-gray-700 leading-relaxed">
                  With over 33 years of dedicated experience in healthcare and cardiology, Dr. Mukhesh V. Rao stands as a beacon of excellence in the field of cardiac care. His unwavering commitment to patient wellbeing and continuous medical advancement has earned him recognition both nationally and internationally, with a perfect 5.0 rating on medical platforms.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Currently serving as Senior Consultant Cardiologist and Director of Cath Lab Services at Gleneagles AWARE Hospital, Dr. Rao brings a unique blend of technical expertise and compassionate care to every patient interaction. Consultation fee: ₹700. He communicates fluently in English, Hindi, and Telugu.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="card-premium">
                  <div className="text-3xl font-bold text-[#DC2626] mb-2">1000+</div>
                  <p className="text-sm text-gray-600">Successful Interventions</p>
                </div>
                <div className="card-premium">
                  <div className="text-3xl font-bold text-[#DC2626] mb-2">98%</div>
                  <p className="text-sm text-gray-600">Patient Satisfaction Rate</p>
                </div>
              </div>

              <a
                href="https://www.apollohospitals.com/doctors/cardiologist/hyderabad/dr-v-mukhesh-rao"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#DC2626] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/30 transition hover:bg-[#b91c1c]"
              >
                View Apollo Hospitals profile →
              </a>

              <div className="space-y-3 mt-8">
                <h3 className="font-bold text-gray-900">Current Position:</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start space-x-2">
                    <span className="text-[#EF4444] mt-1">•</span>
                    <span>Senior Consultant Cardiologist, Gleneagles AWARE Hospital</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-[#EF4444] mt-1">•</span>
                    <span>Director, Cath Lab Services, Gleneagles AWARE Hospital</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-[#EF4444] mt-1">•</span>
                    <span>Founder, Sree Syamala Heart Clinic</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white reveal-on-scroll">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Experience
          </h2>
          <div className="h-1 w-24 bg-[#EF4444] mx-auto mb-12"></div>

          <div className="timeline">
            {[
              'ASSISTANT PROFESSOR OF CARDIOLOGY KMC ANIPAL',
              'ASSOCIATE PROFESSOR OF CARDIOLOGY SVIMS TIRUPATHI',
              'TUTOR OF CARDIOLOGY AMC VISHAKAPATNAM',
              'SENIOR CONSULTANT INTERVENTIONAL CARDIOLOGIST — HEART INSTITUTE MALAKPET',
              'SENIOR CONSULTANT INTERVENTIONAL CARDIOLOGIST — DIRECTOR, CARDIAC CATH LAB, GLENEAGLES AWARE HOSPITAL, LB NAGAR, HYDERABAD'
            ].map((item, idx) => (
              <div key={idx} className="timeline-item" style={{ ['--i']: idx }}>
                <div className="timeline-dot" aria-hidden="true"></div>
                <div className="timeline-card">
                  <p className="text-sm text-gray-500 mb-1">{`0${idx + 1}`}</p>
                  <h4 className="font-semibold text-gray-900 leading-tight">{item}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Qualifications */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 reveal-on-scroll">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Academic Excellence
          </h2>
          <div className="h-1 w-24 bg-[#EF4444] mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card-premium">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Award className="w-6 h-6 text-[#DC2626]" />
                Degrees & Certifications
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-[#EF4444] font-bold">•</span>
                  <span><strong>MBBS</strong> - Rangaraya Medical College, Kakinada (1993)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-[#EF4444] font-bold">•</span>
                  <span><strong>MD (General Medicine)</strong> - Dr. NTR University of Health Sciences, Andhra Pradesh (1998)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-[#EF4444] font-bold">•</span>
                  <span><strong>DM (Cardiology)</strong> - Kasturba Medical College, Mangalore, Manipal University, Karnataka (2002)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-[#EF4444] font-bold">•</span>
                  <span><strong>FACC</strong> - Fellow, American College of Cardiology</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-[#EF4444] font-bold">•</span>
                  <span><strong>FSCAI</strong> - Fellow, Society for Cardiovascular Angiography & Interventions</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-[#EF4444] font-bold">•</span>
                  <span><strong>FESC</strong> - Fellow, European Society of Cardiology</span>
                </li>
              </ul>
            </div>

            <div className="card-premium">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Briefcase className="w-6 h-6 text-[#DC2626]" />
                Specializations
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-[#EF4444] font-bold">•</span>
                  <span>Interventional Cardiology</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-[#EF4444] font-bold">•</span>
                  <span>Cardiac Electrophysiology</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-[#EF4444] font-bold">•</span>
                  <span>Heart Failure Management</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-[#EF4444] font-bold">•</span>
                  <span>Coronary Angiography & Angioplasty</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-[#EF4444] font-bold">•</span>
                  <span>Preventative Cardiology</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white reveal-on-scroll">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Our Philosophy
          </h2>
          <div className="h-1 w-24 bg-[#EF4444] mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <Target className="w-8 h-8 text-[#DC2626]" />
                Our Vision
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                To provide world-class cardiac care that transforms lives and empowers individuals to achieve optimal heart health. We envision a community where every person has access to comprehensive, compassionate, and cutting-edge cardiac services.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <Users className="w-8 h-8 text-[#DC2626]" />
                Our Mission
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                To be a dedicated and trusted partner in heart health management, delivering exceptional cardiac care with unwavering commitment to patient wellbeing, scientific excellence, and continuous innovation. We strive to serve individuals, families, and the community with integrity and compassion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 reveal-on-scroll">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Our Core Values
          </h2>
          <div className="h-1 w-24 bg-[#EF4444] mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { title: 'Excellence', desc: 'Pursuit of highest standards in medical care' },
              { title: 'Compassion', desc: 'Patient-centric approach with genuine care' },
              { title: 'Integrity', desc: 'Transparency and ethical medical practice' },
              { title: 'Innovation', desc: 'Embracing advanced technology and methods' }
            ].map((value, idx) => (
              <div key={idx} className="card-premium text-center">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <h3 className="text-3xl font-bold text-center text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Know More
            </h3>
            <div className="h-1 w-16 bg-[#EF4444] mx-auto mb-8"></div>
            <p className="text-center text-gray-600 max-w-3xl mx-auto mb-8">
              Swipe through the rotating video cylinder to explore patient stories, educational content, and insights from Dr. Rao.
            </p>
            <VideoCarousel />
          </div>

        </div>
      </section>
    </div>
  )
}
