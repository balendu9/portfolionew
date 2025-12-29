
import React, { useState, useEffect } from 'react';
import { PROJECTS } from '../constants.ts';

const Hero: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const startFade = 50;
      const endTransform = 650;
      
      const progress = Math.max(0, Math.min((scrollY - startFade) / (endTransform - startFade), 1));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative pt-32 pb-40 overflow-hidden bg-[#f8f9fa]">
      {/* Dynamic Parallax Background Blobs */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[700px] bg-gradient-to-b from-white to-transparent pointer-events-none transition-opacity duration-700"
        style={{ opacity: 1 - scrollProgress }}
      />
      <div 
        className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[120px] transition-transform duration-300 ease-out pointer-events-none"
        style={{ transform: `translate(${scrollProgress * 150}px, ${scrollProgress * 80}px)` }}
      />
      <div 
        className="absolute top-20 -right-40 w-[500px] h-[500px] bg-purple-100/40 rounded-full blur-[120px] transition-transform duration-300 ease-out pointer-events-none"
        style={{ transform: `translate(${scrollProgress * -120}px, ${scrollProgress * 180}px)` }}
      />

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Main Title Content */}
        <div 
          className="text-center mb-16 transition-all duration-700 ease-out"
          style={{ 
            opacity: 1 - scrollProgress * 1.8,
            transform: `translateY(${scrollProgress * -120}px)`
          }}
        >
          <div className="inline-block mb-8 px-5 py-2 bg-white/50 backdrop-blur border border-gray-100 rounded-full text-[10px] font-black tracking-[0.25em] text-blue-600 uppercase shadow-sm">
            AI & Automation Solutions Architect | Vibez AI Music app coming soon
          </div>
          <h1 className="text-7xl md:text-[10rem] font-semibold tracking-tighter text-gray-900 mb-10 leading-[0.85]">
            Intelligence <span className="serif-font italic font-normal text-gray-400">at</span> <br /> 
            <span className="serif-font italic font-normal text-gray-400">Scale.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-gray-400 mb-12 leading-relaxed font-light">
            I help businesses eliminate manual bottlenecks by building custom AI agents, robust CRM architectures, and high-performance automation ecosystems.
          </p>
          <div className="flex items-center justify-center gap-6">
            <a href="#work" className="group bg-black text-white px-12 py-5 rounded-full font-bold hover:shadow-[0_20px_40px_rgba(0,0,0,0.2)] transition-all hover:-translate-y-1 active:scale-95 flex items-center gap-2">
              View Solutions
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </a>
          </div>
        </div>

        {/* The Animated Card Deck (Horizontal Spread) */}
        <div className="relative h-[450px] md:h-[600px] flex items-center justify-center perspective-[1500px]">
          <div className="relative w-full h-full flex items-center justify-center">
            {PROJECTS.map((project, index) => {
              const count = PROJECTS.length;
              const mid = (count - 1) / 2;
              const diff = index - mid;

              // Phase 1: Fanned Stack (progress 0)
              const fanRotation = diff * 9;
              const fanX = diff * 75;
              const fanY = Math.abs(diff) * 20;

              // Phase 2: Horizontal Spread (progress 1)
              const spreadWidth = window.innerWidth < 768 ? 190 : 260;
              const flatRotation = 0;
              const flatX = diff * spreadWidth;
              const flatY = -140;
              const flatScale = 1.08;

              // Interpolation
              const currentRotation = fanRotation + (flatRotation - fanRotation) * scrollProgress;
              const currentX = fanX + (flatX - fanX) * scrollProgress;
              const currentY = fanY + (flatY - fanY) * scrollProgress;
              const currentScale = 1 + (flatScale - 1) * scrollProgress;
              
              const zIndex = 10 - Math.abs(diff);

              return (
                <div
                  key={project.id}
                  className="absolute w-48 h-64 md:w-64 md:h-80 bg-white rounded-[2.8rem] shadow-[0_25px_70px_rgba(0,0,0,0.07)] overflow-hidden border border-white/80 transition-all duration-300 ease-out group cursor-pointer hover:z-[100] hover:shadow-[0_40px_90px_rgba(0,0,0,0.12)]"
                  style={{
                    transform: `translateX(${currentX}px) translateY(${currentY}px) rotate(${currentRotation}deg) scale(${currentScale})`,
                    zIndex: zIndex,
                    opacity: scrollProgress < 0.05 ? 1 : Math.max(0.3, 1 - (Math.abs(diff) * 0.15 * (1 - scrollProgress)))
                  }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                  />
                  
                  {/* Info layer that activates on scroll spread */}
                  <div 
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 transition-opacity duration-500 flex flex-col justify-end p-8"
                    style={{ opacity: scrollProgress > 0.75 ? 1 : undefined }}
                  >
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-blue-400 mb-2">{project.category}</span>
                    <h3 className="text-white text-xl font-bold leading-tight">{project.title}</h3>
                  </div>

                  {/* Surface reflection */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none opacity-50" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
