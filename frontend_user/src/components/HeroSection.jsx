import React, { useEffect, useRef, useState } from 'react';
import profileImage from '../image/picture.JPG';

const HeroSection = () => {
  const imageRef = useRef(null);
  const [displayName, setDisplayName] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  
  const fullName = "Mao sokchea";

  useEffect(() => {
    // Simple parallax effect on image only
    const handleMouseMove = (e) => {
      if (!imageRef.current) return;
      
      const { clientX, clientY } = e;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      
      const moveX = (clientX - centerX) * 0.02;
      const moveY = (clientY - centerY) * 0.02;
      
      imageRef.current.style.transform = `translate(${moveX}px, ${moveY}px)`;
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Typewriter effect for name - loop only the name
  useEffect(() => {
    const handleTyping = () => {
      if (!isDeleting && displayName.length < fullName.length) {
        // Typing
        setDisplayName(fullName.substring(0, displayName.length + 1));
      } else if (!isDeleting && displayName.length === fullName.length) {
        // Pause at the end
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayName.length > 0) {
        // Deleting
        setDisplayName(fullName.substring(0, displayName.length - 1));
      } else if (isDeleting && displayName.length === 0) {
        // Start over
        setIsDeleting(false);
      }
    };

    const timer = setTimeout(handleTyping, isDeleting ? 80 : 120);
    return () => clearTimeout(timer);
  }, [displayName, isDeleting, fullName]);

  return (
    <section 
      id="home" 
      className="relative bg-white min-h-screen flex items-center px-6 py-20 overflow-hidden"
    >
      {/* Simple Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-slate-50 z-0" />
      
      {/* Decorative Circle */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-orange-100 rounded-full blur-3xl opacity-50 z-0" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40 z-0" />

      {/* Main Container */}
      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 rounded-full text-orange-600 text-sm font-medium">
              <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
              Available for work
            </div>
            
            {/* Title with Typewriter Effect */}
            <div className="space-y-3">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
                <span className="text-slate-800"></span>
                <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent inline-block min-w-[220px]">
                  {displayName}
                  <span className="inline-block w-[2px] h-8 bg-orange-500 ml-1 animate-blink align-middle"></span>
                </span>
              </h1>
            </div>
            
            <h2 className="text-3xl sm:text-4xl text-slate-600 font-medium">
                Full Stack Developer
            </h2>
            
            {/* Description */}
            <p className="text-slate-500 text-lg max-w-xl leading-relaxed mx-auto lg:mx-0">
              Building high-performance backend systems and interactive user experiences. 
              Focused on scalable architectures and clean code.
            </p>
            
            {/* Buttons */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-4">
              <a 
                href="#contact" 
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300 shadow-lg shadow-orange-500/25 hover:shadow-xl hover:-translate-y-0.5 active:scale-95"
              >
                Get in touch
              </a>
              <a 
                href="#resume" 
                className="bg-transparent hover:bg-slate-100 text-slate-700 font-semibold px-8 py-3 rounded-lg transition-all duration-300 border-2 border-slate-200 hover:border-orange-300 active:scale-95"
              >
                View resume
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 justify-center lg:justify-start pt-6">
              <a href="#" className="text-slate-400 hover:text-orange-500 transition-colors hover:-translate-y-1 transform duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
                </svg>
              </a>
              <a href="#" className="text-slate-400 hover:text-orange-500 transition-colors hover:-translate-y-1 transform duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
                </svg>
              </a>
              <a href="#" className="text-slate-400 hover:text-orange-500 transition-colors hover:-translate-y-1 transform duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              </a>
            </div>
          </div>
          
          {/* Right Image */}
          <div className="flex-1 flex justify-center">
            <div className="relative group">
              {/* Simple Ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-200 to-orange-300 blur-2xl opacity-60 group-hover:opacity-80 transition-opacity" />
              
              {/* Image Container */}
              <div className="relative w-80 h-80 sm:w-96 sm:h-96 rounded-full overflow-hidden border-4 border-white shadow-2xl">
                <img 
                  ref={imageRef}
                  src={profileImage}
                  alt="Mao sokchea"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
          
        </div>
      </div>

      {/* Simple Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-slate-300 rounded-full flex justify-center">
          <div className="w-1 h-2 bg-orange-500 rounded-full mt-2 animate-pulse" />
        </div>
      </div>

      {/* Custom CSS for Blink Animation */}
      <style jsx>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        
        .animate-blink {
          animation: blink 0.8s infinite;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;