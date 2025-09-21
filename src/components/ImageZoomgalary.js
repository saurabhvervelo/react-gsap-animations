import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/style.scss';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const HorizontalScrollZoom = () => {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const progressBarRef = useRef(null);
  const slidesRef = useRef([]);

  // Sample data for slides
  const slidesData = [
    {
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      title: "Mountain Landscape",
      description: "Beautiful mountain view during sunset"
    },
    {
      image: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      title: "Forest Pathway",
      description: "Sunlight filtering through trees in a dense forest"
    },
    {
      image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1548&q=80",
      title: "Aerial Landscape",
      description: "Aerial view of winding rivers and green valleys"
    },
    {
      image: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1476&q=80",
      title: "Forest Trail",
      description: "Misty forest trail with lush green trees"
    },
    {
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      title: "Lakeside View",
      description: "Serene lake surrounded by mountains at sunrise"
    },
    {
      image: "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      title: "Rocky Beach",
      description: "Long exposure shot of waves crashing on rocks"
    }
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    const progressBar = progressBarRef.current;
    const slides = slidesRef.current;

    if (!section || !container) return;

    // Calculate total scroll width
    const wrapWidth = container.scrollWidth;
    const totalScrollWidth = wrapWidth - window.innerWidth;

    // Create the horizontal scroll animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${totalScrollWidth}`,
        pin: true,
        scrub: true,
        markers: false, // Set to true for debugging
        onUpdate: (self) => {
          // Update progress bar
          if (progressBar) {
            const progress = self.progress * 100;
            progressBar.style.width = `${progress}%`;
          }
          
          // Update active slide based on scroll position
          updateActiveSlide(self.progress, slides);
        }
      }
    });

    tl.to(container, {
      x: () => -totalScrollWidth,
      ease: "none"
    });

    // Handle window resize
    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);

    // Clean up
    return () => {
      window.removeEventListener('resize', handleResize);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Function to update active slide based on scroll progress
  const updateActiveSlide = (progress, slides) => {
    if (!slides || slides.length === 0) return;
    
    // Calculate which slide should be active based on scroll progress
    const slideCount = slides.length;
    const activeIndex = Math.floor(progress * (slideCount - 1) * 0.95);
    
    // Remove active class from all slides
    slides.forEach(slide => {
      if (slide) slide.classList.remove('active');
    });
    
    // Add active class to current slide
    if (slides[activeIndex]) {
      slides[activeIndex].classList.add('active');
    }
  };

  // Add a slide to the ref array
  const addToRefs = (el) => {
    if (el && !slidesRef.current.includes(el)) {
      slidesRef.current.push(el);
    }
  };

  return (
    <div className="horizontal-scroll-zoom">
      <div ref={progressBarRef} className="progress-bar"></div>
      
      {/* <header className="header">
        <h1>GSAP Horizontal Scroll Zoom</h1>
        <p className="description">
          Scroll horizontally to navigate between images. Each image will zoom smoothly as it comes into view.
        </p>
      </header> */}
      
      <section ref={sectionRef} className="horizontal-scroll-section">
        <div className="sticky-wrap">
          <div ref={containerRef} className="horizontal-scroll-container">
            {slidesData.map((slide, index) => (
              <div 
                key={index} 
                ref={addToRefs}
                className={`slide ${index === 0 ? 'active' : ''}`}
              >
                <div className="image-container">
                  <img src={slide.image} alt={slide.title} />
                </div>
                <div className="slide-content">
                  <h3 className="slide-title">{slide.title}</h3>
                  <p className="slide-description">{slide.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* <div className="scroll-hint">
        <span>← Scroll horizontally →</span>
      </div> */}
      
      {/* <div className="instructions">
        <h2>How It Works</h2>
        <p>This implementation uses GSAP's ScrollTrigger to create a horizontal scrolling effect with zoom animations.</p>
        
        <ul>
          <li><strong>Horizontal Scrolling:</strong> Scroll right to move through the images horizontally</li>
          <li><strong>Zoom Effect:</strong> Images zoom smoothly as they come into the center of the viewport</li>
          <li><strong>Progress Indicator:</strong> A progress bar at the top shows your scrolling progress</li>
          <li><strong>Fully Responsive:</strong> Works on all screen sizes from mobile to desktop</li>
          <li><strong>Performance Optimized:</strong> Uses CSS transforms for smooth animations</li>
        </ul>
        
        <p>Simply use your mouse wheel, trackpad, or touch screen to scroll horizontally through the images.</p>
      </div> */}
    </div>
  );
};

export default HorizontalScrollZoom;