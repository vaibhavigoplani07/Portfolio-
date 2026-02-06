
import React from 'react';
import { FloatingShapes } from './FloatingShapes';
import { Starburst, Flower, Cross, GridDots, WavyLine } from '../constants';

export const Hero: React.FC = () => {
  const firstName = "Vaibhavi".split("");
  const lastName = "Goplani".split("");
  const taglineWords = ["Communication", "Designer", "•", "Visual", "Storyteller"];

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 pt-20 overflow-hidden">
      <FloatingShapes />
      
      <div className="max-w-7xl mx-auto w-full relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Text Content */}
          <div className="lg:col-span-7 flex flex-col space-y-4 relative z-20">
            <h1 className="text-[14vw] md:text-[11vw] lg:text-[10vw] leading-[0.8] font-serif font-bold tracking-tighter cursor-default">
              <div className="flex overflow-hidden">
                {firstName.map((char, i) => (
                  <span 
                    key={i} 
                    className="inline-block animate-[slideUp_1s_ease-out_both] hover:text-blueRasp hover:-translate-y-2 transition-all duration-300"
                    style={{ animationDelay: `${i * 0.05}s` }}
                  >
                    {char}
                  </span>
                ))}
              </div>
              <div className="flex overflow-hidden ml-[5vw] relative">
                {lastName.map((char, i) => (
                  <span 
                    key={i} 
                    className="inline-block animate-[slideUp_1s_ease-out_both] text-sunny hover:text-violet hover:-translate-y-2 transition-all duration-300"
                    style={{ animationDelay: `${(firstName.length + i) * 0.05}s` }}
                  >
                    {char}
                  </span>
                ))}
                {/* Graphic punctuation in the name - Permanent scaling animation */}
                <Starburst className="inline-block w-[6vw] h-[6vw] ml-4 text-violet animate-[scaleIn_1s_1s_ease-out_both]" />
              </div>
            </h1>

            <div className="mt-8 max-w-2xl text-xl md:text-4xl font-serif italic opacity-90 animate-[fadeIn_1.5s_1s_ease-out_both] relative">
               <div className="absolute -left-10 top-0 text-sunny opacity-50 hidden xl:block">
                <Cross className="w-8 h-8 animate-spin-slow" />
               </div>
              "Bridging the gap between <span className="text-violet font-bold relative inline-block group cursor-help transition-transform hover:scale-105">dreamy ideas<span className="absolute bottom-1 left-0 w-full h-2 bg-violet/20 group-hover:h-full transition-all duration-300 -z-10 rounded"></span></span> and <span className="text-lime font-bold relative inline-block group cursor-help transition-transform hover:scale-105">disciplined execution<span className="absolute bottom-1 left-0 w-full h-2 bg-lime/20 group-hover:h-full transition-all duration-300 -z-10 rounded"></span></span>."
            </div>

            {/* Staggered Tagline Reveal */}
            <div className="flex items-center gap-4 mt-4">
              <div className="flex flex-wrap gap-x-3 text-xs md:text-sm uppercase tracking-[0.4em] font-bold text-blueRasp">
                {taglineWords.map((word, i) => (
                  <span 
                    key={i} 
                    className="inline-block animate-[fadeIn_1s_ease-out_both]"
                    style={{ animationDelay: `${1.2 + (i * 0.12)}s` }}
                  >
                    {word}
                  </span>
                ))}
              </div>
              <div className="h-[1px] flex-1 bg-gradient-to-r from-blueRasp via-sunny to-transparent opacity-20 hidden md:block animate-[fadeIn_1s_2s_ease-out_both]" />
            </div>
            
            {/* Visual punctuation elements - Always visible after slide */}
            <div className="mt-8 flex items-center gap-6 animate-[fadeIn_1.5s_1.5s_ease-out_both]">
               <div className="flex -space-x-2">
                 <div className="w-8 h-8 rounded-full bg-lime border-2 border-white dark:border-night flex items-center justify-center">
                    <Starburst className="w-4 h-4 text-night" />
                 </div>
                 <div className="w-8 h-8 rounded-full bg-sunny border-2 border-white dark:border-night flex items-center justify-center">
                    <Flower className="w-4 h-4 text-night" />
                 </div>
                 <div className="w-8 h-8 rounded-full bg-violet border-2 border-white dark:border-night flex items-center justify-center">
                    <Cross className="w-4 h-4 text-white" />
                 </div>
               </div>
            </div>
          </div>

          {/* Right Side Composition */}
          <div className="lg:col-span-5 hidden md:flex justify-center items-center relative animate-[fadeIn_2s_0.5s_ease-out_both]">
            <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
               <div className="absolute w-[90%] h-[90%] border border-night/5 dark:border-white/5 rounded-full animate-spin-slow" style={{ animationDuration: '60s' }} />
               <div className="absolute w-[80%] h-[80%] border border-night/10 dark:border-white/10 rounded-full animate-spin-slow" style={{ animationDuration: '40s' }} />
               <div className="absolute w-[70%] h-[70%] border border-dashed border-sunny/30 rounded-full animate-spin-slow" style={{ animationDuration: '25s', animationDirection: 'reverse' }} />
               
               {/* Main Circular Element with "Fun Shape" Composition */}
               <div className="relative w-40 h-40 md:w-56 md:h-56 bg-white dark:bg-white/5 backdrop-blur-md rounded-full border border-night/5 dark:border-white/10 flex items-center justify-center shadow-2xl z-10 group transition-transform duration-700 hover:scale-110 overflow-hidden">
                  
                  {/* Layered Fun Shape Composition - Simplified */}
                  <div className="relative w-28 h-28 md:w-36 md:h-36 flex items-center justify-center group-hover:scale-110 transition-transform duration-700">
                    <Starburst className="absolute w-full h-full text-lime animate-spin-slow" style={{ animationDuration: '10s' }} />
                    <Starburst className="absolute w-[75%] h-[75%] text-blueRasp animate-spin-slow opacity-80" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
                  </div>
               </div>

               <div className="absolute top-0 right-0 p-4 md:p-6 bg-violet text-white rounded-2xl shadow-xl -rotate-12 animate-float">
                  <Cross className="w-6 h-6 md:w-8 md:h-8" />
               </div>
               
               <div className="absolute bottom-10 left-0 p-3 md:p-4 bg-sunny text-night rounded-full shadow-xl rotate-12 animate-float-reverse">
                  <Starburst className="w-4 h-4 md:w-6 md:h-6" />
               </div>

               <div className="absolute top-20 -left-10 opacity-20 dark:opacity-40 pointer-events-none">
                  <GridDots className="w-20 h-20 md:w-24 md:h-24 text-blueRasp" />
               </div>

               <div className="absolute -bottom-10 right-0 opacity-20 dark:opacity-40 pointer-events-none">
                  <WavyLine className="w-32 md:w-40 text-lime" />
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ticker - Persistent scroll */}
      <div className="absolute bottom-0 left-0 w-full bg-night/5 dark:bg-white/5 py-4 overflow-hidden border-y border-night/10 dark:border-white/10 hidden md:block">
        <div className="flex whitespace-nowrap animate-slide-infinite">
          {[1,2,3,4,5,6,7,8].map((i) => (
            <div key={i} className="flex items-center gap-8 mx-8 text-[10px] font-bold uppercase tracking-[0.4em] opacity-40">
              <Starburst className="w-3 h-3 text-sunny" /> Visual Identity
              <Flower className="w-3 h-3 text-violet" /> Print Media
              <Cross className="w-3 h-3 text-lime" /> Digital Craft
            </div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes slideUp {
          from { transform: translateY(110%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0) rotate(-180deg); }
          to { opacity: 1; transform: scale(1) rotate(0deg); }
        }
      `}} />
    </section>
  );
};
