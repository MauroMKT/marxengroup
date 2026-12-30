import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';

// Starlink-style full-screen page opener: image, copy bottom-left, optional buttons.
export const PageHero = ({ image, eyebrow, title, accent, subtitle, actions = [], meta, back, testid = 'page-hero', tall = true, small = false }) => (
  <section className={`relative ${tall ? 'min-h-[100svh]' : 'min-h-[78svh]'} flex items-end overflow-hidden pt-32 pb-16 sm:pb-24`} data-testid={testid}>
    <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover page-hero-img" />
    <div className="absolute inset-0 hero-shade" />
    <div className="relative z-[1] container-prose w-full">
      <div className="max-w-4xl">
        {back}
        {eyebrow && <Reveal><p className="sl-eyebrow">{eyebrow}</p></Reveal>}
        <Reveal delay={120}>
          <h1 className={`sl-hero mt-4 ${small ? 'sl-hero-sm' : ''}`} data-testid={`${testid}-title`}>
            {title} {accent && <span className="font-display normal-case italic text-chrome-shimmer">{accent}</span>}
          </h1>
        </Reveal>
        {subtitle && <Reveal delay={240}><p className="mt-6 text-chrome-100 text-base sm:text-lg leading-relaxed max-w-2xl">{subtitle}</p></Reveal>}
        {meta && <Reveal delay={300}>{meta}</Reveal>}
        {actions.length > 0 && (
          <Reveal delay={360} className="mt-8 flex flex-col sm:flex-row gap-3">
            {actions.map((a, i) => (
              a.href
                ? <a key={a.label} href={a.href} className={`${i ? 'btn-secondary' : 'btn-primary'} sl-btn`} data-testid={`${testid}-action-${i}`}>{a.label}</a>
                : <Link key={a.label} to={a.to} className={`${i ? 'btn-secondary' : 'btn-primary'} sl-btn`} data-testid={`${testid}-action-${i}`}>{a.label}</Link>
            ))}
          </Reveal>
        )}
      </div>
    </div>
  </section>
);
