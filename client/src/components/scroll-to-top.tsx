import { useState, useEffect } from 'react';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`
        fixed bottom-8 right-8 w-12 h-12 rounded-full 
        bg-primary hover:bg-accent text-primary-foreground
        transition-all duration-300 z-50 flex items-center justify-center
        hover:scale-110 shadow-lg
        ${isVisible ? 'opacity-100 visible' : 'opacity-0 invisible'}
      `}
      aria-label="Scroll to top"
      data-testid="scroll-to-top-button"
    >
      <i className="fas fa-arrow-up text-lg"></i>
    </button>
  );
}
