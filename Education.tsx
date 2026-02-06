
import React from 'react';
import { SectionHeader } from './SectionHeader';
import { EDUCATION, Starburst, Flower, Cross } from '../constants';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-32 px-6 md:px-12 bg-white dark:bg-[#000045] relative overflow-hidden transition-colors duration-1000">
      {/* Background accents */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-sunny/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-violet/10 rounded-full blur-[100px] pointer-events-none" />
      
      {/* Additional graphic elements */}
      <Cross className="absolute top-40 right-20 w-12 h-12 text-lime/30 animate-spin-slow" />
      <Starburst className="absolute bottom-40 left-10 w-24 h-24 text-sunny/20 animate-float" />

      <div className="max-w-7xl mx-auto relative">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
          <SectionHeader 
            title="Academic Journey" 
            subtitle="The structured foundation behind my creative explorations." 
          />
          <div className="hidden lg:block">
            <Starburst className="w-16 h-16 text-lime animate-spin-slow opacity-30" />
          </div>
        </div>

        <div className="space-y-12 relative">
          {/* Vertical line for the editorial feel */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-sunny via-violet to-lime opacity-20 hidden md:block transform -translate-x-1/2" />

          {EDUCATION.map((edu, idx) => (
            <div key={idx} className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-0 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              {/* Timeline Marker */}
              <div className="absolute left-0 md:left-1/2 w-8 h-8 bg-white dark:bg-night border-4 border-sunny rounded-full z-10 hidden md:flex items-center justify-center transform -translate-x-1/2">
                <div className="w-2 h-2 bg-night dark:bg-white rounded-full" />
              </div>

              {/* Date Column */}
              <div className={`md:w-1/2 w-full ${idx % 2 === 0 ? 'md:pr-24 md:text-right' : 'md:pl-24 md:text-left'} flex flex-col`}>
                <span className="text-4xl md:text-6xl font-serif font-bold text-blueRasp/40 dark:text-blueRasp/20 mb-2">
                  {edu.duration}
                </span>
                <h3 className="text-2xl md:text-3xl font-serif font-bold mb-1">{edu.institution}</h3>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-sunny mb-4">{edu.degree}</p>
              </div>

              {/* Description Column */}
              <div className={`md:w-1/2 w-full ${idx % 2 === 0 ? 'md:pl-24' : 'md:pr-24'} relative`}>
                <div className="p-8 md:p-10 bg-night/5 dark:bg-white/5 rounded-3xl border border-white/10 hover:border-sunny/30 transition-all duration-500 group">
                  <Flower className="absolute -top-4 -right-4 w-10 h-10 text-violet opacity-0 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-500" />
                  <p className="text-lg font-sans opacity-70 leading-relaxed italic">
                    "{edu.description}"
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
