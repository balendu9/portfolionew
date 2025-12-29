
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="py-32 bg-white border-t border-gray-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <h2 className="text-5xl md:text-8xl font-semibold tracking-tighter text-gray-900 mb-12 leading-[0.9]">
              Let's build <br />
              the <span className="serif-font italic text-blue-300">autonomous.</span>
            </h2>
            <div className="space-y-8">
              <p className="text-2xl text-gray-400 font-light">Available for strategic automation consulting and AI builds.</p>
              <div className="flex flex-col gap-2">
                <a href="mailto:hello@balendu.me" className="text-3xl md:text-5xl font-bold text-black hover:text-blue-500 transition-all duration-500 underline decoration-blue-50 underline-offset-8">
                  balendurawat9@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-end">
            <div className="grid grid-cols-2 gap-16">
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-blue-600/30 font-black mb-10">Directory</h4>
                <ul className="space-y-5 font-bold text-gray-700">
                  <li><a href="https://mytechcto.hashnode.dev/" className="hover:text-blue-600 transition-colors block translate-x-0 hover:translate-x-2 transition-transform">Blog</a></li>
                  <li><a href="https://vibez2.vercel.app/auth/sign-in" className="hover:text-blue-600 transition-colors block translate-x-0 hover:translate-x-2 transition-transform">AI Music App(Beta)</a></li>
                  <li><a href="#services" className="hover:text-blue-600 transition-colors block translate-x-0 hover:translate-x-2 transition-transform">Expertise</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-blue-600/30 font-black mb-10">Network</h4>
               <div className="flex flex-wrap gap-4">
  {[
    {
      label: 'GitHub',
      url: 'https://github.com/balendu9',
      icon: (
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
      ),
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/balendu-b4b633366/',
      icon: (
        <>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
          <rect x="2" y="9" width="4" height="12"></rect>
          <circle cx="4" cy="4" r="2"></circle>
        </>
      ),
    },
    {
      label: 'Twitter',
      url: 'https://x.com/mytechcto',
      icon: (
        <>
          <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
          <path d="M4 20l6.768 -6.768m2.464 -2.464l6.768 -6.768" />
        </>
      ),
    },
  ].map((social) => (
    <a
      key={social.label}
      href={social.url}
      target="_blank"
      rel="noopener noreferrer"
      className="p-5 bg-gray-50 rounded-[1.5rem] text-gray-500 hover:text-blue-600 hover:bg-white hover:shadow-[0_20px_40px_rgba(37,99,235,0.08)] hover:-translate-y-2 hover:scale-110 transition-all duration-500 group"
      aria-label={social.label}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="group-hover:rotate-12 transition-transform"
      >
        {social.icon}
      </svg>
    </a>
  ))}
</div>

              </div>
            </div>
          </div>
        </div>

        <div className="mt-40 pt-12 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8 text-sm text-gray-400 font-medium">
          <div className="flex items-center gap-10">
            <p>© 2024 Balendu Rawat. Systems Architect.</p>
            <p className="hidden md:block">Efficiency through Intelligence.</p>
          </div>
          <div className="flex gap-10">
            <p className="hover:text-black transition-colors cursor-help">Technical Excellence.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
