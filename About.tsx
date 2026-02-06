
import React from 'react';
import { SectionHeader } from './SectionHeader';
import { Starburst, Flower, Cross, GridDots } from '../constants';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-32 px-6 md:px-12 bg-lime/5 dark:bg-[#000055] relative overflow-hidden border-y border-night/5 dark:border-white/10 transition-colors duration-1000">
      {/* Background decoration */}
      <div className="absolute top-20 right-[-5%] opacity-20 pointer-events-none">
        <svg width="400" height="400" viewBox="0 0 100 100" className="text-violet dark:text-violet/60 animate-spin-slow">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.2" strokeDasharray="1 3" />
          <path d="M50 5 L50 95 M5 50 L95 50" stroke="currentColor" strokeWidth="0.1" />
        </svg>
      </div>
      
      <div className="absolute bottom-20 left-[-5%] opacity-20 pointer-events-none">
        <div className="w-64 h-64 border border-sunny/30 rounded-full animate-pulse-slow blur-xl" />
      </div>

      <div className="absolute top-1/2 left-[40%] opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
        <GridDots className="w-96 h-96" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative">
        {/* Floating elements for visual punctuation */}
        <Flower className="absolute -top-10 left-10 w-16 h-16 text-sunny opacity-40 animate-float hidden xl:block" />
        <Cross className="absolute bottom-20 right-[55%] w-12 h-12 text-lime opacity-30 animate-spin-slow hidden xl:block" />

        <div className="relative z-10">
          <SectionHeader 
            title="Design Philosophy" 
            subtitle="Good design, for me, begins with understanding people and context before thinking about form or style."
          />
          
          <div className="space-y-8 text-lg md:text-xl font-sans leading-relaxed">
            <p className="opacity-80">
              I am Vaibhavi Goplani, a communication designer who wanders through books, cities, colors, 
              and curious ideas, collecting little stories everywhere I go. Some days, you’ll find me lost in niche topics or knee-deep in grids,
              drafts, and design systems, making sure every detail earns its place.
            </p>
            <div className="relative">
              <p className="border-l-4 border-sunny pl-6 italic text-night/60 dark:text-white/60 font-serif text-2xl">
                "I’m drawn to the space between ideas and outcomes, where testing, adjusting, and refining gives work its character."
              </p>
              <Starburst className="absolute -right-8 -top-8 w-12 h-12 text-violet/40 animate-pulse-slow" />
            </div>
            <p className="opacity-80">
              My work grows from quiet observations, careful thinking, and a deep respect for craft and clarity.
            </p>
            <div className="flex flex-wrap gap-3 pt-6">
              {['Observant','Intentional','Expressive',"Adaptable","Detail-oriented"].map((tag, idx) => {
                const colors = ['bg-lime/20 text-night dark:text-lime', 'bg-sunny/20 text-night dark:text-sunny', 'bg-violet/20 text-night dark:text-violet', 'bg-blueRasp/20 text-night dark:text-blueRasp'];
                return (
                  <span key={tag} className={`px-5 py-2 rounded-full ${colors[idx % colors.length]} text-[10px] font-bold uppercase tracking-wider shadow-sm backdrop-blur-md border border-white/10`}>
                    {tag}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <div className="relative group perspective-1000">
          <div className="absolute -inset-6 bg-gradient-to-tr from-sunny via-violet to-lime rounded-[3rem] -rotate-3 group-hover:rotate-0 group-hover:scale-105 transition-transform duration-700 -z-10 shadow-2xl opacity-40 dark:opacity-60" />
          <div className="overflow-hidden rounded-3xl shadow-2xl bg-white dark:bg-night ring-1 ring-white/20">
            <img 
              src="https://i.ibb.co/tpj1VzBF/Whats-App-Image-2026-02-06-at-2-22-00-PM.jpg" 
              alt="Vaibhavi Goplani" 
              className="w-full h-auto grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000 group-hover:scale-105"
            />
          </div>
          <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-violet rounded-full flex items-center justify-center p-8 text-center rotate-12 group-hover:rotate-0 transition-all duration-500 shadow-2xl border-4 border-white dark:border-night ring-8 ring-violet/20">
            <span className="text-white dark:text-night font-bold text-sm uppercase tracking-tighter leading-tight font-serif italic">
              Driven by <br/> curiosity & <br/> structure
            </span>
          </div>
          {/* Decorative element near the image */}
          <Cross className="absolute -top-10 -left-10 w-20 h-20 text-blueRasp opacity-40 animate-bounce" style={{ animationDuration: '4s' }} />
        </div>
      </div>
    </section>
  );
};
