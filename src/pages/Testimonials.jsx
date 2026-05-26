import { Star, MapPin } from 'lucide-react'

export default function Testimonials() {
  const allReviews = [
    {
      name: 'A. Sree Ramani',
      location: 'Hyderabad',
      rating: 5,
      date: '2 years ago',
      text: 'Doctor Mukesh Rao garu is a well experienced doctor. I have a rare heart issue (Aorta arteries), he took up my case. Whenever I consult him, he listens and explains very patiently. I am happy with his treatment and highly recommend the doctor.',
      source: 'Google Maps'
    },
    {
      name: 'Chalapathi P. Venkata',
      location: 'Hyderabad',
      rating: 5,
      date: '1 year ago',
      text: 'Excellent treatment. Diagnosing problems very skillfully and efficiently. Received timely and required treatment from Dr. Mukesh Rao garu, MD DM. This really increased my comfort in overcoming my problem. You are a big helping hand to many people. Thank you very much.',
      source: 'Google Reviews'
    },
    {
      name: 'Sai Krishna V.',
      location: 'Hyderabad',
      rating: 5,
      date: '6 months ago',
      text: 'I\'m being treated by Dr. Mukhesh Rao for 13 years now. Since I underwent PTCA 2007, till today my health is under good condition. With the kind of care and suggestions given by him my health is absolutely normal.',
      source: 'Google Maps'
    },
    {
      name: 'Harish L.',
      location: 'Hyderabad',
      rating: 5,
      date: '3 months ago',
      text: 'Dr Mukesh Rao Sir is a very Excellent Doctor. He saved my life long back 10 years ago and under his guidance I have recovered very fast. I\'m very thankful to him and honestly I\'m speechless for his Friendly Behaviour. I strongly recommend his treatment to all my family and friends.',
      source: 'Google Reviews'
    }
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="page-heart-hero py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden reveal-on-scroll">
        <div className="absolute -top-10 -left-10 w-80 h-80 opacity-60">
          <img src="/images/hear2.webp" alt="Heart decoration" className="w-full h-full object-cover rounded-full" />
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Patient Reviews & Testimonials
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from patients who have benefited from Dr. Mukhesh V. Rao's exceptional cardiac care
          </p>
          <div className="mt-8 flex justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-8 h-8 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-4">5.0 Rating</p>
          <p className="text-gray-600">Based on 50+ verified reviews</p>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white reveal-on-scroll">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allReviews.map((review, idx) => (
              <div key={idx} className="card-premium shadow-lg hover:shadow-2xl transition">
                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "{review.text}"
                </p>

                {/* Reviewer Info */}
                <div className="border-t border-gray-200 pt-4">
                  <h3 className="font-bold text-gray-900 mb-1">{review.name}</h3>
                  <div className="flex items-center gap-2 text-gray-600 text-sm mb-2">
                    <MapPin className="w-4 h-4" />
                    <span>{review.location}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{review.date}</span>
                    <span className="bg-gray-100 px-2 py-1 rounded">{review.source}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 reveal-on-scroll">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12" style={{ fontFamily: "'Playfair Display', serif" }}>
            Patient Satisfaction Metrics
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { value: '33+', label: 'Years Experience' },
              { value: '10K+', label: 'Patients Treated' },
              { value: '5000+', label: 'Procedures Done' },
              { value: '4', label: 'International Fellowships' }
            ].map((stat, idx) => (
              <div key={idx} className="card-premium text-center">
                <div className="text-4xl font-bold text-[#DC2626] mb-2">{stat.value}</div>
                <p className="text-gray-600 font-semibold text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Patients Trust Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white reveal-on-scroll">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Why Patients Trust Dr. Mukhesh V. Rao
          </h2>
          <div className="h-1 w-24 bg-[#EF4444] mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: '33 Years of Experience',
                desc: 'Over three decades of excellence in cardiac care with proven track record'
              },
              {
                title: 'International Credentials',
                desc: 'FACC, FSCAI, FESC - recognized by leading international medical bodies'
              },
              {
                title: 'Modern Facilities',
                desc: 'State-of-the-art equipment and infrastructure for advanced cardiac care'
              },
              {
                title: 'Personalized Care',
                desc: 'Each patient receives customized treatment plans and compassionate attention'
              },
              {
                title: 'Expert Team',
                desc: 'Supported by highly trained nursing and medical staff'
              },
              {
                title: 'Affordable Services',
                desc: 'Reasonable consultation fee of ₹700 with transparent pricing'
              }
            ].map((item, idx) => (
              <div key={idx} className="card-premium">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#DC2626] to-[#991B1B] reveal-on-scroll">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Join Our Satisfied Patients
          </h2>
          <p className="text-xl mb-8 text-red-100">
            Experience world-class cardiac care with Dr. Mukhesh V. Rao. Schedule your consultation today.
          </p>
          <button
            className="bg-white text-[#DC2626] px-8 py-4 rounded-lg font-bold hover:bg-gray-50 transition hover:shadow-lg"
          >
            Book Your Appointment Now
          </button>
        </div>
      </section>
    </div>
  )
}
