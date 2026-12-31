import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import './Effects.css';

export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-5 right-4 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-ritzy-blue border border-ritzy-burgundy text-ritzy-burgundy transition-all duration-300 hover:-translate-y-1 ${
        show ? 'opacity-100' : 'opacity-0 invisible translate-y-3'
      }`}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}