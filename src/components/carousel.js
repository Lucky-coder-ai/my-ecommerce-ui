import { useState, useEffect } from "react";
import "./carousel.css";

export default function Carousel({ images }) {
  // current slide index (0-based)
  const [index, setIndex] = useState(0);

  // move to next slide (wraps around using modulo)
  const next = () => setIndex(prev => (prev + 1) % images.length);

  // move to previous slide (wraps around too)
  const prev = () => setIndex(prev => (prev - 1 + images.length) % images.length);

  // auto-advance effect
  useEffect(() => {
    // every 4000ms call `next`
    const timer = setInterval(next, 4000);

    // cleanup: clear the interval when component unmounts or when effect re-runs
    return () => clearInterval(timer);
  }, [index, images.length]); // dependency array (explained below)

  return (
    <div className="carousel">
      {/* slides container is translated left by index * 100% */}
      <div
        className="slides"
        style={{ transform: `translateX(-${index * 100}%)` }}
        aria-live="polite"
      >
        {images.map((src, i) => (
          <img key={i} src={src} alt={`slide ${i + 1}`} />
        ))}
      </div>

      <button className="prev" onClick={prev} aria-label="Previous slide">
        ‹
      </button>
      <button className="next" onClick={next} aria-label="Next slide">
        ›
      </button>

      <div className="dots">
        {images.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === index ? "active" : ""}`}
            onClick={() => setIndex(i)}
            role="button"
            aria-label={`Go to slide ${i + 1}`}
            tabIndex={0}
            onKeyDown={e => (e.key === "Enter" || e.key === " ") && setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
