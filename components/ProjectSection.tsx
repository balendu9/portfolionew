
import React from 'react';
import { PROJECTS } from '../constants.ts';

const ProjectSection: React.FC = () => {
  return (
    <section id="work" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div className="max-w-3xl">
            <h2 className="text-5xl md:text-7xl font-semibold tracking-tighter text-gray-900 mb-8">
              Selected <span className="serif-font italic text-gray-400">Artifacts.</span>
            </h2>
            <p className="text-2xl text-gray-400 font-light leading-relaxed">
              A curated collection of digital experiences designed to bridge the gap between human curiosity and technical feasibility.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-32">
          {PROJECTS.map((project) => (
            <div key={project.id} className="group flex flex-col">
              <div className="aspect-[1.25/1] rounded-[3.5rem] overflow-hidden mb-10 bg-gray-50 relative shadow-sm transition-all duration-700 hover:shadow-[0_50px_100px_rgba(0,0,0,0.12)]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 group-hover:rotate-1"
                />
                <div className="absolute top-8 left-8 flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  {project.techStack.map(tech => (
                    <span key={tech} className="bg-white/95 backdrop-blur px-5 py-2 rounded-full text-[10px] font-black tracking-widest uppercase text-gray-900 shadow-xl border border-gray-100">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex items-start justify-between px-2">
                <div>
                  <h3 className="text-4xl font-bold text-gray-900 mb-4 group-hover:text-black transition-colors tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-lg mb-8 leading-relaxed max-w-md font-light">
                    {project.description}
                  </p>
                </div>
                <div className="flex gap-4">
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="p-4 bg-gray-50 rounded-2xl text-gray-400 hover:bg-black hover:text-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300" aria-label="Github">
                      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="p-4 bg-gray-50 rounded-2xl text-gray-400 hover:bg-black hover:text-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300" aria-label="Live Demo">
                      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
