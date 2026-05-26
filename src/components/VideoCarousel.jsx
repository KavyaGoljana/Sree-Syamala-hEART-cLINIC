import { useEffect, useState } from 'react'
import './VideoCarousel.css'

const videos = [
  'JOz0jZi6yCw',
  'b3S98StpUZ0',
  'WF6dgqbmQjQ',
  'Xn7RCSx9ORY',
  'istRZmBuTNY',
  'l0kaqMEuiyw',
  'RqcGZnhBIl4',
  'YDJjgXf6AvU',
  'FtkxevWhuAI',
  'mOi2ybkDSeM',
  'VypiePKUBqo',
]

const getEmbedUrl = (videoId) =>
  `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&rel=0`

export default function VideoCarousel() {
  const [hoveredId, setHoveredId] = useState(null)
  const [activeId, setActiveId] = useState(null)

  useEffect(() => {
    if (!hoveredId) {
      setActiveId(null)
      return
    }

    const timer = window.setTimeout(() => setActiveId(hoveredId), 180)
    return () => window.clearTimeout(timer)
  }, [hoveredId])

  return (
    <div className="video-carousel-shell">
      <div className="video-carousel-track">
        {videos.map((videoId, index) => {
          const isActive = activeId === videoId

          return (
            <a
              key={videoId}
              href={`https://www.youtube.com/watch?v=${videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="video-carousel-card"
              style={{ '--card-index': index }}
              onMouseEnter={() => setHoveredId(videoId)}
              onMouseLeave={() => setHoveredId(null)}
              aria-label={`Open YouTube video ${index + 1}`}
            >
              <div className="video-carousel-inner">
                <div className="video-carousel-glow" />
                {isActive ? (
                  <iframe
                    className="video-carousel-frame"
                    src={getEmbedUrl(videoId)}
                    title={`YouTube preview ${index + 1}`}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                ) : (
                  <img
                    src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
                    alt={`YouTube thumbnail ${index + 1}`}
                    className="video-carousel-thumb"
                    loading="lazy"
                  />
                )}
                <div className="video-carousel-overlay">
                  <span className="video-carousel-label">Preview</span>
                  <span className="video-carousel-action">Open on YouTube</span>
                </div>
              </div>
            </a>
          )
        })}
      </div>
    </div>
  )
}
