// src/components/Header.js
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Header = () => {
  const headerRef = useRef(null);

  useEffect(() => {
    // Header animation on scroll
    ScrollTrigger.create({
      start: "50 top",
      onUpdate: (self) => {
        if (self.direction === -1) {
          gsap.to(headerRef.current, { y: 0, duration: 0.3 });
        } else {
          gsap.to(headerRef.current, { y: -100, duration: 0.3 });
        }
      }
    });
  }, []);

  return (
    <header ref={headerRef}>
      <div className="container">
        <div className="logo">
          <div className="logo-icon">C</div>
          <span>Chrome</span>
        </div>
        <nav>
          <ul>
            <li><a href="#features">Features</a></li>
            <li><a href="#animations">Animations</a></li>
            <li><a href="#download">Download</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;