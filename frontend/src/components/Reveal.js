import React from 'react';

// Simple reveal: visible by default with optional staggered fade-in
export default function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const ref = React.useRef(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const id = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(id);
  }, [delay]);

  return (
    <Tag
      ref={ref}
      className={`fade-on-scroll ${visible ? 'visible' : ''} ${className}`}
    >
      {children}
    </Tag>
  );
}
