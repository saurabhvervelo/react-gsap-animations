// src/components/ProgressBar.js
import React, { useEffect, useRef } from 'react';

const ProgressBar = () => {
  const progressBarRef = useRef(null);

  useEffect(() => {
    const updateProgressBar = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      progressBarRef.current.style.width = scrolled + '%';
    };

    window.addEventListener('scroll', updateProgressBar);
    
    return () => {
      window.removeEventListener('scroll', updateProgressBar);
    };
  }, []);

  return (
    <div className="progress-container">
      <div className="progress-bar" ref={progressBarRef}></div>
    </div>
  );
};

export default ProgressBar;