// src/App.js
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import BrowserAnimation from './components/BrowserAnimation';
import FloatingIcons from './components/FloatingIcons';
import Slider from './components/Slider';
import TypingAnimation from './components/TypingAnimation';
import ImageGallery from './components/ImageGallary';
import ParallaxSection from './components/ParallaxSection';
import CounterSection from './components/CounterSection';
import PerformanceSection from './components/PerformanceSection';
import AdvancedAnimations from './components/AdvancedAnimation';
import DownloadSection from './components/DownloadSection';
import Footer from './components/Footer';
import ProgressBar from './components/ProgressBar';
import CustomCursor from './components/CustomCursar';
import './styles/main.scss';
import ImageZoomGallery from './components/ImageZoomgalary';

function App() {
  return (
    <div className="App">
      <ProgressBar />
      <CustomCursor />
      <Header />
      <Hero />
      <Features />
      <BrowserAnimation />
      <FloatingIcons />
      <Slider />
    
      {/* <TypingAnimation /> */}
      <ImageGallery />
      <ParallaxSection />
      <CounterSection />
      <PerformanceSection />
      <AdvancedAnimations />
      <ImageZoomGallery />
      <DownloadSection />
     
      <Footer />
    </div>
  );
}

export default App;