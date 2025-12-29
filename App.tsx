
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import ProjectSection from './components/ProjectSection.tsx';
import Footer from './components/Footer.tsx';

const App: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="min-h-screen selection:bg-blue-600 selection:text-white bg-[#f8f9fa]">
      <Navbar />
      <Hero />
      
      {/* Bio / About Section */}
      <section id="about" className="py-32 bg-white relative overflow-hidden">
        {/* Parallax Background Heading */}
        <div 
          className="absolute right-[-5%] top-1/2 -translate-y-1/2 text-[25vw] font-black text-gray-50 pointer-events-none select-none serif-font italic transition-transform duration-300 ease-out whitespace-nowrap"
          style={{ transform: `translateX(${(scrollY - 800) * -0.15}px) translateY(-50%)` }}
        >
          Systemic Strategy
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8">
              <h2 className="text-4xl md:text-7xl font-semibold tracking-tighter text-gray-900 mb-12 leading-tight">
                Engineering efficiency through <br />
                <span className="serif-font italic font-normal text-blue-400 underline decoration-blue-50 underline-offset-8">Applied Intelligence.</span>
              </h2>
              <div className="space-y-8 text-xl text-gray-500 leading-relaxed font-light max-w-3xl">
                <p>
                  I am Balendu Rawat. My focus is on the backbone of modern business: how data flows and how tasks get done. By leveraging AI and advanced automation, I turn manual friction into autonomous growth.
                </p>
                <p>
                  From building bespoke CRM systems that actually work for your team, to deploying AI agents that handle complex customer interactions, I build the tools that let you focus on high-level strategy while the systems handle the rest.
                </p>
              </div>
            </div>
            <div className="lg:col-span-4 flex flex-col justify-center">
              <div 
                className="p-10 bg-gray-50 rounded-[3.5rem] border border-gray-100 shadow-sm transition-transform duration-500 ease-out"
                style={{ transform: `translateY(${(scrollY - 1000) * -0.08}px)` }}
              >
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600/50 mb-8">Specialization</h4>
                <ul className="space-y-5 font-semibold text-gray-700">
                  <li className="flex items-center gap-4 group cursor-default">
                    <div className="w-2 h-2 rounded-full bg-blue-500 transition-transform group-hover:scale-150"></div>
                    AI Workflow Integration
                  </li>
                  <li className="flex items-center gap-4 group cursor-default">
                    <div className="w-2 h-2 rounded-full bg-indigo-500 transition-transform group-hover:scale-150"></div>
                    CRM Architecture & Design
                  </li>
                  <li className="flex items-center gap-4 group cursor-default">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 transition-transform group-hover:scale-150"></div>
                    Custom Automation Bots
                  </li>
                  <li className="flex items-center gap-4 group cursor-default">
                    <div className="w-2 h-2 rounded-full bg-black transition-transform group-hover:scale-150"></div>
                    API Ecosystem Strategy
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProjectSection />

      {/* Services Section with Parallax Accents */}
      <section id="services" className="py-32 bg-[#f8f9fa] relative overflow-hidden">
        <div 
          className="absolute left-[-10%] bottom-[-10%] w-[40vw] h-[40vw] bg-blue-100/30 rounded-full blur-[120px] pointer-events-none"
          style={{ transform: `translate(${(scrollY - 2500) * 0.1}px, ${(scrollY - 2500) * -0.05}px)` }}
        />
        <div 
          className="absolute right-[-5%] top-[10%] w-[30vw] h-[30vw] bg-indigo-100/30 rounded-full blur-[100px] pointer-events-none"
          style={{ transform: `translate(${(scrollY - 2500) * -0.1}px, ${(scrollY - 2500) * 0.05}px)` }}
        />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-24 text-center">
            <h2 className="text-5xl md:text-6xl font-semibold tracking-tighter text-gray-900 mb-6">Expertise.</h2>
            <p className="text-gray-400 text-xl font-light">End-to-end solutions for the automated enterprise.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "AI Agent Deployment", desc: "Deploying autonomous LLM agents that integrate with your tools (Slack, Email, CRM) to perform tasks on your behalf." },
              { title: "CRM Optimization", desc: "Building or re-architecting your CRM (Salesforce, Hubspot, Custom) to ensure data integrity and team productivity." },
              { title: "Workflow Automation", desc: "Complex multi-step automations using low-code (Make, Zapier) or custom code to connect your entire tech stack." }
            ].map((service, idx) => (
              <div key={idx} className="p-12 bg-white rounded-[3.5rem] border border-gray-100 hover:shadow-2xl hover:-translate-y-4 transition-all duration-500 group">
                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  <span className="font-bold text-lg">0{idx + 1}</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-600 transition-colors">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed font-light">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default App;
