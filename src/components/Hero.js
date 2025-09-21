// src/components/Hero.js
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);
  const scrambleTextRef = useRef(null);

  useEffect(() => {
    // Create morphing blobs
    const colors = ['#4285F4', '#34A853', '#FBBC05', '#EA4335'];
    const container = document.getElementById('morphingBlobs');
    
    colors.forEach((color, index) => {
      const blob = document.createElement('div');
      blob.className = 'blob';
      blob.style.backgroundColor = color;
      blob.style.width = `${200 + Math.random() * 200}px`;
      blob.style.height = blob.style.width;
      blob.style.left = `${Math.random() * 80}%`;
      blob.style.top = `${Math.random() * 80}%`;
      
      container.appendChild(blob);
      
      gsap.to(blob, {
        x: `+=${100 - Math.random() * 200}`,
        y: `+=${100 - Math.random() * 200}`,
        duration: 5 + Math.random() * 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: index * 0.5
      });
    });
    
    // Create particles
    const particleCount = 30;
    const particlesContainer = document.getElementById('particles');
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      
      const size = Math.random() * 10 + 2;
      const colors = ['#4285F4', '#34A853', '#FBBC05', '#EA4335'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.backgroundColor = color;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.opacity = Math.random() * 0.5 + 0.1;
      
      particlesContainer.appendChild(particle);
      
      gsap.to(particle, {
        y: `+=${50 - Math.random() * 100}`,
        x: `+=${50 - Math.random() * 100}`,
        duration: 3 + Math.random() * 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: Math.random() * 2
      });
    }
    
    // Text scramble animation
    const element = scrambleTextRef.current;
    const originalText = element.textContent;
    const chars = '!<>-_\\/[]{}—=+*^?#________';
    let interval = null;
    
    function setText(newText) {
      element.textContent = newText;
    }
    
    function scrambleText() {
      let iterations = 0;
      const maxIterations = 10;
      
      clearInterval(interval);
      
      interval = setInterval(() => {
        let output = originalText.split('')
          .map((char, index) => {
            if (index < iterations) {
              return originalText[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('');
        
        setText(output);
        
        if (iterations >= originalText.length) {
          clearInterval(interval);
        }
        
        iterations += 1/3;
      }, 30);
    }
    
    scrambleText();
    
    ScrollTrigger.create({
      trigger: element,
      start: "top 80%",
      onEnter: scrambleText,
      onLeave: () => setText(originalText),
      onEnterBack: scrambleText,
      onLeaveBack: () => setText(originalText)
    });
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      <div className="morphing-blobs" id="morphingBlobs"></div>
      <div className="particles-container" id="particles"></div>
      
      <h1 className="glitch-text" data-text="Experience Chrome">Experience Chrome</h1>
      <p className="scramble-text" ref={scrambleTextRef}>The browser built for the modern web</p>
      <div>
        <a href="#download" className="btn shine-effect magnetic-btn"><span>Download Chrome</span></a>
        <a href="#learn-more" className="btn btn-secondary shine-effect magnetic-btn"><span>Learn More</span></a>
      </div>
    </section>
  );
};

export default Hero;