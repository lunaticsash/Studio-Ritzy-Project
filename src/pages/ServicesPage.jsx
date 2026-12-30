import { SERVICES_DATA } from '../data/portfolioData';
import { OurServicesHeading } from '../components/BrandMark';
import { InstagramOutlineIcon, LaptopOutlineIcon } from '../components/Icons';
import { PillButton } from '../components/PillButton';

const PILL_TARGETS = [
  [/carousel/i, 'posts-carousels'],
  [/campaign/i, 'campaign-designs'],
  [/reel/i, 'reels'],
  [/stor(y|ies)/i, 'stories'],
  [/presentation|ppt/i, 'presentations'],
  [/word|document/i, 'documents-reports'],
  [/portfolio/i, 'portfolios'],
  [/cv|resume/i, 'resume-cv'],
];

function getProjectLink(label) {
  const match = PILL_TARGETS.find(([pattern]) => pattern.test(label));
  return match ? `/projects#${match[1]}` : '/projects';
}

export function ServicesPage() {
  return (
    <section className="w-full min-h-[calc(100vh-64px)] bg-ritzy-cream flex flex-col justify-center py-14 sm:py-16 md:py-[80px] px-5 sm:px-9">
      <div className="w-full max-w-[1288px] mx-auto">
        {/* Heading Block */}
        <header className="text-center flex flex-col items-center">
          <OurServicesHeading />

          {/* Rule Divider */}
          <div className="mt-5 sm:mt-6 flex items-center justify-center gap-3 sm:gap-5 w-full max-w-[660px]">
            <span className="h-[2.5px] sm:h-[3px] flex-1 max-w-[114px] bg-black" />
            <p className="font-sans text-[0.95rem] sm:text-[1.52rem] md:text-[1.72rem] tracking-[0.14em] sm:tracking-[0.16em] uppercase text-ritzy-burgundy whitespace-nowrap">
              {SERVICES_DATA.eyebrow}
            </p>
            <span className="h-[2.5px] sm:h-[3px] flex-1 max-w-[114px] bg-black" />
          </div>

          <p className="mt-5 sm:mt-6 font-sans font-bold text-ritzy-burgundy text-[1.2rem] sm:text-[1.6rem] md:text-[1.8rem] leading-[1.35] max-w-[920px]">
            {SERVICES_DATA.subhead}
          </p>
        </header>

        {/* Two Service Cards */}
        <div className="mt-10 sm:mt-12 md:mt-[42px] grid grid-cols-1 lg:grid-cols-2 gap-7 sm:gap-9 lg:gap-[40px]">
          {SERVICES_DATA.cards.map((card) => (
            <article
              key={card.id}
              className="bg-ritzy-cream border-[3.5px] border-ritzy-border px-6 sm:px-9 py-7 sm:py-8 flex flex-col justify-between min-h-[360px] sm:min-h-[432px]"
            >
              <div>
                {/* Icon + Title Row */}
                <div className="flex items-center gap-4 sm:gap-5">
                  <div className="shrink-0 flex items-center justify-center">
                    {card.icon === 'instagram' ? (
                      <InstagramOutlineIcon className="w-12 h-12 sm:w-[60px] sm:h-[60px]" />
                    ) : (
                      <LaptopOutlineIcon className="w-14 h-12 sm:w-[74px] sm:h-[58px]" />
                    )}
                  </div>
                  <h2 className="font-display font-bold text-black text-[1.18rem] sm:text-[1.42rem] xl:text-[1.55rem] leading-[1.2] xl:whitespace-nowrap">
                    {card.title}
                  </h2>
                </div>

                {/* Description aligned under title on desktop */}
                <p
                  className={`mt-5 sm:mt-6 font-sans text-ritzy-burgundy text-[1.12rem] sm:text-[1.45rem] md:text-[1.58rem] leading-[1.36] whitespace-pre-line ${
                    card.icon === 'instagram' ? 'sm:pl-[80px]' : 'sm:pl-[94px]'
                  }`}
                >
                  {card.description}
                </p>
              </div>

              {/* Service Pills */}
              <div className="mt-8 sm:mt-10 flex flex-wrap gap-3 sm:gap-3.5 items-center">
                {card.pills.map((pill) => (
                  <PillButton
                    key={pill}
                    variant="outline"
                    to={getProjectLink(pill)}
                    className="!border-[2.5px] !px-5 sm:!px-7 !py-3 sm:!py-[18px] !text-[1rem] sm:!text-[1.3rem] md:!text-[1.4rem]"
                  >
                    {pill}
                  </PillButton>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
