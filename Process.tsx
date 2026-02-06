
import React from 'react';
import { SectionHeader } from './SectionHeader';
import { Flower, Starburst, WavyLine } from '../constants';

const STEPS = [
  {
    title: 'Immersion & Research',
    description: 'Deep diving into the context, history, and nuances of the design problem.',
    color: 'bg-sunny'
  },
  {
    title: 'Dreaming & Ideation',
    description: 'Exploratory sketching and rapid prototyping where boundaries are ignored.',
    color: 'bg-violet'
  },
  {
    title: 'Disciplined Craft',
    description: 'Refining the visual system with precision, grid logic, and typographic rigour.',
    color: 'bg-lime'
  },
  {
    title: 'Final Execution',
    description: 'Polishing the output into a cohesive, production-ready design solution.',
    color: 'bg-blueRasp'
  }
];

export const Process: React.FC = () => {
  return (
    <section id="process" className="py-32 px-6 md:px-12 bg-white dark:bg-[#00003f] relative transition-colors duration-1000 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-violet/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-lime/5 rounded-full blur-[120px] pointer-events-none" />
      
      <WavyLine className="absolute top-20 left-[20%] w-64 text-sunny/20 opacity-40 rotate-12" />
      <Flower className="absolute bottom-20 left-[10%] w-32 h-32 text-blueRasp/10 animate-spin-slow" style={{ animationDuration: '20s' }} />

      {/* Decorative vertical line for mobile */}
      <div className="absolute top-0 bottom-0 left-12 w-px bg-night/5 dark:bg-white/5 md:hidden" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-20">
          <SectionHeader 
            title="Method to the Magic" 
            subtitle="A structured approach to chaotic creativity."
          />
          {/* Section specific floating element */}
          <div className="hidden lg:block animate-pulse-slow">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-sunny/20 rounded-xl rotate-45" />
              <Starburst className="absolute inset-0 m-auto w-8 h-8 text-violet/50" />
            </div>
          </div>
        </div>
        
        <div className="relative mt-20">
          {/* Timeline connecting line for Desktop */}
          <div className="absolute top-8 left-0 w-full h-1 bg-gradient-to-r from-sunny via-violet via-lime to-blueRasp opacity-20 hidden md:block rounded-full" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
            {STEPS.map((step, idx) => (
              <div key={idx} className="group relative">
                <div className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center text-night font-bold text-2xl mb-8 group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 shadow-lg relative z-20`}>
                  {idx + 1}
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4 group-hover:text-blueRasp transition-colors">{step.title}</h3>
                <p className="text-base font-sans opacity-70 leading-relaxed max-w-xs">
                  {step.description}
                </p>
                
                {/* Visual Connector for mobile */}
                <div className="absolute top-8 left-8 w-px h-full bg-night/10 dark:bg-white/10 -z-10 md:hidden" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
