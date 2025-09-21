// src/components/TypingAnimation.js
import React, { useEffect, useRef, useState } from 'react';

const TypingAnimation = () => {
  const typingTextRef = useRef(null);
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const texts = [
      "Fast browsing experience",
      "Secure by design",
      "Sync across all your devices",
      "Built for the modern web"
    ];
    
    const type = () => {
      const currentText = texts[textIndex];
      
      if (isDeleting) {
        typingTextRef.current.textContent = currentText.substring(0, charIndex - 1);
        setCharIndex(prev => prev - 1);
      } else {
        typingTextRef.current.textContent = currentText.substring(0, charIndex + 1);
        setCharIndex(prev => prev + 1);
      }
      
      if (!isDeleting && charIndex === currentText.length) {
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setTextIndex((textIndex + 1) % texts.length);
      }
      
      setTimeout(type, isDeleting ? 50 : 100);
    };
    
    const timer = setTimeout(type, 100);
    
    return () => clearTimeout(timer);
  }, [textIndex, charIndex, isDeleting]);

  return (
    <section className="typing-animation">
      <h2>Chrome is designed for</h2>
      <div className="typing-text" ref={typingTextRef}></div>
      <p>Experience the difference with Google Chrome</p>
    </section>
  );
};

export default TypingAnimation;