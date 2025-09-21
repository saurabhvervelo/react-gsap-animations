// src/components/Slider.js
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const Slider = () => {
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const slider = sliderRef.current;
    const dots = document.querySelectorAll('.slider-dot');
    
    // Auto slide
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % 4);
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const slider = sliderRef.current;
    const dots = document.querySelectorAll('.slider-dot');
    
    gsap.to(slider, {
      x: `-${currentSlide * 25}%`,
      duration: 0.5,
      ease: "power2.out"
    });
    
    // Update active dot
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  }, [currentSlide]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="slider-section" id="sliderSection">
      <h2>What makes Chrome special</h2>
      <p>Discover the features that set Chrome apart from other browsers</p>
      
      <div className="slider-container">
        <div className="slider" ref={sliderRef}>
          <div className="slide slide-1">
            <i className="fas fa-rocket" style={{fontSize: '48px', marginBottom: '20px'}}></i>
            <h3>Lightning Fast</h3>
            <p>Chrome is designed for speed, allowing you to browse the web quickly and efficiently.</p>
          </div>
          <div className="slide slide-2">
            <i className="fas fa-shield-alt" style={{fontSize: '48px', marginBottom: '20px'}}></i>
            <h3>Secure Browsing</h3>
            <p>Built-in security features protect you from phishing and malware attacks.</p>
          </div>
          <div className="slide slide-3">
            <i className="fas fa-sync" style={{fontSize: '48px', marginBottom: '20px'}}></i>
            <h3>Sync Everywhere</h3>
            <p>Access your bookmarks, history, and passwords across all your devices.</p>
          </div>
          <div className="slide slide-4">
            <i className="fas fa-cog" style={{fontSize: '48px', marginBottom: '20px'}}></i>
            <h3>Customizable</h3>
            <p>Personalize your browser with themes, extensions, and more.</p>
          </div>
        </div>
      </div>
      
      <div className="slider-controls" id="sliderControls">
        <div className="slider-dot active" data-index="0" onClick={() => goToSlide(0)}></div>
        <div className="slider-dot" data-index="1" onClick={() => goToSlide(1)}></div>
        <div className="slider-dot" data-index="2" onClick={() => goToSlide(2)}></div>
        <div className="slider-dot" data-index="3" onClick={() => goToSlide(3)}></div>
      </div>
    </section>
  );
};

export default Slider;