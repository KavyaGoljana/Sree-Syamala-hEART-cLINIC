import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      name: 'A. Sree Ramani',
      text: 'Doctor Mukesh Rao garu is a well experienced doctor. I have a rare heart issue (Aorta arteries), he took up my case. Whenever I consult him, he listens and explain very patiently. I am happy with his treatment and highly recommend the doctor.',
      rating: 5
    },
    {
      name: 'Ramesh Kumar',
      text: 'Excellent care and treatment. Dr. Rao explained my condition in detail and provided a comprehensive treatment plan. The clinic staff is very professional and courteous.',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      text: 'I was very anxious about my heart condition, but Dr. Rao\'s expertise and compassionate approach put me at ease. Highly recommended for anyone looking for quality cardiac care.',
      rating: 5
    },
    {
      name: 'Dr. Rajesh Singh',
      text: 'As a fellow healthcare professional, I appreciate Dr. Rao\'s thorough approach to patient care and his extensive knowledge in cardiology. Outstanding clinician!',
      rating: 5
    },
    {
      name: 'Meera Desai',
      text: 'The entire experience from booking to treatment was seamless. Dr. Rao took time to answer all my questions and made me feel confident about my recovery.',
      rating: 5
    },
  ]

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Patient Testimonials</h2>
        <p className="text-xl text-gray-600 text-center mb-12">
          Hear from our satisfied patients about their experience with Dr. Mukhesh Rao
        </p>
        <div className="h-1 w-24 bg-cardiac-600 mx-auto mb-12"></div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 min-h-80">
            <div className="flex flex-col items-center text-center">
              {/* Rating Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-lg text-gray-600 mb-8 italic leading-relaxed">
                "{testimonials[currentIndex].text}"
              </p>

              {/* Author */}
              <h4 className="text-xl font-bold text-gray-900">
                {testimonials[currentIndex].name}
              </h4>
              <p className="text-gray-500">Patient</p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 md:-translate-x-12 bg-cardiac-600 text-white p-2 rounded-full hover:bg-cardiac-700 transition duration-300 z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 md:translate-x-12 bg-cardiac-600 text-white p-2 rounded-full hover:bg-cardiac-700 transition duration-300 z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition duration-300 ${
                  index === currentIndex
                    ? 'bg-cardiac-600'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-20">
          <div className="text-center">
            <p className="text-4xl font-bold text-cardiac-600">1000+</p>
            <p className="text-gray-600 mt-2">Successful Treatments</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-cardiac-600">98%</p>
            <p className="text-gray-600 mt-2">Patient Satisfaction</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-cardiac-600">20+</p>
            <p className="text-gray-600 mt-2">Years of Experience</p>
          </div>
        </div>
      </div>
    </section>
  )
}
