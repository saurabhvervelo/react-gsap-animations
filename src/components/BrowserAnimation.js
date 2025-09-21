// // src/components/BrowserAnimation.js
// import React, { useEffect, useRef } from 'react';
// import { gsap } from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';

// gsap.registerPlugin(ScrollTrigger);

// const BrowserAnimation = () => {
//   const browserRef = useRef(null);

//   useEffect(() => {
//     const browserWindow = browserRef.current;
    
//     // Enhanced animation with zoom effect
//     gsap.fromTo(browserWindow, 
//       { 
//         opacity: 0, 
//         scale: 0.7, // Increased initial zoom out
//         rotation: -5 // Slight rotation for more dynamic effect
//       },
//       { 
//         opacity: 1, 
//         scale: 1, 
//         rotation: 0,
//         duration: 1.5, // Slightly longer duration
//         ease: "back.out(2)", // Stronger easing for more bounce
//         scrollTrigger: {
//           trigger: browserWindow,
//           start: "top 85%",
//           toggleActions: "play none none none"
//         }
//       }
//     );
    
//     // Animated element inside browser with enhanced effects
//     const animatedEl = browserWindow.querySelector('.animated-element');
//     if (animatedEl) {
//       // Create a more dynamic animation sequence
//       const tl = gsap.timeline({ repeat: -1 });
      
//       tl.to(animatedEl, {
//         rotation: 360,
//         scale: 1.2, // Add scaling effect
//         duration: 2,
//         ease: "power1.inOut"
//       })
//       .to(animatedEl, {
//         rotation: 720,
//         scale: 1,
//         duration: 2,
//         ease: "power1.inOut"
//       });
      
//       // Add floating effect to the entire browser window
//       gsap.to(browserWindow, {
//         y: -10,
//         duration: 2,
//         repeat: -1,
//         yoyo: true,
//         ease: "sine.inOut",
//         delay: 1
//       });
//     }
//   }, []);

//   return (
//     <section className="animation-section">
//       <h2>Experience the power of Chrome</h2>
//       <div className="browser-window" ref={browserRef}>
//         <div className="browser-header">
//           <div className="browser-dot dot-red"></div>
//           <div className="browser-dot dot-yellow"></div>
//           <div className="browser-dot dot-green"></div>
//         </div>
//         <div className="browser-content">
//           <div className="animated-element">
//             <i className="fab fa-chrome"></i>
//           </div>
//           <p style={{color: 'white', fontSize: '24px', fontWeight: '500'}}>Chrome is working smoothly</p>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default BrowserAnimation;



// src/components/BrowserAnimation.js
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const BrowserAnimation = () => {
  const browserRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const browserWindow = browserRef.current;
    const browserContent = contentRef.current;
    
    // Create a master timeline for coordinated animations
    const masterTl = gsap.timeline({
      scrollTrigger: {
        trigger: browserWindow,
        start: "top 85%",
        toggleActions: "play none none none"
      }
    });

    // Enhanced entrance animation with multiple effects
    masterTl
      // Initial state - hidden and transformed
      .fromTo(browserWindow, 
        { 
          opacity: 0, 
          scale: 0.6,
          rotation: -10,
          y: 100,
          filter: "blur(10px)"
        },
        { 
          opacity: 1, 
          scale: 1.05, // Slight overshoot for bounce effect
          rotation: 0,
          y: 0,
          filter: "blur(0px)",
          duration: 1.2,
          ease: "back.out(2.5)"
        }
      )
      // Refine to final position
      .to(browserWindow, {
        scale: 1,
        duration: 0.4,
        ease: "power2.out"
      });

    // Browser content background animation
    gsap.to(browserContent, {
      backgroundPosition: "100% 50%",
      duration: 15,
      repeat: -1,
      ease: "none"
    });

    // Animated element with multiple transformations
    const animatedEl = browserWindow.querySelector('.animated-element');
    if (animatedEl) {
      // Complex animation sequence for the Chrome icon
      const iconTl = gsap.timeline({ repeat: -1 });
      
      iconTl
        // Spin and grow
        .to(animatedEl, {
          rotation: 360,
          scale: 1.3,
          backgroundColor: "#4285F4",
          color: "white",
          duration: 2,
          ease: "power2.inOut"
        })
        // Spin more and change color
        .to(animatedEl, {
          rotation: 720,
          scale: 1.1,
          backgroundColor: "#34A853",
          duration: 2,
          ease: "power2.inOut"
        })
        // Final spin and return
        .to(animatedEl, {
          rotation: 1080,
          scale: 1,
          backgroundColor: "#FBBC05",
          color: "#202124",
          duration: 2,
          ease: "power2.inOut"
        })
        // Pause before restarting
        .to(animatedEl, {
          duration: 1
        });
    }

    // Browser dots animation
    const dots = browserWindow.querySelectorAll('.browser-dot');
    dots.forEach((dot, index) => {
      gsap.to(dot, {
        scale: 1.2,
        duration: 0.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: index * 0.2
      });
    });

    // Floating effect for the entire browser with subtle rotation
    gsap.to(browserWindow, {
      y: -15,
      rotation: 0.5,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // Text animation
    const textElement = browserWindow.querySelector('p');
    gsap.fromTo(textElement,
      {
        opacity: 0,
        y: 20
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0.5,
        ease: "power2.out"
      }
    );

    // Add pulsing glow effect
    gsap.to(browserWindow, {
      boxShadow: "0 15px 40px rgba(66, 133, 244, 0.4)",
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 1
    });

  }, []);

  return (
    <section className="animation-section">
      <h2>Experience the Power of Chrome</h2>
      <div className="browser-window" ref={browserRef}>
        <div className="browser-header">
          <div className="browser-dot dot-red"></div>
          <div className="browser-dot dot-yellow"></div>
          <div className="browser-dot dot-green"></div>
        </div>
        <div className="browser-content" ref={contentRef}>
          <div className="animated-element">
            <i className="fab fa-chrome"></i>
          </div>
          <p style={{color: 'white', fontSize: '24px', fontWeight: '500'}}>Chrome is working smoothly</p>
        </div>
      </div>
    </section>
  );
};

export default BrowserAnimation;