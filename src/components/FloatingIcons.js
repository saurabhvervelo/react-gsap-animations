// src/components/FloatingIcons.js
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const FloatingIcons = () => {
  const iconsRef = useRef(null);

  useEffect(() => {
    const icons = iconsRef.current.querySelectorAll('.floating-icon');
    
    icons.forEach((icon, index) => {
      gsap.to(icon, {
        y: -30,
        duration: 2 + index * 0.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: index * 0.3
      });
    });
  }, []);

  return (
    <section className="floating-icons" ref={iconsRef}>
      <div className="floating-icon icon-1"><i className="fab fa-google"></i></div>
      <div className="floating-icon icon-2"><i className="fas fa-shield-alt"></i></div>
      <div className="floating-icon icon-3"><i className="fas fa-tachometer-alt"></i></div>
      <div className="floating-icon icon-4"><i className="fas fa-mobile-alt"></i></div>
      <div className="floating-icon icon-5"><i className="fas fa-cloud"></i></div>
      <div className="floating-icon icon-6"><i className="fas fa-sync"></i></div>
    </section>
  );
};

export default FloatingIcons;