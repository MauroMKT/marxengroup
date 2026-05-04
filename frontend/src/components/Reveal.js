import React from 'react';

// Lightweight wrapper. No animation race conditions.
// Applies a quick CSS-driven entrance via animation-delay, fully visible at end.
export default function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const style = delay
    ? { animationDelay: `${delay}ms`, animationFillMode: 'both' }
    : { animationFillMode: 'both' };
  return (
    <Tag className={`reveal-in ${className}`} style={style}>
      {children}
    </Tag>
  );
}
