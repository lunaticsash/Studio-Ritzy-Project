const TIMES_CONDENSED_BASE = {
  fontFamily:
    '"Times New Roman MT Condensed", "TimesNRMTPro-Cond", "Times Condensed", "Tinos", "Times New Roman", serif',
  display: 'inline-block',
  transform: 'scaleX(0.8)',
  transformOrigin: 'left center',
  letterSpacing: '-0.015em',
};

export function StudioRitzyLogo({ size = 'hero', className = '' }) {
  const sizes = {
    hero: {
      script: 'text-[5.2rem] sm:text-[9.2rem] md:text-[11.2rem]',
      serif: 'text-[3.1rem] sm:text-[5.5rem] md:text-[6.8rem]',
      gap: 'ml-2 sm:ml-4 md:ml-5',
      sShift: 'mr-[0.01em]',
      rShift: 'mr-[0.01em]',
    },
    footer: {
      script: 'text-[3.2rem] sm:text-[4.6rem] md:text-[5.4rem]',
      serif: 'text-[1.95rem] sm:text-[2.85rem] md:text-[3.25rem]',
      gap: 'ml-1.5 sm:ml-2.5',
      sShift: 'mr-[0.01em]',
      rShift: 'mr-[0.01em]',
    },
    nav: {
      script: 'text-[2.3rem]',
      serif: 'text-[1.45rem]',
      gap: 'ml-1',
      sShift: 'mr-[0.01em]',
      rShift: 'mr-[0.01em]',
    },
  };
  const s = sizes[size] || sizes.hero;

  return (
    <span
      className={`inline-flex items-baseline justify-center leading-none text-ritzy-burgundy select-none whitespace-nowrap ${className}`}
      aria-label="Studio Ritzy"
    >
      <span
        className={`font-normal leading-[0.72] ${s.script} ${s.sShift}`}
        style={{ fontFamily: '"Imperial Script", cursive' }}
      >
        S
      </span>
      <span
        className={`font-normal ${s.serif}`}
        style={{ ...TIMES_CONDENSED_BASE, marginRight: '-0.38em' }}
      >
        tudio
      </span>
      <span
        className={`font-normal leading-[0.72] ${s.gap} ${s.script} ${s.rShift}`}
        style={{ fontFamily: '"Imperial Script", cursive' }}
      >
        R
      </span>
      <span
        className={`font-normal ${s.serif}`}
        style={{ ...TIMES_CONDENSED_BASE, marginRight: '-0.28em' }}
      >
        itzy
      </span>
    </span>
  );
}

export function OurServicesHeading({ className = '' }) {
  return (
    <h1
      className={`inline-flex items-baseline justify-center leading-none text-ritzy-burgundy select-none whitespace-nowrap ${className}`}
      aria-label="Our Services"
    >
      <span className="font-symphony font-normal leading-[0.72] text-[4.1rem] sm:text-[6.4rem] md:text-[7.4rem] mr-[0.03em]" 
      style={{ fontFamily: '"Imperial Script", cursive' }}>
        O
      </span>
      <span
        className="font-normal italic tracking-[0.02em] text-[1.9rem] sm:text-[2.9rem] md:text-[3.3rem] uppercase"
        style={{ ...TIMES_CONDENSED_BASE, marginRight: '-0.24em' }}
      >
        UR
      </span>
      <span className="font-symphony font-normal leading-[0.72] text-[4.1rem] sm:text-[6.4rem] md:text-[7.4rem] ml-2.5 sm:ml-4 mr-[0.02em]" 
      style={{ fontFamily: '"Imperial Script", cursive' }}>
        S
      </span>
      <span
        className="font-normal italic tracking-[0.02em] text-[1.9rem] sm:text-[2.9rem] md:text-[3.3rem] uppercase"
        style={{ ...TIMES_CONDENSED_BASE, marginRight: '-0.72em' }}
      >
        ERVICES
      </span>
    </h1>
  );
}

export function CalligraphicSectionHeading({ initial, rest, className = '' }) {
  return (
    <h2
      className={`leading-tight text-black min-w-0 ${className}`}
      aria-label={`${initial}${rest}`}
    >
      <span className="font-symphony font-normal leading-[0.65] text-[3.4rem] sm:text-[5rem] md:text-[10.7rem] mr-[0.02em] inline-block align-baseline" style={{ fontFamily: '"Imperial Script", cursive'}}>
        {initial}
      </span>
      <span
        className="font-normal uppercase tracking-[0.015em] text-[1.35rem] sm:text-[2.05rem] md:text-[2.45rem] align-baseline"
        style={TIMES_CONDENSED_BASE}
      >
        {rest}
      </span>
    </h2>
  );
}

export function ShowcaseArcTitle() {
  return (
    <div className="w-full flex justify-center overflow-hidden">
      <svg
        viewBox="0 0 920 128"
        className="w-full max-w-[820px] h-auto showcase-arc-svg"
        role="heading"
        aria-level="1"
        aria-label="Project Showcase"
      >
        <defs>
          <path id="showcaseArc" d="M 60,108 Q 460,26 860,108" fill="none" />
        </defs>
        <text
          fill="#AC2B55"
          fontSize="43"
          fontWeight="700"
          letterSpacing="11"
          fontFamily="'Glacial Indifference', 'Montserrat', 'Jost', sans-serif"
        >
          <textPath href="#showcaseArc" startOffset="50%" textAnchor="middle">
            PROJECT SHOWCASE
          </textPath>
        </text>
      </svg>
    </div>
  );
}
