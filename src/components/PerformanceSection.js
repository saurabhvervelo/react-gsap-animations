// src/components/PerformanceSection.js
import React from 'react';

const PerformanceSection = () => {
  return (
    <section className="performance-section">
      <h2>Performance you can count on</h2>
      <p>Chrome is built to make everything you do on the web faster, safer, and easier</p>
      <div className="performance-cards">
        <div className="performance-card glowing-border">
          <div className="performance-number">67%</div>
          <div className="performance-label">Faster page loads</div>
        </div>
        <div className="performance-card glowing-border">
          <div className="performance-number">99%</div>
          <div className="performance-label">Phishing protection</div>
        </div>
        <div className="performance-card glowing-border">
          <div className="performance-number">55%</div>
          <div className="performance-label">Less memory usage</div>
        </div>
      </div>
    </section>
  );
};

export default PerformanceSection;