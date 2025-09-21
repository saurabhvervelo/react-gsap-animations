
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Helper function to lighten a color
const lightenColor = (color, percent) => {
  const num = parseInt(color.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = Math.min(255, ((num >> 16) + amt));
  const G = Math.min(255, ((num >> 8 & 0x00FF) + amt));
  const B = Math.min(255, ((num & 0x0000FF) + amt));
  return `#${((1 << 24) + (R << 16) + (G << 8) + B).toString(16).slice(1)}`;
};

const AdvancedAnimations = () => {
  const gridRef = useRef(null);
  const flipCardsRef = useRef(null);
  const staggeredGridRef = useRef(null);
  const liquidContainerRef = useRef(null);

  useEffect(() => {
    // Enhanced Staggered grid animation
    const gridItems = staggeredGridRef.current.querySelectorAll('.staggered-item');
    const colors = ['#4285F4', '#34A853', '#FBBC05', '#EA4335', '#8E44AD', '#FF6B6B'];
    
    // Set initial state with more visual interest
    gsap.set(gridItems, {
      opacity: 0,
      scale: 0.8,
      rotation: () => gsap.utils.random(-15, 15),
      y: () => gsap.utils.random(100, 200)
    });
    
    // Create a more dynamic animation sequence
    gridItems.forEach((item, index) => {
      // Add subtle gradient for depth
      const baseColor = colors[index % colors.length];
      const lighterColor = lightenColor(baseColor, 20);
      item.style.background = `linear-gradient(135deg, ${baseColor}, ${lighterColor})`;
      
      // Add shadow for depth
      item.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
      
      // Create a timeline for each item with more complex animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: item,
          start: "top 90%",
          toggleActions: "play none none none",
          markers: false
        }
      });
      
      tl.to(item, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "back.out(1.7)",
        delay: index * 0.08
      })
      .to(item, {
        rotation: 0,
        scale: 1,
        duration: 0.8,
        ease: "elastic.out(1, 0.7)",
      }, "-=0.4")
      .to(item, {
        boxShadow: '0 15px 30px rgba(0,0,0,0.2)',
        duration: 0.4
      }, "-=0.5");
      
      // Add hover animation
      item.addEventListener('mouseenter', () => {
        gsap.to(item, {
          scale: 1.1,
          y: -10,
          rotation: () => gsap.utils.random(-5, 5),
          boxShadow: '0 20px 40px rgba(0,0,0,0.25)',
          duration: 0.3,
          ease: "power2.out"
        });
      });
      
      item.addEventListener('mouseleave', () => {
        gsap.to(item, {
          scale: 1,
          y: 0,
          rotation: 0,
          boxShadow: '0 15px 30px rgba(0,0,0,0.2)',
          duration: 0.4,
          ease: "power2.out"
        });
      });
    });
    
    // Add a pulsing effect to the entire grid container
    const gridPulse = gsap.timeline({ repeat: -1 });
    gridPulse.to(staggeredGridRef.current, {
      scale: 1.02,
      duration: 2,
      ease: "sine.inOut",
      yoyo: true,
      repeat: 1
    }).to(staggeredGridRef.current, {
      scale: 1,
      duration: 2,
      ease: "sine.inOut"
    });
    
    // Magnetic buttons
    const magneticButtons = document.querySelectorAll('.magnetic-btn');
    
    magneticButtons.forEach(button => {
      button.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const offsetX = (x - rect.width / 2) / 3;
        const offsetY = (y - rect.height / 2) / 3;
        
        gsap.to(this, {
          x: offsetX,
          y: offsetY,
          duration: 0.5,
          ease: "power2.out"
        });
      });
      
      button.addEventListener('mouseleave', function() {
        gsap.to(this, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: "power2.out"
        });
      });
    });
    
    // Text reveal animation
    const textRevealElements = document.querySelectorAll('.text-reveal');
    
    textRevealElements.forEach(element => {
      ScrollTrigger.create({
        trigger: element,
        start: "top 85%",
        onEnter: () => element.classList.add('active'),
        onLeave: () => element.classList.remove('active'),
        onEnterBack: () => element.classList.add('active'),
        onLeaveBack: () => element.classList.remove('active')
      });
    });
    
    // Animated pattern
    const patternContainer = document.createElement('div');
    patternContainer.className = 'animated-pattern';
    document.querySelector('.new-animations-section').appendChild(patternContainer);
    
    for (let i = 0; i < 50; i++) {
      const dot = document.createElement('div');
      dot.className = 'pattern-dot';
      
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 100}%`;
      
      const size = Math.random() * 6 + 2;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      
      const colors = ['#4285F4', '#34A853', '#FBBC05', '#EA4335'];
      dot.style.background = colors[Math.floor(Math.random() * colors.length)];
      
      patternContainer.appendChild(dot);
      
      gsap.to(dot, {
        y: Math.random() * 40 - 20,
        x: Math.random() * 40 - 20,
        duration: Math.random() * 5 + 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: Math.random() * 2
      });
    }

    // Automatic flip card animation
    const flipCards = document.querySelectorAll('.flip-card-inner');
    flipCards.forEach((card, index) => {
      // Create timeline for each card
      const tl = gsap.timeline({ 
        repeat: -1,
        repeatDelay: 1,
        delay: index * 0.5 // Stagger the animation for each card
      });
      
      // Initial state (show front)
      tl.set(card, { rotationY: 0 })
        // Flip to back
        .to(card, {
          rotationY: 180,
          duration: 1,
          ease: "power2.inOut"
        })
        // Stay on back for a while
        .to(card, {
          rotationY: 180,
          duration: 2
        })
        // Flip back to front
        .to(card, {
          rotationY: 360,
          duration: 1,
          ease: "power2.inOut"
        })
        // Stay on front for a while
        .to(card, {
          rotationY: 360,
          duration: 2
        })
        // Reset to 0 for seamless looping
        .set(card, { rotationY: 0 });
    });

    // Enhanced liquid animation
    const liquidWaves = document.querySelectorAll('.liquid-wave');
    liquidWaves.forEach((wave, index) => {
      gsap.to(wave, {
        x: '100%',
        duration: 4 + index,
        repeat: -1,
        ease: "none",
        modifiers: {
          x: gsap.utils.unitize(gsap.utils.wrap(-100, 100))
        }
      });
    });
  }, []);

  return (
    <section className="new-animations-section">
      {/* <h2 className="text-reveal">Cutting-Edge Animations</h2>
      <p className="gradient-text">Experience the latest web animation techniques</p> */}
      
      {/* <h3 style={{marginTop: '60px'}}>3D Flip Cards</h3> */}
      <div className="flip-cards" ref={flipCardsRef}>
        <div className="flip-card">
          <div className="flip-card-inner">
            <div className="flip-card-front">
              <div className="flip-card-icon"><i className="fas fa-rocket"></i></div>
              <h3>Performance</h3>
            </div>
            <div className="flip-card-back">
              <h3>Performance</h3>
              <p>Chrome is optimized for speed and efficiency, making browsing faster than ever.</p>
            </div>
          </div>
        </div>
        
        <div className="flip-card">
          <div className="flip-card-inner">
            <div className="flip-card-front" style={{background: 'linear-gradient(135deg, #EA4335, #FBBC05)'}}>
              <div className="flip-card-icon"><i className="fas fa-shield-alt"></i></div>
              <h3>Security</h3>
            </div>
            <div className="flip-card-back">
              <h3>Security</h3>
              <p>Built-in protection against malware, phishing, and dangerous sites.</p>
            </div>
          </div>
        </div>
        
        <div className="flip-card">
          <div className="flip-card-inner">
            <div className="flip-card-front" style={{background: 'linear-gradient(135deg, #34A853, #4285F4)'}}>
              <div className="flip-card-icon"><i className="fas fa-sync"></i></div>
              <h3>Sync</h3>
            </div>
            <div className="flip-card-back">
              <h3>Sync</h3>
              <p>Access your bookmarks, history, and passwords across all your devices.</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* <h3 style={{marginTop: '80px'}}>Liquid Fill Animation</h3> */}
      <div className="liquid-container" ref={liquidContainerRef}>
        <div className="liquid-wave"></div>
        <div className="liquid-wave"></div>
        <div className="liquid-wave"></div>
      </div>
      
      <h3 style={{marginTop: '80px', textAlign: 'center', fontSize: '2.5rem', marginBottom: '40px'}}>Enhanced Staggered Grid Animation</h3>
      <p style={{textAlign: 'center', marginBottom: '60px', fontSize: '1.2rem', color: '#666'}}>Hover over the items for interactive effects</p>
      
      <div className="staggered-grid enhanced-staggered-grid" ref={staggeredGridRef}>
        <div className="staggered-item enhanced-item">
          <i className="fab fa-chrome"></i>
          <span className="item-label">Chrome</span>
        </div>
        <div className="staggered-item enhanced-item">
          <i className="fas fa-bolt"></i>
          <span className="item-label">Speed</span>
        </div>
        <div className="staggered-item enhanced-item">
          <i className="fas fa-lock"></i>
          <span className="item-label">Security</span>
        </div>
        <div className="staggered-item enhanced-item">
          <i className="fas fa-mobile-alt"></i>
          <span className="item-label">Mobile</span>
        </div>
        <div className="staggered-item enhanced-item">
          <i className="fas fa-cloud"></i>
          <span className="item-label">Cloud</span>
        </div>
        <div className="staggered-item enhanced-item">
          <i className="fas fa-globe"></i>
          <span className="item-label">Global</span>
        </div>
        <div className="staggered-item enhanced-item">
          <i className="fas fa-shield-alt"></i>
          <span className="item-label">Protection</span>
        </div>
        <div className="staggered-item enhanced-item">
          <i className="fas fa-sync-alt"></i>
          <span className="item-label">Sync</span>
        </div>
        <div className="staggered-item enhanced-item">
          <i className="fas fa-database"></i>
          <span className="item-label">Storage</span>
        </div>
        <div className="staggered-item enhanced-item">
          <i className="fas fa-paint-brush"></i>
          <span className="item-label">Design</span>
        </div>
        <div className="staggered-item enhanced-item">
          <i className="fas fa-code"></i>
          <span className="item-label">Development</span>
        </div>
        <div className="staggered-item enhanced-item">
          <i className="fas fa-rocket"></i>
          <span className="item-label">Performance</span>
        </div>
      </div>

      {/* <div className="magnetic-button-container">
        <button className="magnetic-btn">Hover Me</button>
        <button className="magnetic-btn">Magnetic Effect</button>
        <button className="magnetic-btn">Try It Out</button>
      </div> */}
    </section>
  );
};

export default AdvancedAnimations;