// src/components/Features.js
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Features = () => {
  const featuresRef = useRef(null);

  useEffect(() => {
    const tiltCards = featuresRef.current.querySelectorAll('.tilt-card');
    
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', function(e) {
        const cardRect = card.getBoundingClientRect();
        const x = e.clientX - cardRect.left;
        const y = e.clientY - cardRect.top;
        
        const centerX = cardRect.width / 2;
        const centerY = cardRect.height / 2;
        
        const rotateY = (x - centerX) / 25;
        const rotateX = (centerY - y) / 25;
        
        gsap.to(card, {
          rotationY: rotateY,
          rotationX: rotateX,
          transformPerspective: 500,
          ease: "power2.out",
          duration: 0.5
        });
      });
      
      card.addEventListener('mouseleave', function() {
        gsap.to(card, {
          rotationY: 0,
          rotationX: 0,
          duration: 0.5,
          ease: "power2.out"
        });
      });
    });
  }, []);

  return (
    <section className="features" id="features" ref={featuresRef}>
      <div className="feature-card tilt-card glowing-border">
        <div className="feature-icon floating">
          <i className="fas fa-bolt"></i>
        </div>
        <h3>Fast and simple</h3>
        <p>Chrome is designed to be fast in every possible way. It's quick to start up from your desktop, loads pages in a snap, and runs complex web apps fast.</p>
      </div>
      
      <div className="feature-card tilt-card glowing-border">
        <div className="feature-icon pulse">
          <i className="fas fa-lock"></i>
        </div>
        <h3>Secure by default</h3>
        <p>Chrome has built-in malware and phishing protection, auto-updates to make sure you have all the latest security fixes, and more.</p>
      </div>
      
      <div className="feature-card tilt-card glowing-border">
        <div className="feature-icon spin">
          <i className="fas fa-sync-alt"></i>
        </div>
        <h3>Sync across devices</h3>
        <p>When you sign in to Chrome, your bookmarks, passwords, and settings are automatically synced across all your devices.</p>
      </div>
    </section>
  );
};

export default Features;