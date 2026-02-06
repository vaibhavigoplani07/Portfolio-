import React, { useEffect, useState } from 'react';
import { Starburst } from '../constants';

interface Props {
  onComplete: () => void;
}

export const Preloader: React.FC<Props> = ({ onComplete }) => {
  const [isZooming, setIsZooming] = useState(false);
  const [shouldExit, setShouldExit] = useState(false);

  useEffect(() => {
    const zoomStart = setTimeout(() => {
      setIsZooming(true);
    }, 800);

    const timer = setTimeout(() => {
      setShouldExit(true);
      setTimeout(onComplete, 600);
    }, 2000);

    return () => {
      clearTimeout(zoomStart);
      clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center bg-night transition-opacity duration-700 ${shouldExit ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 animate-pulse-slow">
            <Starburst className="text-sunny" />
        </div>
        <div className="absolute bottom-1/4 right-1/3 w-48 h-48 animate-pulse-slow" style={{ animationDelay: '1s' }}>
            <Starburst className="text-violet" />
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center">
        <div className={`transition-all duration-[1200ms] star-expander ${isZooming ? 'scale-[100] opacity-0' : 'scale-100 opacity-100'}`}>
           <Starburst className="w-32 h-32 text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.8)]" />
        </div>
      </div>

      <div className={`absolute inset-0 bg-white pointer-events-none mix-blend-screen transition-opacity duration-500 ${isZooming ? 'opacity-100' : 'opacity-0'}`}>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
            animation: fadeIn 0.5s ease-out both;
        }
        .star-expander {
            transition-timing-function: cubic-bezier(0.7, 0, 0.3, 1);
        }
      `}} />
    </div>
  );
};