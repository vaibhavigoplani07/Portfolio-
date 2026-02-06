
import React, { useState, useEffect } from 'react';
import { Theme } from '../types';

interface Props {
  theme: Theme;
  toggleTheme: () => void;
}

const Navbar: React.FC<Props> = ({ theme, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', id: 'about' },
    { name: 'Education', id: 'education' },
    { name: 'Projects', id: 'projects' },
    { name: 'Process', id: 'process' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      // Update hash without jump
      window.history.pushState(null, '', `#${id}`);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-6 md:px-12 ${
      scrolled ? 'py-4 bg-white/80 dark:bg-night/80 backdrop-blur-xl shadow-lg' : 'py-8'
    }`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex flex-col group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className="font-serif text-2xl font-bold tracking-tighter leading-none group-hover:text-blueRasp transition-colors">
            VG
          </span>
        </div>

        <div className="hidden md:flex items-center space-x-10 text-[11px] font-bold uppercase tracking-[0.25em]">
          {navLinks.map((link) => (
            <a 
              key={link.id} 
              href={`#${link.id}`} 
              onClick={(e) => handleLinkClick(e, link.id)}
              className="hover:text-blueRasp transition-all relative group py-2"
            >
              {link.name}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-sunny transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          <button 
            onClick={toggleTheme}
            className="p-3 rounded-full hover:bg-lime/20 transition-all transform hover:scale-110 active:scale-95"
            title="Toggle Theme"
          >
            {theme === Theme.LIGHT ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            )}
          </button>
        </div>
        
        {/* Mobile menu trigger / theme toggle for simplified UX */}
        <button 
          onClick={toggleTheme}
          className="md:hidden p-3 rounded-full bg-lime/10 dark:bg-white/10"
        >
          {theme === Theme.LIGHT ? '🌙' : '☀️'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
