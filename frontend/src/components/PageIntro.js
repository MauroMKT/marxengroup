import React from 'react';
import Reveal from './Reveal';

export const PageIntro = ({ eyebrow, title, subtitle, children }) => (
  <section className="container-prose">
    <Reveal>
      <span className="eyebrow">{eyebrow}</span>
    </Reveal>
    <Reveal delay={100}>
      <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white mt-6 sm:mt-8 leading-[1.05] max-w-4xl tracking-tight">
        {title}
      </h1>
    </Reveal>
    {subtitle && (
      <Reveal delay={200}>
        <p className="mt-6 sm:mt-8 max-w-2xl text-chrome-100 text-base sm:text-lg md:text-xl leading-relaxed">{subtitle}</p>
      </Reveal>
    )}
    {children}
  </section>
);
