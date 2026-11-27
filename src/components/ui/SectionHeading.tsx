import React from 'react';

interface SectionHeadingProps {
  index: string;
  kicker: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: 'left' | 'center';
  id?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  kicker,
  title,
  description,
  align = 'left',
  id,
}) => (
  <header
    data-reveal
    className={`mb-12 md:mb-16 max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}
  >
    <p
      className={`flex items-center gap-3 md:gap-4 text-lg md:text-xl font-mono text-ink-light ${
        align === 'center' ? 'justify-center' : ''
      }`}
    >
      <span className="text-blueprint font-semibold">{index}</span>
      <span className="h-0.5 w-10 md:w-12 bg-ink/20" aria-hidden="true" />
      <span className="font-handwriting text-4xl md:text-5xl font-bold leading-none text-blueprint">{kicker}</span>
    </p>
    <h2
      id={id}
      className="mt-4 font-sketch text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink leading-[1.1] text-balance"
    >
      {title}
    </h2>
    {description && (
      <p className="mt-4 text-base md:text-lg text-ink-faded leading-relaxed text-pretty">{description}</p>
    )}
  </header>
);
