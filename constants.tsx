
import React from 'react';
import { Project, Skill } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'The Pixel Narrative',
    category: 'Typography • Print Design',
    description: 'A visual tribute to Susan Kare’s pioneering iconographies. This project explores the transition from functional 8-bit symbols to a cultural lexicon, rendered through high-impact editorial print layouts.',
    image: 'https://i.ibb.co/1YjcZz5d/Screenshot-249.png',
    tags: ['Iconography', 'Typography', 'Print Design']
  },
  {
    id: '2',
    title: 'Heritage Packaging',
    category: 'Branding • Packaging',
    description: 'A contemporary rebranding of Clive Road’s Jaipur Tea Blend. The design bridges the vibrant bazaar culture of India with sophisticated typographic structures and rich material palettes.',
    image: 'https://i.ibb.co/XZbxLCts/Gemini-Generated-Image-omc252omc252omc2.png',
    tags: ['Packaging', 'Branding', 'Visual Identity']
  },
  {
    id: '3',
    title: 'Indigo by Satyajit Ray',
    category: 'Editorial • Illustration',
    description: 'A delicate interplay of text and hand-drawn illustration inspired by Satyajit Ray’s "Indigo". This editorial layout documents the atmospheric and haunting history of colonial-era structures through a multi-column narrative.',
    image: 'https://i.ibb.co/hFC6Wwgv/Untitled-design.png',
    tags: ['Layout', 'Illustration', 'Editorial Design']
  }
];

export const EDUCATION = [
  {
    institution: "Unitedworld Institute of Design",
    degree: "B.Des in Communication Design",
    duration: "2021 — 2025",
    description: "Specializing in visual storytelling, branding, and experimental motion graphics. Exploring the intersection of digital craft and strategic design thinking."
  },
  {
    institution: "Podar International School",
    degree: "Higher Secondary Education",
    duration: "2019 — 2021",
    description: "Where the initial spark for design was ignited. Focused on the fundamentals of visual arts and developing a disciplined approach to creative observation."
  }
];

export const SKILLS: Skill[] = [
  {
    title: 'Branding',
    items: ['Visual Identity', 'Brand Strategy', 'Logo Systems'],
    icon: '✸'
  },
  {
    title: 'Typography',
    items: ['Type Design', 'Kinetic Motion', 'Layout Systems'],
    icon: '✦'
  },
  {
    title: 'Print Media',
    items: ['Editorial Design', 'Material Study', 'Bookmaking'],
    icon: '✿'
  },
  {
    title: 'Digital',
    items: ['Creative Coding', 'Web Design', 'UI/UX Prototypes'],
    icon: '❖'
  }
];

// Updated Starburst to match the user's provided 8-pointed star image
export const Starburst = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 100 100" className={className} style={style} fill="currentColor">
    <path d="M50 0 L53 40 L85 15 L58 46 L100 50 L58 54 L85 85 L53 60 L50 100 L47 60 L15 85 L42 54 L0 50 L42 46 L15 15 L47 40 Z" />
  </svg>
);

export const Flower = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 100 100" className={className} style={style} fill="currentColor">
    <path d="M50 0C60 25 100 10 100 50C100 90 60 75 50 100C40 75 0 90 0 50C0 10 40 25 50 0Z" />
  </svg>
);

export const Cross = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 100 100" className={className} style={style} fill="currentColor">
    <rect x="40" y="0" width="20" height="100" />
    <rect x="0" y="40" width="100" height="20" />
  </svg>
);

export const WavyLine = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 200 20" className={className} style={style} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M0 10 Q25 0 50 10 T100 10 T150 10 T200 10" />
  </svg>
);

export const GridDots = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 100 100" className={className} style={style} fill="currentColor">
    <circle cx="10" cy="10" r="2" /><circle cx="30" cy="10" r="2" /><circle cx="50" cy="10" r="2" /><circle cx="70" cy="10" r="2" /><circle cx="90" cy="10" r="2" />
    <circle cx="10" cy="30" r="2" /><circle cx="30" cy="30" r="2" /><circle cx="50" cy="30" r="2" /><circle cx="70" cy="30" r="2" /><circle cx="90" cy="30" r="2" />
    <circle cx="10" cy="50" r="2" /><circle cx="30" cy="50" r="2" /><circle cx="50" cy="50" r="2" /><circle cx="70" cy="50" r="2" /><circle cx="90" cy="50" r="2" />
    <circle cx="10" cy="70" r="2" /><circle cx="30" cy="70" r="2" /><circle cx="50" cy="70" r="2" /><circle cx="70" cy="70" r="2" /><circle cx="90" cy="70" r="2" />
    <circle cx="10" cy="90" r="2" /><circle cx="30" cy="90" r="2" /><circle cx="50" cy="90" r="2" /><circle cx="70" cy="90" r="2" /><circle cx="90" cy="90" r="2" />
  </svg>
);
