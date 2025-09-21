// src/components/Footer.js
import React from 'react';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="logo" style={{justifyContent: 'center', marginBottom: '20px'}}>
          <div className="logo-icon">C</div>
          <span>Chrome</span>
        </div>
        <div className="footer-links">
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
          <a href="#about">About</a>
          <a href="#help">Help</a>
        </div>
        <p>© 2023 Google Chrome Clone. This is a demonstration page for animation purposes.</p>
      </div>
    </footer>
  );
};

export default Footer;