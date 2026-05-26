'use client';
import { useTrail, animated } from '@react-spring/web'
import { useRef, useEffect, useCallback } from 'react'
import './BlobCursor.css'

const fast = { tension: 1200, friction: 40 }
const slow = { mass: 10, tension: 200, friction: 50 }
const trans = (x, y) => `translate3d(${x}px,${y}px,0) translate3d(-50%,-50%,0)`

const BlobCursor = ({ blobType = 'circle', fillColor = 'rgba(239, 68, 68, 0.55)' }) => {
  const [trail, api] = useTrail(3, (i) => ({
    xy: [0, 0],
    config: i === 0 ? fast : slow,
  }))
  const ref = useRef(null)

  const updatePosition = useCallback(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect()
      return { left: rect.left, top: rect.top }
    }
    return { left: 0, top: 0 }
  }, [])

  const handleMove = useCallback(
    (e) => {
      const { left, top } = updatePosition()
      const x = e.clientX || (e.touches && e.touches[0]?.clientX)
      const y = e.clientY || (e.touches && e.touches[0]?.clientY)
      if (typeof x === 'number' && typeof y === 'number') {
        api.start({ xy: [x - left, y - top] })
      }
    },
    [api, updatePosition]
  )

  useEffect(() => {
    const moveListener = (event) => handleMove(event)
    window.addEventListener('mousemove', moveListener)
    window.addEventListener('touchmove', moveListener, { passive: true })

    return () => {
      window.removeEventListener('mousemove', moveListener)
      window.removeEventListener('touchmove', moveListener)
    }
  }, [handleMove])

  return (
    <div className="blob-cursor-container" ref={ref}>
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <filter id="blob">
          <feGaussianBlur in="SourceGraphic" result="blur" stdDeviation="30" />
          <feColorMatrix
            in="blur"
            values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 35 -10"
          />
        </filter>
      </svg>
      <div className="blob-cursor-stage">
        {trail.map((props, index) => (
          <animated.div
            key={index}
            className="blob-cursor-dot"
            style={{
              transform: props.xy.to(trans),
              borderRadius: blobType === 'circle' ? '50%' : '0%',
              backgroundColor: fillColor,
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default BlobCursor
