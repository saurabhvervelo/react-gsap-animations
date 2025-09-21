// src/components/DownloadSection.js
import React from 'react';

const DownloadSection = () => {
  return (
    <section className="download-section" id="download">
      <div className="floating-download">
        <div className="floating-item" style={{background: '#4285F4', top: '20%', left: '20%'}}><i className="fas fa-download"></i></div>
        <div className="floating-item" style={{background: '#EA4335', top: '60%', left: '80%'}}><i className="fas fa-desktop"></i></div>
        <div className="floating-item" style={{background: '#FBBC05', top: '30%', left: '75%'}}><i className="fas fa-mobile"></i></div>
        <div className="floating-item" style={{background: '#34A853', top: '70%', left: '15%'}}><i className="fas fa-globe"></i></div>
      </div>
      <div className="container">
        <h2>Download Chrome</h2>
        <p>Get the browser that powers Google, and everything else on the web</p>
        <a href="#download" className="btn magnetic-btn"><span>Download Now</span></a>
      </div>
    </section>
  );
};

export default DownloadSection;