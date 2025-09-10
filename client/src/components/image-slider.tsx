import { useState, useEffect } from 'react';

interface ImageSliderProps {
  images: Array<{
    src: string;
    alt: string;
  }>;
  autoAdvance?: boolean;
  interval?: number;
  className?: string;
}

export default function ImageSlider({ 
  images, 
  autoAdvance = true, 
  interval = 5000, 
  className = '' 
}: ImageSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (!autoAdvance) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [autoAdvance, interval, images.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className={`slider-container rounded-xl shadow-2xl ${className}`} data-testid="image-slider">
      <div 
        className="slider-track"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        data-testid="slider-track"
      >
        {images.map((image, index) => (
          <img
            key={index}
            src={image.src}
            alt={image.alt}
            className="slider-image"
            data-testid={`slider-image-${index}`}
          />
        ))}
      </div>
      <div className="slider-nav" data-testid="slider-navigation">
        {images.map((_, index) => (
          <button
            key={index}
            className={`slider-dot ${currentSlide === index ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            data-testid={`slider-dot-${index}`}
          />
        ))}
      </div>
    </div>
  );
}
