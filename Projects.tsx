
import React, { useState } from 'react';
import { SectionHeader } from './SectionHeader';
import { PROJECTS } from '../constants';
import { Project } from '../types';

export const Projects: React.FC = () => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 px-6 md:px-12 bg-gradient-to-br from-night to-[#00004d] text-white overflow-hidden transition-colors duration-1000">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <SectionHeader title="Selected Works" />
          <div className="max-w-md font-sans opacity-60 text-sm leading-relaxed mb-12">
            A curated selection of experiments and client projects focusing on 
            <span className="text-sunny font-bold"> Typography</span>, 
            <span className="text-lime font-bold"> Print Design</span>, and 
            narrative-driven communication design.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <div 
              key={project.id} 
              className="group cursor-pointer flex flex-col"
              onClick={() => setActiveProject(project)}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-white/5 border border-white/10 group-hover:border-sunny/50 transition-colors">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:opacity-40"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="px-8 py-3 bg-white text-night font-bold uppercase tracking-widest text-[10px] rounded-full shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    View Project
                  </span>
                </div>
              </div>
              
              <div className="mt-8 flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-serif font-bold group-hover:text-sunny transition-colors">{project.title}</h3>
                  <p className="text-[10px] font-sans opacity-50 uppercase tracking-[0.2em] mt-2">{project.category}</p>
                </div>
                <div className="text-3xl opacity-10 font-serif font-bold italic group-hover:opacity-40 transition-opacity">
                  0{idx + 1}
                </div>
              </div>
              
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[9px] px-3 py-1 border border-white/20 rounded-full opacity-60 group-hover:opacity-100 transition-opacity">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Overlay */}
      {activeProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 md:p-12">
          <div 
            className="absolute inset-0 bg-night/95 backdrop-blur-xl" 
            onClick={() => setActiveProject(null)}
          />
          <div className="relative w-full max-w-5xl bg-white dark:bg-night text-night dark:text-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-full max-h-[85vh] animate-[scaleIn_0.3s_ease-out] ring-1 ring-white/10">
            <div className="md:w-1/2 h-64 md:h-full bg-gray-100 overflow-hidden">
              <img src={activeProject.image} alt={activeProject.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" />
            </div>
            <div className="md:w-1/2 p-10 md:p-16 overflow-y-auto custom-scrollbar relative">
              <button 
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors z-20"
                onClick={() => setActiveProject(null)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
              
              <div className="space-y-8">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-blueRasp mb-4 block">{activeProject.category}</span>
                  <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">{activeProject.title}</h2>
                </div>
                
                <p className="text-lg font-sans leading-relaxed opacity-70">
                  {activeProject.description}
                </p>

                <div className="py-8 border-y border-night/10 dark:border-white/10">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest mb-6 opacity-40">Core Expertise</h4>
                  <div className="flex flex-wrap gap-3">
                    {activeProject.tags.map(tag => (
                      <span key={tag} className="px-5 py-2 bg-lime text-night font-bold text-[10px] rounded-full uppercase tracking-wider">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}} />
    </section>
  );
};
