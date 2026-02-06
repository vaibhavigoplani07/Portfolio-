
import React from 'react';
import { Starburst, Flower, Cross, WavyLine, GridDots } from '../constants';

export const FloatingShapes: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Background Gradients Blobs - Optimized for Light & Dark depth */}
      
      {/* Primary Accent Blobs - Enhanced for Dark Mode Visibility */}
      <div className="absolute top-[-5%] left-[-10%] w-[60vw] h-[60vw] bg-lime/20 dark:bg-lime/[0.07] rounded-full blur-[140px] animate-pulse-slow" />
      <div className="absolute top-[30%] right-[-15%] w-[50vw] h-[50vw] bg-sunny/20 dark:bg-sunny/[0.08] rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2.5s' }} />
      <div className="absolute bottom-[-10%] left-[5%] w-[70vw] h-[70vw] bg-violet/15 dark:bg-violet/[0.09] rounded-full blur-[200px] animate-pulse-slow" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-[50%] left-[60%] w-[40vw] h-[40vw] bg-blueRasp/10 dark:bg-blueRasp/[0.12] rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '4s' }} />

      {/* Dark Mode Specific Deep Glows - Adds the "Lab" feel */}
      <div className="hidden dark:block absolute top-[10%] right-[10%] w-[30vw] h-[30vw] bg-blueRasp/10 rounded-full blur-[150px]" />
      <div className="hidden dark:block absolute bottom-[20%] right-[40%] w-[25vw] h-[25vw] bg-violet/10 rounded-full blur-[120px]" />

      {/* Grid Textures */}
      <GridDots className="absolute top-[10%] left-[5%] w-32 h-32 text-night/5 dark:text-white/5" />
      <GridDots className="absolute bottom-[10%] right-[5%] w-48 h-48 text-night/5 dark:text-white/5 opacity-50" />

      {/* Scattered Icons - Staggered & Floating */}
      <Starburst className="absolute top-[15%] left-[12%] w-16 h-16 text-lime animate-float opacity-80 dark:opacity-40" style={{ animationDuration: '7s' }} />
      <Starburst className="absolute top-[10%] left-[82%] w-20 h-20 text-sunny animate-float-reverse opacity-60 dark:opacity-30" style={{ animationDuration: '11s' }} />
      <Starburst className="absolute bottom-[20%] left-[50%] w-14 h-14 text-violet/40 animate-float" style={{ animationDelay: '2s' }} />
      
      <Flower className="absolute top-[48%] left-[4%] w-28 h-28 text-violet animate-float opacity-70 dark:opacity-30" style={{ animationDelay: '0.8s', animationDuration: '9s' }} />
      <Flower className="absolute top-[25%] right-[10%] w-24 h-24 text-blueRasp animate-float-reverse opacity-60 dark:opacity-40" style={{ animationDelay: '1.2s', animationDuration: '10s' }} />
      <Flower className="absolute bottom-[10%] left-[15%] w-20 h-20 text-lime/50 animate-float" style={{ animationDelay: '4s' }} />
      
      <Cross className="absolute bottom-[18%] left-[8%] w-12 h-12 text-sunny animate-spin-slow opacity-40 dark:opacity-20" />
      <Cross className="absolute top-[55%] right-[8%] w-16 h-16 text-lime animate-spin-slow opacity-60 dark:opacity-25" style={{ animationDirection: 'reverse' }} />
      
      {/* Wavy Lines as organic dividers */}
      <WavyLine className="absolute top-[40%] left-[-5%] w-[30vw] text-sunny/30 dark:text-sunny/10 -rotate-12" />
      <WavyLine className="absolute bottom-[30%] right-[-5%] w-[40vw] text-violet/30 dark:text-violet/10 rotate-12" />

      {/* Accent Rings */}
      <div className="absolute top-[20%] left-[40%] w-20 h-20 border-2 border-dashed border-lime/30 dark:border-lime/10 rounded-full animate-spin-slow" style={{ animationDuration: '20s' }} />
      <div className="absolute bottom-[40%] right-[30%] w-32 h-32 border border-violet/20 dark:border-violet/5 rounded-full animate-pulse-slow" />
    </div>
  );
};
