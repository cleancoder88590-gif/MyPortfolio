import { useState, useEffect } from 'react';

interface TypewriterProps {
  text: string;
  className?: string;
  speed?: number;
  delay?: number;
}

export default function Typewriter({ text, className = '', speed = 150, delay = 2000 }: TypewriterProps) {
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isTyping) {
        if (currentIndex < text.length) {
          setDisplayText(text.substring(0, currentIndex + 1));
          setCurrentIndex(currentIndex + 1);
        } else {
          setTimeout(() => {
            setIsTyping(false);
          }, delay);
        }
      } else {
        if (currentIndex > 0) {
          setDisplayText(text.substring(0, currentIndex - 1));
          setCurrentIndex(currentIndex - 1);
        } else {
          setTimeout(() => {
            setIsTyping(true);
          }, 1000);
        }
      }
    }, isTyping ? speed : speed * 0.7);

    return () => clearTimeout(timer);
  }, [currentIndex, isTyping, text, speed, delay]);

  return (
    <span className={`${className} typewriter-cursor`} data-testid="typewriter-text">
      {displayText}
    </span>
  );
}
