// src/components/CounterSection.js
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CounterSection = () => {
  const counter1Ref = useRef(null);
  const counter2Ref = useRef(null);
  const counter3Ref = useRef(null);

  useEffect(() => {
    const counters = [
      { element: counter1Ref.current, target: 3500 },
      { element: counter2Ref.current, target: 92 },
      { element: counter3Ref.current, target: 150 }
    ];
    
    counters.forEach(counter => {
      ScrollTrigger.create({
        trigger: counter.element,
        start: "top 80%",
        onEnter: () => animateCounter(counter.element, counter.target),
        once: true
      });
    });
    
    function animateCounter(element, target) {
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;
      
      const updateCounter = () => {
        current += step;
        if (current < target) {
          element.textContent = Math.ceil(current);
          requestAnimationFrame(updateCounter);
        } else {
          element.textContent = target;
        }
      };
      
      updateCounter();
    }
  }, []);

  return (
    <section className="counter-section">
      <h2>Chrome by the Numbers</h2>
      <p>Join millions of users worldwide</p>
      
      <div className="counters">
        <div className="counter">
          <div className="counter-number" ref={counter1Ref} data-target="3500">0</div>
          <div className="counter-label">Million Users</div>
        </div>
        <div className="counter">
          <div className="counter-number" ref={counter2Ref} data-target="92">0</div>
          <div className="counter-label">Countries</div>
        </div>
        <div className="counter">
          <div className="counter-number" ref={counter3Ref} data-target="150">0</div>
          <div className="counter-label">Languages</div>
        </div>
      </div>
    </section>
  );
};

export default CounterSection;