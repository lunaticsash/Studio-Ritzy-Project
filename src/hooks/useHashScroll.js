import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const STOP_EVENTS = ['wheel', 'touchstart', 'pointerdown', 'keydown'];

// Scrolls to the element named in the URL hash, and re-aligns while
// images or video above it are still loading and shifting the layout.
export function useHashScroll() {
  const { hash, key } = useLocation();

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (!target) return undefined;

    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';
    let frame;
    let lastTop;

    const align = () => {
      cancelAnimationFrame(frame);
      // Deferred so it runs after any global "scroll to top on route change"
      frame = requestAnimationFrame(() => {
        const top = Math.round(target.getBoundingClientRect().top + window.scrollY);
        if (top === lastTop) return;
        lastTop = top;
        target.scrollIntoView({ behavior, block: 'start' });
      });
    };

    const observer = new ResizeObserver(align);
    observer.observe(document.getElementById('root') ?? document.body);

    // Stop re-aligning once the visitor takes over, or after 4 seconds
    const stop = () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      STOP_EVENTS.forEach((e) => window.removeEventListener(e, stop));
    };
    const timer = setTimeout(stop, 4000);
    STOP_EVENTS.forEach((e) => window.addEventListener(e, stop, { passive: true }));

    return stop;
  }, [hash, key]);
}