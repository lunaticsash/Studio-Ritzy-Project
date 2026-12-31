import { useEffect } from 'react';

// Tiny hearts that float away behind the mouse
export function CursorTrail() {
  useEffect(() => {
    const allowed =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!allowed) return undefined;

    const hearts = new Set();
    let last = 0;

    const spawn = (e) => {
      if (e.timeStamp - last < 70) return;
      last = e.timeStamp;

      const heart = document.createElement('span');
      heart.textContent = '♥';
      heart.setAttribute('aria-hidden', 'true');
      const size = 10 + Math.random() * 8;
      heart.style.cssText = `position:fixed;left:${e.clientX + 8}px;top:${e.clientY + 12}px;font-size:${size}px;color:#AC2B55;pointer-events:none;z-index:70;`;
      document.body.appendChild(heart);
      hearts.add(heart);

      const drift = Math.random() * 30 - 15;
      heart.animate(
        [
          { opacity: 0.8, transform: 'translate(0, 0) scale(1)' },
          { opacity: 0, transform: `translate(${drift}px, 30px) scale(0.4)` },
        ],
        { duration: 800, easing: 'ease-out' }
      ).onfinish = () => {
        heart.remove();
        hearts.delete(heart);
      };
    };

    window.addEventListener('pointermove', spawn);
    return () => {
      window.removeEventListener('pointermove', spawn);
      hearts.forEach((heart) => heart.remove());
    };
  }, []);

  return null;
}