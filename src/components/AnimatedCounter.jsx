import React, { useEffect, useRef, useState } from 'react';

export default function AnimatedCounter({ value, duration = 1200, className = '' }) {
  const [displayed, setDisplayed] = useState(0);
  const prev = useRef(0);
  const raf = useRef(null);

  useEffect(() => {
    const start = prev.current;
    const end = value;
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (end - start) * eased);
      setDisplayed(current);
      if (progress < 1) raf.current = requestAnimationFrame(animate);
      else prev.current = end;
    };

    if (raf.current) cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf.current);
  }, [value, duration]);

  return <span className={className}>{displayed.toLocaleString('fr-FR')}</span>;
}
