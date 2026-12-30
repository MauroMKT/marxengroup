import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal, { useInView } from '../ScrollReveal';

const Btn = ({ to, label, primary, testid }) => {
  const cls = primary ? 'btn-primary' : 'btn-secondary';
  return <Link to={to} className={`${cls} sl-btn`} data-testid={testid}>{label}</Link>;
};

// Starlink-style full-screen section: image, copy bottom-left, two buttons.
export const Scene = ({ image, eyebrow, title, body, primary, secondary, testid, children, dim = false }) => {
  const [ref, inView] = useInView(0.25);
  return (
    <section ref={ref} className={`scene ${inView ? 'scene-in' : ''}`} data-testid={testid}>
      {image && (
        <div className="absolute inset-0 overflow-hidden">
          <img src={image} alt="" loading="lazy" className="scene-img" />
          <div className={`absolute inset-0 ${dim ? 'bg-navy-950/70' : 'scene-shade'}`} />
        </div>
      )}
      <div className="relative container-prose w-full">
        <div className="max-w-2xl">
          {eyebrow && <ScrollReveal><p className="sl-eyebrow">{eyebrow}</p></ScrollReveal>}
          <ScrollReveal delay={100}><h2 className="scene-title mt-3">{title}</h2></ScrollReveal>
          {body && <ScrollReveal delay={200}><p className="mt-5 text-chrome-100 text-base sm:text-lg leading-relaxed max-w-xl">{body}</p></ScrollReveal>}
          {(primary || secondary) && (
            <ScrollReveal delay={300} className="mt-8 flex flex-col sm:flex-row gap-3">
              {primary && <Btn {...primary} primary testid={`${testid}-primary`} />}
              {secondary && <Btn {...secondary} testid={`${testid}-secondary`} />}
            </ScrollReveal>
          )}
          {children}
        </div>
      </div>
    </section>
  );
};
