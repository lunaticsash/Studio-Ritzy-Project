import { useEffect, useState } from 'react';
import { StudioRitzyLogo } from './BrandMark';

const SHOW_MS = 2600;
const FADE_MS = 500;
const KEY = 'ritzy-loader-seen';

function alreadySeen() {
  try {
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

export function LoadingScreen() {
  const [phase, setPhase] = useState(() => (alreadySeen() ? 'done' : 'show'));

  useEffect(() => {
    if (phase === 'done') return undefined;
    const timer = setTimeout(
      () => {
        if (phase === 'show') return setPhase('fade');
        try {
          sessionStorage.setItem(KEY, '1');
        } catch {
          // storage blocked: the loader just shows again next time
        }
        setPhase('done');
      },
      phase === 'show' ? SHOW_MS : FADE_MS
    );
    return () => clearTimeout(timer);
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      role="status"
      aria-label="Loading Studio Ritzy"
      onClick={() => setPhase('fade')}
      className={`fixed inset-0 z-[60] flex flex-col items-center justify-center gap-5 bg-ritzy-cream px-6 text-center cursor-pointer transition-opacity duration-500 ${
        phase === 'fade' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <style>{`
        .rl-write { animation: rl-write 1.5s ease-in-out both; }
        .rl-heart { animation: rl-beat 0.9s ease-in-out infinite; }
        .rl-note  { animation: rl-rise 0.7s ease-out 1.2s both; }
        @keyframes rl-write { from { clip-path: inset(-30% 100% -30% -10%); } to { clip-path: inset(-30% -10% -30% -10%); } }
        @keyframes rl-beat  { 50% { transform: scale(1.25); } }
        @keyframes rl-rise  { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) {
          .rl-write, .rl-heart, .rl-note { animation: none; }
        }
      `}</style>

      <div className="rl-write">
        <StudioRitzyLogo size="footer" />
      </div>

      <svg viewBox="0 0 24 22" className="rl-heart w-9 h-9" aria-hidden="true">
        <path
          d="M12 21S2 14.5 2 7.8C2 4.6 4.4 2 7.4 2c2 0 3.700 1.100 4.600 2.800C12.900 3.100 14.600 2 16.600 2 19.600 2 22 4.600 22 7.800 22 14.500 12 21 12 21Z"
          fill="#AC2B55"
        />
      </svg>

      <p className="rl-note font-times italic text-ritzy-burgundy text-[1.3rem] sm:text-[1.6rem]">
        Making something pretty for you…
      </p>
    </div>
  );
}