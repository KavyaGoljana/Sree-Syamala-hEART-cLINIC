import { MapPin, Clock, Phone } from 'lucide-react'

export default function Contact() {
  return (
    <div className="pt-20">
      <section className="py-20 px-4 sm:px-6 lg:px-8 page-heart-surface reveal-on-scroll">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="rounded-xl overflow-hidden shadow-xl h-96 lg:h-full min-h-[500px] hover:shadow-2xl transition-all duration-300">
              <iframe
                src="https://www.google.com/maps?q=Sree+Syamala+Heart+Clinic+Hyderabad&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sree Syamala Heart Clinic Location"
                className="w-full h-full"
              />
            </div>

            <div className="space-y-8">
              <div>
                <p className="text-[#DC2626] font-semibold text-xs uppercase tracking-widest mb-2">
                  Contact
                </p>
                <h2 className="text-4xl sm:text-5xl font-serif text-[#1a1a1a] leading-tight">
                  Visit Our Clinic
                </h2>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
                <h3 className="text-xl font-serif text-[#DC2626] mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Address
                </h3>

                <p className="text-gray-700 text-sm leading-relaxed font-medium">
                  Sree Syamala Heart Clinic <br />
                  Shop No. 7, Ground Floor, Rajanigandha Complex, <br />
                  Dilsukh Nagar Main Rd, VR Colony, <br />
                  Near Metro Pillar No 1563, <br />
                  Chaitanyapuri, Kothapet, Hyderabad, <br />
                  Telangana 500060
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
                <h3 className="text-xl font-serif text-[#DC2626] mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Consultation Hours
                </h3>

                <p className="text-gray-700 text-sm font-medium">
                  <span className="font-semibold">Monday – Saturday</span>
                  <br />
                  <span className="text-lg text-[#DC2626] font-bold">5:00 PM – 7:00 PM</span>
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
                <h3 className="text-xl font-serif text-[#DC2626] mb-4 flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  For Appointments Call
                </h3>

                <a
                  href="tel:+919989964422"
                  className="text-2xl font-bold text-[#DC2626] hover:text-[#6B2C2C] transition"
                >
                  +91 99899 64422
                </a>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
                <p className="text-sm text-gray-700 leading-relaxed">
                  You can also view Dr. Mukhesh Rao&apos;s Apollo profile here: <a
                    href="https://www.apollohospitals.com/doctors/cardiologist/hyderabad/dr-v-mukhesh-rao"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#DC2626] underline"
                  >Apollo Hospitals profile</a>
                </p>
              </div>

              <a
                href="https://maps.app.goo.gl/4u3BAmYLsqJC378MA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full bg-[#DC2626] text-white py-4 px-6 rounded-xl text-center font-semibold text-lg hover:bg-[#6B2C2C] transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
