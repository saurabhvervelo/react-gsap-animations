// // src/components/ImageGallery.js
// import React, { useEffect, useRef } from 'react';
// import { gsap } from 'gsap';

// const ImageGallery = () => {
//   const galleryRef = useRef(null);

//   useEffect(() => {
//     const galleryItems = galleryRef.current.querySelectorAll('.gallery-item');
    
//     galleryItems.forEach(item => {
//       item.addEventListener('mouseenter', function() {
//         gsap.to(this.querySelector('.gallery-img'), {
//           scale: 1.1,
//           duration: 0.5,
//           ease: "power2.out"
//         });
        
//         gsap.to(this.querySelector('.gallery-overlay'), {
//           y: 0,
//           duration: 0.3,
//           ease: "power2.out"
//         });
//       });
      
//       item.addEventListener('mouseleave', function() {
//         gsap.to(this.querySelector('.gallery-img'), {
//           scale: 1,
//           duration: 0.5,
//           ease: "power2.out"
//         });
        
//         gsap.to(this.querySelector('.gallery-overlay'), {
//           y: '100%',
//           duration: 0.3,
//           ease: "power2.out"
//         });
//       });
//     });
//   }, []);

//   return (
//     <section className="image-gallery" ref={galleryRef}>
//       <h2>Chrome in Action</h2>
//       <p>See how Chrome enhances your browsing experience</p>
      
//       <div className="gallery-container">
//         <div className="gallery-item">
//           <img src="https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Chrome on Desktop" className="gallery-img" />
//           <div className="gallery-overlay">
//             <h3>Desktop Experience</h3>
//             <p>Fast and responsive on any desktop</p>
//           </div>
//         </div>
//         <div className="gallery-item">
//           <img src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Chrome on Mobile" className="gallery-img" />
//           <div className="gallery-overlay">
//             <h3>Mobile Experience</h3>
//             <p>Seamless browsing on mobile devices</p>
//           </div>
//         </div>
//         <div className="gallery-item">
//           <img src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Chrome Extensions" className="gallery-img" />
//           <div className="gallery-overlay">
//             <h3>Extensions</h3>
//             <p>Enhance your browser with extensions</p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ImageGallery;
// Alternative version with Chrome-specific images
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const ImageGallery = () => {
  const galleryRef = useRef(null);

  useEffect(() => {
    const galleryItems = galleryRef.current.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
      item.addEventListener('mouseenter', function() {
        gsap.to(this.querySelector('.gallery-img'), {
          scale: 1.1,
          duration: 0.5,
          ease: "power2.out"
        });
        
        gsap.to(this.querySelector('.gallery-overlay'), {
          y: 0,
          duration: 0.3,
          ease: "power2.out"
        });
      });
      
      item.addEventListener('mouseleave', function() {
        gsap.to(this.querySelector('.gallery-img'), {
          scale: 1,
          duration: 0.5,
          ease: "power2.out"
        });
        
        gsap.to(this.querySelector('.gallery-overlay'), {
          y: '100%',
          duration: 0.3,
          ease: "power2.out"
        });
      });
    });
  }, []);

  return (
    <section className="image-gallery" ref={galleryRef}>
      <h2>Chrome in Action</h2>
      <p>See how Chrome enhances your browsing experience</p>
      
      <div className="gallery-container">
        <div className="gallery-item">
          <img 
            src="https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
            alt="Chrome Browser Interface" 
            className="gallery-img" 
          />
          <div className="gallery-overlay">
            <h3>Clean Interface</h3>
            <p>Simple and intuitive browser design</p>
          </div>
        </div>
        <div className="gallery-item">
          <img 
            src="https://images.unsplash.com/photo-1563207153-f403bf289096 " 
            alt="Chrome on Multiple Devices" 
            className="gallery-img" 
          />
          <div className="gallery-overlay">
            <h3>Cross-Platform</h3>
            <p>Seamless experience across all your devices</p>
          </div>
        </div>
        <div className="gallery-item">
          <img 
            src=" https://images.unsplash.com/photo-1531297484001-80022131f5a1" 
            alt="Chrome Web Store" 
            className="gallery-img" 
          />
          <div className="gallery-overlay">
            <h3>Extensions Ecosystem</h3>
            <p>Thousands of extensions to enhance your browsing</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageGallery;