
import React from 'react';
import { SectionHeader } from './SectionHeader';
import { SKILLS, Starburst, Flower, Cross, GridDots } from '../constants';

export const Skills: React.FC = () => {
  const accentPalettes = [
    { 
      bg: 'bg-lime/5 dark:bg-lime/10', 
      text: 'text-lime', 
      dot: 'bg-lime', 
      border: 'border-lime/30', 
      tag: 'bg-lime/20 text-night dark:text-lime',
      radius: 'rounded-[3rem_1rem_3rem_1rem]',
      Icon: Starburst 
    },
    { 
      bg: 'bg-sunny/5 dark:bg-sunny/10', 
      text: 'text-sunny', 
      dot: 'bg-sunny', 
      border: 'border-sunny/30', 
      tag: 'bg-sunny/20 text-night dark:text-sunny',
      radius: 'rounded-[1rem_3rem_1rem_3rem]',
      Icon: Flower 
    },
    { 
      bg: 'bg-violet/5 dark:bg-violet/10', 
      text: 'text-violet', 
      dot: 'bg-violet', 
      border: 'border-violet/30', 
      tag: 'bg-violet/20 text-night dark:text-violet',
      radius: 'rounded-[4rem_4rem_1rem_1rem]',
      Icon: Cross 
    },
    { 
      bg: 'bg-blueRasp/5 dark:bg-blueRasp/10', 
      text: 'text-blueRasp', 
      dot: 'bg-blueRasp', 
      border: 'border-blueRasp/30', 
      tag: 'bg-blueRasp/20 text-night dark:text-blueRasp',
      radius: 'rounded-[1rem_1rem_4rem_4rem]',
      Icon: GridDots 
    },
  ];

  return (
    <section className="py-32 px-6 md:px-12 overflow-hidden bg-white dark:bg-[#00004d] relative transition-colors duration-1000">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-violet/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-lime/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-20">
          <SectionHeader title="Core Skills" subtitle="Meticulous tools for dreaming and making." />
          <div className="hidden lg:block">
            <div className="w-24 h-24 border-2 border-dashed border-night/10 dark:border-white/10 rounded-full flex items-center justify-center animate-spin-slow">
               <span className="text-[10px] font-bold uppercase tracking-widest opacity-30">Skills • Craft •</span>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {SKILLS.map((skill, idx) => {
            const palette = accentPalettes[idx % accentPalettes.length];
            const GraphicIcon = palette.Icon;

            return (
              <div 
                key={idx} 
                className={`group relative p-8 md:p-10 ${palette.radius} bg-white dark:bg-white/[0.02] border ${palette.border} shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden flex flex-col items-center text-center`}
              >
                {/* Dynamic Background Pattern */}
                <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none group-hover:opacity-10 transition-opacity">
                   <GraphicIcon className="w-full h-full scale-150 rotate-12" />
                </div>

                {/* Neon Accent Glow for Dark Mode */}
                <div className={`absolute -inset-10 ${palette.dot} opacity-0 group-hover:opacity-10 blur-3xl transition-opacity duration-700 pointer-events-none`} />
                
                {/* Floating "Sticker" Badge */}
                <div className={`absolute top-4 right-4 ${palette.tag} px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest scale-0 group-hover:scale-100 transition-transform duration-300 origin-right`}>
                  Core Skill
                </div>
                
                {/* Main Icon with Animation */}
                <div className={`mb-8 relative`}>
                  <div className={`absolute inset-0 ${palette.dot} blur-xl opacity-0 group-hover:opacity-40 transition-opacity rounded-full`} />
                  <div className={`relative z-10 text-7xl ${palette.text} transform group-hover:scale-125 group-hover:rotate-[15deg] transition-transform duration-500 ease-out flex items-center justify-center`}>
                    {skill.icon}
                  </div>
                </div>
                
                <h3 className="text-2xl font-serif font-bold mb-6 tracking-tight relative">
                  {skill.title}
                  <span className={`absolute -bottom-1 left-0 w-0 h-1 ${palette.dot} group-hover:w-full transition-all duration-500 rounded-full`}></span>
                </h3>
                
                <ul className="space-y-4 font-sans relative z-10">
                  {skill.items.map((item, i) => (
                    <li 
                      key={i} 
                      className="flex items-center justify-center gap-3 text-sm font-medium opacity-60 group-hover:opacity-100 transition-all transform group-hover:translate-x-1"
                      style={{ transitionDelay: `${i * 50}ms` }}
                    >
                      <span className={`w-2 h-2 rounded-sm rotate-45 ${palette.dot} shadow-[0_0_8px_rgba(255,255,255,0.3)]`} />
                      {item}
                    </li>
                  ))}
                </ul>
                
                {/* Label removed as per request */}
              </div>
            );
          })}
        </div>

        {/* Bottom decorative wave */}
        <div className="mt-24 flex justify-center opacity-10 dark:opacity-20">
          <svg width="200" height="20" viewBox="0 0 200 20" className="text-night dark:text-white">
            <path d="M0 10 Q25 0 50 10 T100 10 T150 10 T200 10" fill="none" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>
      </div>
    </section>
  );
};
