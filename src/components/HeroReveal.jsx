import './HeroReveal.css';

export default function HeroReveal({ fullBleed = false }) {
  return (
    <div className={`hero-reveal-shell ${fullBleed ? 'hero-reveal-full' : ''}`}>
      <div className="hero-reveal-base" />
      <div className="hero-reveal-overlay" />
      <div className="hero-reveal-strokes" aria-hidden="true">
        <span className="brush-stroke stroke-one" />
        <span className="brush-stroke stroke-two" />
        <span className="brush-stroke stroke-three" />
        <span className="brush-stroke stroke-four" />
        <span className="brush-stroke stroke-five" />
      </div>
      <div className="hero-reveal-glow" />
    </div>
  );
}
