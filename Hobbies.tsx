
import React from 'react';
import { SectionHeader } from './SectionHeader';

const GALLERY_IMAGES = [
  'https://i.ibb.co/PvpzgVnm/Whats-App-Image-2026-02-06-at-12-51-42-PM.jpg',
  'https://i.ibb.co/rKm8f5rm/Whats-App-Image-2026-02-06-at-12-52-37-PM.jpg',
  'https://i.ibb.co/5CYw00H/Whats-App-Image-2026-02-06-at-12-52-36-PM.jpg',
  'https://i.ibb.co/4g7tMKKk/Whats-App-Image-2026-02-06-at-12-52-37-PM-1.jpg',
];

export const Hobbies: React.FC = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-sunny/10 dark:bg-[#000048] overflow-hidden transition-colors duration-1000">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 grid grid-cols-2 gap-4">
            {GALLERY_IMAGES.map((src, i) => (
              <div 
                key={i} 
                className={`overflow-hidden rounded-xl shadow-lg transition-transform hover:scale-95 duration-500 ${
                  i === 1 ? 'translate-y-12' : i === 2 ? '-translate-y-8' : ''
                }`}
              >
                <img src={src} alt="Hobby" className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-700" />
              </div>
            ))}
          </div>
          
          <div className="order-1 lg:order-2">
            <SectionHeader title="Beyond the Screen" />
            <div className="space-y-6 text-xl font-serif leading-relaxed italic opacity-80">
              <p>
                "When I'm not adjusting grids, you'll find me documenting my life
                through my phone or my journals or lost in a book."
              </p>
              <div className="space-y-4 pt-8">
                <div className="flex items-center gap-4">
                  <span className="w-12 h-1 bg-violet rounded-full" />
                  <span className="font-sans text-sm font-bold uppercase tracking-widest">Traveling</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="w-12 h-1 bg-lime rounded-full" />
                  <span className="font-sans text-sm font-bold uppercase tracking-widest">Journaling</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="w-12 h-1 bg-blueRasp rounded-full" />
                  <span className="font-sans text-sm font-bold uppercase tracking-widest">Photography</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
