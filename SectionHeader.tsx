
import React from 'react';

interface Props {
  title: string;
  subtitle?: string;
}

export const SectionHeader: React.FC<Props> = ({ title, subtitle }) => {
  return (
    <div className="mb-12 md:mb-20">
      <h2 className="text-5xl md:text-7xl font-serif font-bold tracking-tight mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg md:text-xl font-sans opacity-80 max-w-xl border-l-4 border-sunny pl-6 py-2 italic">
          {subtitle}
        </p>
      )}
    </div>
  );
};
