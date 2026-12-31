import { useLayoutEffect } from 'react';
import './reveal.css';

const SELECTOR = 'main :is(h1, h2, h3, p, li, img, video, article)';

// Fades page content up as it scrolls into view
export function useScrollReveal(pathname, enabled = true) {
  useLayoutEffect(() => {
    if (!enabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const items = [];
    const timers = [];

    const observer = new IntersectionObserver((entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach(({ target }, i) => {
          observer.unobserve(target);
          const delay = Math.min(i * 90, 450);
          target.style.transitionDelay = `${delay}ms`;
          target.dataset.reveal = 'in';
          // Clean up afterwards so hover effects behave as before
          timers.push(
            setTimeout(() => {
              delete target.dataset.reveal;
              target.style.transitionDelay = '';
            }, delay + 800)
          );
        });
    });

    document.querySelectorAll(SELECTOR).forEach((el) => {
      // Skip children of animated blocks and elements already positioned with translate
      if (el.parentElement.closest('[data-reveal]')) return;
      if (getComputedStyle(el).translate !== 'none') return;
      el.dataset.reveal = 'hidden';
      items.push(el);
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
      items.forEach((el) => {
        delete el.dataset.reveal;
        el.style.transitionDelay = '';
      });
    };
  }, [pathname, enabled]);
}