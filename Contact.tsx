
import React, { useState } from 'react';
// Add missing Flower import
import { Starburst, Cross, Flower } from '../constants';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    // Simulate API call
    setTimeout(() => {
      setFormState('sent');
      setTimeout(() => setFormState('idle'), 5000);
    }, 1500);
  };

  return (
    <footer id="contact" className="relative bg-night text-white pt-32 pb-12 px-6 md:px-12 overflow-hidden border-t border-white/5">
      {/* Background Ornaments - Vibrant Accents */}
      <Starburst className="absolute -top-10 -left-10 w-64 h-64 text-lime/10 animate-spin-slow blur-sm" />
      <div className="absolute top-[20%] right-[10%] w-[30vw] h-[30vw] bg-blueRasp/20 rounded-full blur-[120px] pointer-events-none" />
      <Cross className="absolute top-1/2 right-[5%] w-16 h-16 text-sunny/40 animate-bounce" style={{ animationDuration: '3s' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Left Side: Editorial Text & Links */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h2 className="text-7xl md:text-9xl font-serif font-bold tracking-tighter mb-10 leading-[0.85]">
                Let's craft <br />
                <span className="text-lime italic relative inline-block">
                  magic
                  <span className="absolute bottom-4 left-0 w-full h-1 bg-lime/40 blur-sm"></span>
                </span> <br />
                together.
              </h2>
              <p className="text-lg md:text-2xl opacity-70 font-sans max-w-sm leading-relaxed mb-16 font-light">
                Whether it's a dreamy project or a disciplined design system, I'm always open to new stories.
              </p>
            </div>

            <div className="space-y-12">
              <div className="flex flex-col gap-3 group">
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-sunny">Direct Line</span>
                <a 
                  href="mailto:vaibhavi.goplani07@gmail.com" 
                  className="text-2xl md:text-4xl font-serif font-bold group-hover:text-sunny transition-all border-b border-white/10 hover:border-sunny pb-2 inline-block w-fit"
                >
                  vaibhavi.goplani07@gmail.com
                </a>
              </div>

              <div className="grid grid-cols-2 gap-12 font-sans font-bold uppercase tracking-[0.3em] text-[10px]">
                <div className="flex flex-col gap-5">
                  <span className="text-violet opacity-60">Social Channels</span>
                  <a href="https://www.instagram.com/vaibhavig_07?igsh=bDVyYXlrMndpcWhq" className="hover:text-violet transition-colors flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-violet rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    Instagram
                  </a>
                  <a href="https://www.linkedin.com/in/vaibhavi-goplani-b46624366?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BUvO08rzrQuqGJoqtIkAaFg%3D%3D" className="hover:text-violet transition-colors flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-violet rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    LinkedIn
                  </a>
                
                </div>
              
              </div>
            </div>
          </div>

          {/* Right Side: Message Form */}
          <div className="lg:col-span-7 bg-white/[0.03] backdrop-blur-xl p-8 md:p-16 rounded-[3rem] border border-white/10 shadow-2xl relative ring-1 ring-white/5">
            <div className="absolute -top-6 -right-6 w-16 h-16 bg-violet rounded-full flex items-center justify-center animate-bounce shadow-[0_0_30px_rgba(232,160,255,0.4)] z-20">
              <Starburst className="w-8 h-8 text-night" />
            </div>

            <h3 className="text-4xl font-serif font-bold mb-10 tracking-tight">Drop a message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-3">
                  <label htmlFor="name" className="text-[10px] uppercase tracking-widest font-bold text-lime/70 ml-1">Your Name</label>
                  <input 
                    required
                    type="text" 
                    id="name"
                    placeholder="Jane Doe"
                    className="bg-white/[0.05] border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-lime/50 transition-all placeholder:opacity-20 text-lg"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <label htmlFor="email" className="text-[10px] uppercase tracking-widest font-bold text-sunny/70 ml-1">Email Address</label>
                  <input 
                    required
                    type="email" 
                    id="email"
                    placeholder="jane@example.com"
                    className="bg-white/[0.05] border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-sunny/50 transition-all placeholder:opacity-20 text-lg"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <label htmlFor="subject" className="text-[10px] uppercase tracking-widest font-bold text-violet/70 ml-1">Subject of interest</label>
                <input 
                  type="text" 
                  id="subject"
                  placeholder="Collaborating on a project"
                  className="bg-white/[0.05] border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-violet/50 transition-all placeholder:opacity-20 text-lg"
                />
              </div>

              <div className="flex flex-col gap-3">
                <label htmlFor="message" className="text-[10px] uppercase tracking-widest font-bold text-lime/70 ml-1">Your Story</label>
                <textarea 
                  required
                  id="message"
                  rows={5}
                  placeholder="How can we bring ideas to life?"
                  className="bg-white/[0.05] border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-lime/50 transition-all resize-none placeholder:opacity-20 text-lg leading-relaxed"
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={formState !== 'idle'}
                className={`w-full py-6 rounded-2xl font-bold uppercase tracking-[0.3em] text-xs transition-all flex items-center justify-center gap-4 group ${
                  formState === 'sent' 
                  ? 'bg-lime text-night shadow-[0_0_30px_rgba(208,255,164,0.4)]' 
                  : 'bg-sunny text-night hover:bg-white hover:scale-[1.01] active:scale-[0.99] shadow-xl'
                }`}
              >
                {formState === 'idle' && (
                  <>
                    Send Message
                    <div className="w-8 h-8 rounded-full bg-night/10 flex items-center justify-center group-hover:rotate-12 transition-transform">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                    </div>
                  </>
                )}
                {formState === 'sending' && <span className="animate-pulse flex items-center gap-2"><div className="w-2 h-2 bg-night rounded-full animate-bounce"></div>Whispering to the winds...</span>}
                {formState === 'sent' && (
                  <>
                    Sent Successfully
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Legal/Copyright Footer */}
        <div className="mt-40 pt-16 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8 text-[11px] uppercase tracking-[0.4em] opacity-30 font-bold">
          <div className="flex items-center gap-6">
            <span>© 2026 Vaibhavi Goplani</span>
            <div className="w-1.5 h-1.5 bg-lime rounded-full blur-[1px]"></div>
            <span>Communication Designer</span>
          </div>
          <div className="flex gap-10">
            <span className="hover:opacity-100 hover:text-sunny transition-all cursor-help">Designed with Soul</span>
            <span className="hover:opacity-100 hover:text-violet transition-all cursor-help">Built with Intention</span>
          </div>
        </div>
      </div>
      
      {/* Footer Decoration */}
      <Starburst className="absolute -bottom-24 -right-24 w-96 h-96 text-sunny/5 animate-spin-slow blur-md" />
      <Flower className="absolute bottom-[10%] left-[-5%] w-48 h-48 text-violet/5 animate-float opacity-30" />
    </footer>
  );
};
