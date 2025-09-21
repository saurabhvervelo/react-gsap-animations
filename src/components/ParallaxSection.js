// src/components/ParallaxSection.js
import React from 'react';

const ParallaxSection = () => {
  return (
    <section className="parallax-section">
      <div className="parallax-overlay"></div>
      <div className="parallax-content">
        <h2>Browse with Confidence</h2>
        <p>Chrome keeps you safe and secure with built-in protection</p>
        <a href="#learn-more" className="btn magnetic-btn"><span>Learn About Security</span></a>
      </div>
    </section>
  );
};

export default ParallaxSection;