import React from 'react';

// Marquee that scrolls cities/countries
export default function Marquee({ items }) {
  // Duplicate the items for seamless loop
  const all = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-white/10 py-7 bg-navy-900">
      <div className="marquee">
        {all.map((it, i) => (
          <span
            key={i}
            className="font-display italic text-2xl md:text-3xl text-chrome-100 inline-flex items-center gap-6"
          >
            {it}
            <span className="text-chrome-200 text-xs not-italic tracking-[0.4em] font-sans">★</span>
          </span>
        ))}
      </div>
    </div>
  );
}
