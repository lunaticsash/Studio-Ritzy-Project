import { HOME_DATA } from '../data/portfolioData';
import { StudioRitzyLogo } from '../components/BrandMark';
import { PillButton } from '../components/PillButton';

export function HomePage() {
  return (
    <div className="w-full bg-ritzy-cream text-ritzy-burgundy">
      {/* Top pastel blue eyebrow banner */}
      <header className="w-full bg-ritzy-blue h-[62px] sm:h-[76px] flex items-center justify-center px-12">
        <p className="font-sans text-[0.9rem] sm:text-[1.15rem] md:text-[1.35rem] tracking-[0.18em] uppercase text-ritzy-burgundy leading-none text-center">
          {HOME_DATA.eyebrow}
        </p>
      </header>

      {/* Hero Section */}
      <section className="w-full max-w-[1280px] mx-auto px-7 sm:px-12 md:px-16 lg:px-20 pt-12 sm:pt-14 md:pt-[78px] pb-14 sm:pb-20 md:pb-[150px] min-h-[calc(100svh-62px)] sm:min-h-[calc(100svh-76px)] flex flex-col justify-center text-center">
        <div className="flex flex-col items-center">
          <h1 className="m-0 leading-none">
            <StudioRitzyLogo size="hero" />
          </h1>

          <p className="mt-4 sm:mt-6 font-times italic text-black text-[1.05rem] sm:text-[1.35rem] md:text-[1.55rem] leading-snug tracking-[0.005em]">
            {HOME_DATA.tagline}
          </p>

          <p className="mt-12 sm:mt-20 md:mt-[98px] font-sans font-bold text-ritzy-burgundy text-[1rem] sm:text-[1.25rem] md:text-[1.4rem] leading-[1.34] max-w-[780px]">
            {HOME_DATA.subhead.map((line, i) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>

          <div className="mt-9 sm:mt-11 md:mt-[46px] flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-[26px] w-full sm:w-auto">
            <PillButton
              to="/projects"
              variant="pastel"
              arrow
              size="lg"
              className="w-full max-w-[280px] sm:w-auto sm:min-w-[330px] h-[54px] sm:h-[64px] text-sm sm:text-base md:text-lg"
            >
              Explore Our Work
            </PillButton>
            <PillButton
              to="/services"
              variant="outline"
              size="lg"
              className="w-full max-w-[280px] sm:w-auto sm:min-w-[232px] h-[54px] sm:h-[64px] text-sm sm:text-base md:text-lg"
            >
              Our Services
            </PillButton>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section className="w-full max-w-[1280px] mx-auto px-7 sm:px-14 md:px-20 lg:px-24 pb-14 sm:pb-20 md:pb-[90px]">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_320px] gap-10 md:gap-12 items-start">
          {/* Left column: About Me + Profile */}
          <div className="min-w-0">
            <div className="inline-block">
              <h2 className="font-serif italic font-semibold uppercase text-ritzy-burgundy text-[2rem] sm:text-[2.45rem] md:text-[2.7rem] leading-none tracking-[0.01em]">
                {HOME_DATA.aboutHeading}
              </h2>
              <div className="mt-2.5 h-[8px] w-[170px] sm:w-[206px] bg-ritzy-blue" />
            </div>

            <h3 className="mt-9 sm:mt-12 font-display font-bold italic uppercase text-black text-[1.12rem] sm:text-[1.32rem] tracking-[0.02em]">
              {HOME_DATA.profileLabel}
            </h3>

            <div className="mt-5 sm:mt-6 space-y-5 font-sans text-ritzy-burgundy text-[1rem] sm:text-[1.18rem] md:text-[1.28rem] leading-[1.5]">
              {HOME_DATA.profileParagraphs.map((para, idx) => (
                <p key={idx} className="whitespace-pre-line max-w-[700px]">
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* Right column: Arched Portrait */}
          <div className="flex justify-center md:justify-end md:mt-[-10px]">
            <div className="w-[245px] sm:w-[290px] md:w-[320px] h-[335px] sm:h-[395px] md:h-[440px] bg-ritzy-blue p-[9px] arch-portrait shrink-0">
              <div className="w-full h-full arch-portrait overflow-hidden bg-ritzy-cream">
                <img
                  src={HOME_DATA.portraitSrc}
                  alt={HOME_DATA.portraitAlt}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Education spans full container width matching reference */}
        <div className="mt-10 md:mt-[36px]">
          <h3 className="font-display font-bold italic uppercase text-black text-[1.12rem] sm:text-[1.32rem] tracking-[0.02em]">
            {HOME_DATA.educationLabel}
          </h3>
          <ul className="mt-5 space-y-1.5 font-sans text-ritzy-burgundy text-[1rem] sm:text-[1.15rem] md:text-[1.28rem] leading-[1.45] list-disc pl-7 sm:pl-9">
            {HOME_DATA.education.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
