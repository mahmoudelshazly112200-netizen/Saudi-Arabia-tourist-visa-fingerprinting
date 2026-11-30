import React, { useEffect, useRef, useState } from 'react';

interface NashkaRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

/**
 * NashkaReveal
 * Lightweight compositor-only architectural entrance transition (opacity + transform only).
 * Starts at subtle non-blocking visibility (0.94) so copy & CTAs stay legible immediately,
 * uses IntersectionObserver cleanly, and respects prefers-reduced-motion via CSS & matchMedia.
 */
export function NashkaReveal({
  children,
  className = '',
  delay = 0,
  yOffset = 14,
}: NashkaRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={
        revealed
          ? {
              opacity: 1,
              transform: 'translate3d(0, 0, 0)',
              transitionProperty: 'opacity, transform',
              transitionDuration: '360ms',
              transitionDelay: `${Math.round(delay * 1000)}ms`,
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }
          : {
              opacity: 0.94,
              transform: `translate3d(0, ${yOffset}px, 0)`,
              transitionProperty: 'opacity, transform',
              transitionDuration: '360ms',
              transitionDelay: `${Math.round(delay * 1000)}ms`,
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }
      }
      className={className}
    >
      {children}
    </div>
  );
}
