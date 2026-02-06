
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Process } from './components/Process';
import { Hobbies } from './components/Hobbies';
import { Contact } from './components/Contact';
import { Preloader } from './components/Preloader';
import { Theme } from './types';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(Theme.LIGHT);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Sync with HTML class for Tailwind's dark: mode
    if (theme === Theme.DARK) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === Theme.LIGHT ? Theme.DARK : Theme.LIGHT);
  };

  const handleAnimationComplete = () => {
    setIsLoaded(true);
  };

  return (
    <div className="relative min-h-screen">
      {!isLoaded && <Preloader onComplete={handleAnimationComplete} />}
      
      <div className={`transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        
        <main>
          <Hero />
          <About />
          <Education />
          <Skills />
          <Projects />
          <Process />
          <Hobbies />
          <Contact />
        </main>

        {/* Cursor interaction */}
        <div className="fixed inset-0 pointer-events-none z-[100] hidden md:block">
          <style dangerouslySetInnerHTML={{ __html: `
            .custom-cursor {
              width: 20px;
              height: 20px;
              border: 2px solid #006EE9;
              border-radius: 50%;
              position: fixed;
              pointer-events: none;
              transition: transform 0.1s ease, background 0.3s ease;
              z-index: 9999;
            }
            a:hover ~ .custom-cursor, button:hover ~ .custom-cursor {
              transform: scale(3);
              background: rgba(131, 231, 255, 0.2);
            }
          `}} />
        </div>
      </div>
    </div>
  );
};

export default App;
