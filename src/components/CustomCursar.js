// src/components/CustomCursor.js
import React, { useEffect, useRef } from 'react';

const CustomCursor = () => {
  const cursorDotRef = useRef(null);
  const cursorOutlineRef = useRef(null);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorDotRef.current.style.left = e.clientX + 'px';
      cursorDotRef.current.style.top = e.clientY + 'px';
      
      cursorOutlineRef.current.style.left = e.clientX + 'px';
      cursorOutlineRef.current.style.top = e.clientY + 'px';
    };

    document.addEventListener('mousemove', moveCursor);
    
    // Interactive elements effect
    const interactiveElements = document.querySelectorAll('a, button, .flip-card, .feature-card, .gallery-item');
    
    interactiveElements.forEach(element => {
      element.addEventListener('mouseenter', () => {
        cursorDotRef.current.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursorOutlineRef.current.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursorOutlineRef.current.style.borderWidth = '1px';
      });
      
      element.addEventListener('mouseleave', () => {
        cursorDotRef.current.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorOutlineRef.current.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorOutlineRef.current.style.borderWidth = '2px';
      });
    });
    
    return () => {
      document.removeEventListener('mousemove', moveCursor);
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={cursorDotRef}></div>
      <div className="cursor-outline" ref={cursorOutlineRef}></div>
    </>
  );
};

export default CustomCursor;