
import React from 'react';
import { NAV_ITEMS } from '../constants.ts';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] bg-white/70 backdrop-blur-xl border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-black rounded-2xl flex items-center justify-center transform rotate-12">
            <span className="text-white font-black text-xl -rotate-12">B</span>
          </div>
          <span className="font-bold text-lg tracking-tight uppercase">BALENDU.RAWAT</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-semibold text-gray-400 hover:text-black transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a 
            href="#contact" 
            className="bg-black text-white px-6 py-2.5 rounded-full text-sm font-bold hover:shadow-lg transition-all active:scale-95"
          >
            Start Automating
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
