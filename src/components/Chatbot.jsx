import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send } from 'lucide-react'

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Welcome to Sree Syamala Heart Clinic. How can I assist you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const commonQuestions = {
    'appointment': 'To book an appointment, click the "Book Appointment" button on our website or call +91 99899 64422.',
    'hours': 'Our clinic is open Monday to Saturday from 5:00 PM to 7:00 PM.',
    'services': 'We offer comprehensive cardiac services including ECG, 2D Echo, interventional procedures, and preventative cardiology.',
    'doctor': 'Dr. Mukhesh V. Rao is a senior consultant cardiologist with 20+ years of experience in interventional cardiology.',
    'location': 'We are located at Shop No. 7, Rajanigandha Complex 8, Dilsukh Nagar, Hyderabad, Telangana 500 060.',
    'contact': 'You can reach us at +91 99899 64422 or email dr.mukheshrao@gmail.com',
    'payment': 'We accept online payments and various payment modes. Contact us for payment details.',
    'urgent': 'For emergencies, please call +91 99899 64422 immediately.'
  }

  const getBotResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase()

    for (const [key, response] of Object.entries(commonQuestions)) {
      if (lowerMessage.includes(key)) {
        return response
      }
    }

    return "Thank you for your inquiry. For more specific information, please contact us at +91 99899 64422 or visit our website."
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    // Add user message
    const userMessage = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    // Simulate bot response delay
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: getBotResponse(inputValue),
        sender: 'bot',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botResponse])
      setIsLoading(false)
    }, 500)
  }

  const handleQuickQuestion = (key) => {
    const question = Object.keys(commonQuestions).find(k => k === key)
    if (question) {
      setInputValue(question)
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white rounded-full flex items-center justify-center shadow-premium hover:shadow-premium-lg transition duration-300 hover:scale-110"
          aria-label="Open chat"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      ) : (
        <div className="bg-white rounded-2xl shadow-premium-lg w-96 max-h-screen overflow-hidden flex flex-col">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white p-4 flex justify-between items-center">
            <div>
              <h3 className="font-semibold">Chat with us</h3>
              <p className="text-xs text-red-100">We're here to help</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-red-700 p-1 rounded-lg transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4 max-h-96">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white rounded-br-none'
                      : 'bg-white text-gray-800 rounded-bl-none border border-gray-200'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white px-4 py-2 rounded-lg rounded-bl-none border border-gray-200">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          <div className="px-4 py-3 bg-white border-t border-gray-200">
            <p className="text-xs text-gray-600 mb-2 font-semibold">Quick questions:</p>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <button
                onClick={() => handleQuickQuestion('appointment')}
                className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded transition"
              >
                Book Appointment
              </button>
              <button
                onClick={() => handleQuickQuestion('hours')}
                className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded transition"
              >
                Operating Hours
              </button>
              <button
                onClick={() => handleQuickQuestion('services')}
                className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded transition"
              >
                Services
              </button>
              <button
                onClick={() => handleQuickQuestion('contact')}
                className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded transition"
              >
                Contact Us
              </button>
            </div>
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-gray-200 flex space-x-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type your question..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#DC2626] text-sm"
            />
            <button
              onClick={handleSendMessage}
              disabled={isLoading}
              className="bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white p-2 rounded-lg hover:shadow-premium transition disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
