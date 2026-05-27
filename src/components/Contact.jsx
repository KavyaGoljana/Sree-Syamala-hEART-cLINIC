import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Contact Us</h2>
        <p className="text-xl text-gray-600 text-center mb-12">
          Get in touch with us for appointments or inquiries
        </p>
        <div className="h-1 w-24 bg-cardiac-600 mx-auto mb-12"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            {/* Clinic Address */}
            <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition duration-300">
              <div className="flex items-start space-x-4">
                <div className="bg-cardiac-100 p-3 rounded-lg flex-shrink-0">
                  <MapPin className="w-6 h-6 text-cardiac-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Clinic Address</h3>
                  <p className="text-gray-600 mb-4">
                    Sree Syamala Heart Clinic<br />
                    Shop No. 7, Rajanigandha Complex 8<br />
                    Dilsukh Nagar Main Rd, VR Colony<br />
                    Near Metro Pillar No. 1563<br />
                    Chaitanyapuri, Hyderabad<br />
                    Telangana 500 060
                  </p>
                  <a
                    href="https://maps.google.com/maps/dir//Sree+Syamala+Heart+Clinic+floor,+shop+no.+7,+Ground,+Rajanigandha+Complex+8,+Dilsukh+Nagar+Main+Rd,+VR+Colony,+Chaitanyapuri,+Kothapet+Hyderabad,+Telangana+500060/@17.3679764,78.5325366,19z/data=!4m5!4m4!1m0!1m2!1m1!1s0x3bcb98ee19ecbd33:0x1122ca6292c30208"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cardiac-600 font-semibold hover:text-cardiac-700 inline-flex items-center gap-2"
                  >
                    Get Directions <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition duration-300">
              <div className="flex items-start space-x-4">
                <div className="bg-cardiac-100 p-3 rounded-lg flex-shrink-0">
                  <Clock className="w-6 h-6 text-cardiac-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Operating Hours</h3>
                  <p className="text-gray-600">
                    <span className="font-semibold">Monday - Saturday:</span> 5:00 PM - 7:00 PM<br />
                    <span className="font-semibold">Sunday:</span> Closed
                  </p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition duration-300">
              <div className="flex items-start space-x-4">
                <div className="bg-cardiac-100 p-3 rounded-lg flex-shrink-0">
                  <Phone className="w-6 h-6 text-cardiac-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Phone</h3>
                  <a
                    href="tel:+919989964422"
                    className="text-cardiac-600 font-semibold hover:text-cardiac-700 text-lg"
                  >
                    +91 99899 64422
                  </a>
                  <p className="text-gray-600 text-sm mt-1">Call for appointments</p>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition duration-300">
              <div className="flex items-start space-x-4">
                <div className="bg-cardiac-100 p-3 rounded-lg flex-shrink-0">
                  <Mail className="w-6 h-6 text-cardiac-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Email</h3>
                  <a
                    href="mailto:dr.mukheshrao@gmail.com"
                    className="text-cardiac-600 font-semibold hover:text-cardiac-700"
                  >
                    dr.mukheshrao@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Map or Additional Info */}
          <div className="bg-gradient-to-br from-gray-100 to-gray-50 rounded-lg p-8 flex flex-col justify-between contact-visit-card">
            <div>
              <h3 className="text-2xl font-bold contact-visit-title mb-4">Visit Our Clinic</h3>
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Address</h4>
                <p className="text-gray-700 leading-relaxed">
                  Sree Syamala Heart Clinic<br />
                  Shop No. 7, Ground Floor, Rajanigandha Complex,<br />
                  Dilsukh Nagar Main Rd, VR Colony,<br />
                  Near Metro Pillar No 1563,<br />
                  Chaitanyapuri, Kothapet, Hyderabad,<br />
                  Telangana 500060.
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-cardiac-600 rounded-full"></div>
                  <p className="text-gray-700">Easy appointment booking online and by phone</p>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-cardiac-600 rounded-full"></div>
                  <p className="text-gray-700">Comfortable waiting areas and modern facilities</p>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-cardiac-600 rounded-full"></div>
                  <p className="text-gray-700">Experienced and compassionate medical team</p>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-cardiac-600 rounded-full"></div>
                  <p className="text-gray-700">Ample parking available</p>
                </div>
              </div>
            </div>

            <div className="bg-cardiac-600 text-white p-6 rounded-lg">
              <p className="font-semibold text-lg mb-2">Your Well-being is Our Commitment</p>
              <p className="text-cardiac-100">
                Schedule your appointment today and take the first step towards better heart health.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}