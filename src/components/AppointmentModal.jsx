import { useState, useMemo } from 'react'
import { X, Calendar, Clock, Users, Phone, Mail, Briefcase } from 'lucide-react'
import { format, addDays, isToday, isTomorrow } from 'date-fns'

export default function AppointmentModal({ onClose }) {
  const [step, setStep] = useState(1) // 1: Date/Time, 2: Patient Details, 3: Confirmation
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    concern: '',
    referredBy: 'Self'
  })
  const [submitted, setSubmitted] = useState(false)

  const availableDates = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => addDays(new Date(), i))
      .filter(date => {
        const day = date.getDay()
        return day !== 0 // Filter out Sundays
      })
  }, [])

  const timeSlots = ['5:00 PM', '5:15 PM', '5:30 PM', '5:45 PM', '6:00 PM', '6:15 PM', '6:30 PM', '6:45 PM', '7:00 PM']

  const handleDateSelect = (date) => {
    setSelectedDate(date)
  }

  const handleTimeSelect = (time) => {
    setSelectedTime(time)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (step === 1 && selectedDate && selectedTime) {
      setStep(2)
    } else if (step === 2 && formData.name && formData.email && formData.phone) {
      setStep(3)
      setTimeout(() => {
        setSubmitted(true)
        setTimeout(() => {
          onClose()
        }, 3000)
      }, 500)
    }
  }

  const getDateLabel = (date) => {
    if (isToday(date)) return 'Today'
    if (isTomorrow(date)) return 'Tomorrow'
    return format(date, 'd MMM')
  }

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-premium-lg max-w-2xl w-full max-h-screen overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
            {step === 1 ? 'Select Date & Time' : step === 2 ? 'Your Details' : 'Confirmation'}
          </h2>
          <button onClick={onClose} className="hover:bg-red-700 p-2 rounded-lg transition">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="bg-gray-100 h-1 flex">
          <div className={`flex-1 ${step >= 1 ? 'bg-[#DC2626]' : 'bg-gray-300'} transition-all`}></div>
          <div className={`flex-1 ${step >= 2 ? 'bg-[#DC2626]' : 'bg-gray-300'} transition-all`}></div>
          <div className={`flex-1 ${step >= 3 ? 'bg-[#DC2626]' : 'bg-gray-300'} transition-all`}></div>
        </div>

        {/* Content */}
        <div className="p-8">
          {submitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                Appointment Booked
              </h3>
              <p className="text-gray-600 mb-2">
                Thank you for booking with Sree Syamala Heart Clinic
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-left mt-6">
                <p className="text-sm text-blue-800">
                  <span className="font-semibold">Date:</span> {selectedDate && format(selectedDate, 'MMMM d, yyyy')}<br/>
                  <span className="font-semibold">Time:</span> {selectedTime}<br/>
                  <span className="font-semibold">Confirmation:</span> Sent to {formData.email}
                </p>
              </div>
            </div>
          ) : step === 1 ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Date Selection */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#DC2626]" />
                  Select Your Preferred Date
                </h3>
                <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
                  {availableDates.slice(0, 18).map((date, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleDateSelect(date)}
                      className={`p-3 rounded-lg border-2 transition ${
                        selectedDate && format(selectedDate, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
                          ? 'border-[#DC2626] bg-red-50 text-[#DC2626] font-semibold'
                          : 'border-gray-200 hover:border-[#DC2626]'
                      }`}
                    >
                      <div className="text-xs font-semibold">{getDateLabel(date)}</div>
                      <div className="text-sm">{format(date, 'd')}</div>
                      <div className="text-xs text-gray-500">{format(date, 'E')}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Selection */}
              {selectedDate && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-[#DC2626]" />
                    Select Your Preferred Time
                  </h3>
                  <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => handleTimeSelect(time)}
                        className={`p-3 rounded-lg border-2 transition font-semibold ${
                          selectedTime === time
                            ? 'border-[#DC2626] bg-red-50 text-[#DC2626]'
                            : 'border-gray-200 hover:border-[#DC2626]'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Summary Box */}
              {selectedDate && selectedTime && (
                <div className="bg-gradient-to-r from-gray-50 to-blue-50 border border-gray-200 rounded-lg p-4">
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Selected:</span> {format(selectedDate, 'MMMM d, yyyy')} at {selectedTime}
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={!selectedDate || !selectedTime}
                className="w-full bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white py-3 rounded-lg font-semibold hover:shadow-premium transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue to Details
              </button>
            </form>
          ) : step === 2 ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="input-premium w-full"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Age */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Age *</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  required
                  className="input-premium w-full"
                  placeholder="Your age"
                  min="1"
                  max="150"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="input-premium w-full"
                  placeholder="your.email@example.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="input-premium w-full"
                  placeholder="+91 98765 43210"
                />
              </div>

              {/* Health Concern */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  Health Concern / Reason for Visit
                </label>
                <textarea
                  name="concern"
                  value={formData.concern}
                  onChange={handleInputChange}
                  rows="3"
                  className="input-premium w-full resize-none"
                  placeholder="Please describe your health concern..."
                ></textarea>
              </div>

              {/* Referred By */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">How did you hear about us?</label>
                <select
                  name="referredBy"
                  value={formData.referredBy}
                  onChange={handleInputChange}
                  className="input-premium w-full"
                >
                  <option value="Self">Self/Direct Search</option>
                  <option value="Referral">Doctor Referral</option>
                  <option value="Family">Family/Friend</option>
                  <option value="Social Media">Social Media</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white py-3 rounded-lg font-semibold hover:shadow-premium transition"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          ) : null}
        </div>
      </div>
    </div>
  )
}
