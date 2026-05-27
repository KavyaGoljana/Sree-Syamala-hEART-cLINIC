import { useEffect, useState } from 'react'
import './AwardsGallery.css'

const certificates = [
  '01-1.jpg',
  '02-1.jpg',
  '03-1.jpg',
  '04-1.jpg',
  '05-1.jpg',
  '06-1.jpg',
  '07-1.jpg',
  '08-1.jpg',
  'skm_c224e23110220510_0002.jpg',
  'skm_c224e23110220510_0005.jpg',
  'skm_c224e23110220510_0007.jpg',
  'skm_c224e23110220510_0010.jpg',
  'skm_c224e23110220510_0011.jpg',
  'skm_c224e23110220510_0015.jpg',
  'skm_c224e23110221230_0001.jpg',
  'skm_c224e23110221230_0003.jpg',
  'skm_c224e23110221230_0004.jpg',
]

const marqueeCards = [...certificates, ...certificates]

export default function AwardsGallery() {
  const [selectedImage, setSelectedImage] = useState(null)
  const featuredCertificate = 'skm_c224e23110220510_0005.jpg'

  useEffect(() => {
    if (!selectedImage) {
      document.body.style.overflow = ''
      return
    }

    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = ''
    }
  }, [selectedImage])

  return (
    <>
      {/* Featured Main Certificate */}
      <div className="awards-main-container">
        <button
          type="button"
          className="awards-main-card"
          onClick={() => setSelectedImage(featuredCertificate)}
          role="img"
          aria-label="Current award - Click to expand"
        >
          <img
            src={`/certificates/${featuredCertificate}`}
            alt="current award"
            className="awards-main-img"
            loading="lazy"
          />
        </button>
      </div>

      {/* Certificate Carousel */}
      <div className="awards-carousel-shell">
        <div className="awards-carousel-track">
          {marqueeCards.map((file, index) => (
            <button
              key={`${file}-${index}`}
              type="button"
              className="awards-card"
              onClick={() => setSelectedImage(file)}
              aria-label="View certificate in full size"
            >
              <img
                src={`/certificates/${file}`}
                alt="Certificate preview"
                className="awards-image"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Certificate Modal */}
      {selectedImage && (
        <div className="certificate-modal-backdrop" onClick={() => setSelectedImage(null)}>
          <div className="certificate-modal-card" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="certificate-modal-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close certificate preview"
            >
              ×
            </button>
            <img
              src={`/certificates/${selectedImage}`}
              alt="Expanded certificate"
              className="certificate-modal-image"
            />
          </div>
        </div>
      )}
    </>
  )
}
