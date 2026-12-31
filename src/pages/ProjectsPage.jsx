import { Home, Search, PlusSquare, Clapperboard, User } from "lucide-react";
import { Volume2, VolumeX } from "lucide-react";
import { useState } from "react";
import { useHashScroll } from "../hooks/useHashScroll";
import {
  ACADEMIC_DATA,
  SHOWCASE_LINKS,
  SOCIAL_PROJECTS,
} from "../data/portfolioData";
import {
  CalligraphicSectionHeading,
  ShowcaseArcTitle,
} from "../components/BrandMark";
import {
  InfoOutlineIcon,
  InstagramOutlineIcon,
  LaptopOutlineIcon,
  LayersSolidIcon,
  PaletteSolidIcon,
  ResumeBadgeIcon,
} from "../components/Icons";
import { PillButton } from "../components/PillButton";

function RomanDivider({ numeral }) {
  return (
    <div className="w-full bg-ritzy-blue h-[62px] sm:h-[76px] flex items-center justify-center">
      <span className="font-serif italic font-bold text-black text-[2rem] sm:text-[2.45rem] leading-none">
        {numeral}
      </span>
    </div>
  );
}

function LaptopMockup({ src, alt }) {
  return (
    <div className="w-full max-w-[540px] mx-auto flex flex-col items-center">
      {/* Screen lid */}
      <div className="w-[92%] bg-[#1a1a1a] rounded-t-[14px] pt-[12px] px-[10px] pb-[10px] border border-[#333333]">
        <div className="w-1.5 h-1.5 rounded-full bg-[#444444] mx-auto mb-[6px]" />
        <div className="w-full aspect-[16/9.6] bg-white overflow-hidden">
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>
      {/* Laptop base */}
      <div className="w-full h-[14px] bg-[#e5e5e3] rounded-b-[12px] border-t border-[#c9c9c7] flex justify-center items-start">
        <div className="w-[16%] h-[5px] bg-[#cfcfcd] rounded-b-[4px]" />
      </div>
    </div>
  );
}

export function ProjectsPage() {
  const { lume, maison, shop } = SOCIAL_PROJECTS;
  const { presentations, documents, resume, portfolios } = ACADEMIC_DATA;
  const [isMuted, setIsMuted] = useState(true);
  useHashScroll();

  return (
    <div className="w-full bg-ritzy-cream">
      {/* Curved Header Banner */}
      <header className="w-full bg-ritzy-lume pt-6 sm:pt-8 pb-5 sm:pb-6 px-4 flex justify-center">
        <ShowcaseArcTitle />
      </header>

      {/* Part I Banner */}
      <RomanDivider numeral="I." />

      {/* 1) Lumé Skincare */}
      <section
        className="w-full bg-ritzy-lume py-12 sm:py-16 md:py-[68px] px-5 sm:px-10 md:px-[56px]"
        id="posts-carousels"
      >
        <div className="max-w-[1280px] mx-auto">
          {/* Section Title Row */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <InstagramOutlineIcon className="w-16 h-16 sm:w-[92px] sm:h-[92px] md:w-[108px] md:h-[108px] shrink-0" />
            <CalligraphicSectionHeading initial="S" rest="OCIAL MEDIA DESIGN" />
          </div>

          <h3 className="mt-10 sm:mt-12 font-display font-bold text-ritzy-burgundy text-[1.7rem] sm:text-[2.15rem] md:text-[2.35rem] leading-tight">
            {lume.number}
          </h3>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(240px,0.95fr)_minmax(240px,0.95fr)] gap-8 lg:gap-7 items-start">
            {/* Left Copy Column */}
            <div className="space-y-7 text-ritzy-burgundy font-sans text-[1.02rem] sm:text-[1.15rem] leading-[1.45]">
              <div>
                <h4 className="font-display font-bold text-black text-[1.05rem] sm:text-[1.15rem] mb-1.5">
                  About the Brand
                </h4>
                <div className="space-y-1">
                  {lume.about.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-display font-bold italic text-black text-[1.05rem] sm:text-[1.15rem] mb-1.5">
                  Brand Personality:
                </h4>
                <ul className="list-disc pl-6 space-y-0.5">
                  {lume.brandPersonality.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display font-bold italic text-black text-[1.05rem] sm:text-[1.15rem] mb-1.5">
                  Creative Direction:
                </h4>
                <p>{lume.creativeDirection}</p>
              </div>

              <div>
                <h4 className="font-display font-bold italic text-black text-[1.05rem] sm:text-[1.15rem] mb-1.5">
                  Project Deliverables:
                </h4>
                <ul className="list-disc pl-6 space-y-0.5">
                  {lume.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 flex flex-wrap gap-4">
                <PillButton
                  href={SHOWCASE_LINKS.lumeMore}
                  variant="pastel"
                  arrow
                >
                  View More
                </PillButton>
                <PillButton
                  href={SHOWCASE_LINKS.lumeCanva}
                  variant="blush"
                  arrow
                >
                  Canva Designs
                </PillButton>
              </div>
            </div>

            {/* Center Post Column */}
            <div className="flex justify-center lg:mt-[220px]">
              <img
                src={lume.images.center}
                alt="Lumé Skincare glowing skin Instagram post"
                className="w-full max-w-[360px] h-auto object-contain"
              />
            </div>

            {/* Right Stacked Posts Column */}
            <div className="flex flex-col items-center gap-7 lg:-mt-[86px]">
              <img
                src={lume.images.topRight}
                alt="Lumé Skincare hydration serum Instagram post"
                className="w-full max-w-[360px] h-auto object-contain"
              />
              <img
                src={lume.images.bottomRight}
                alt="Lumé Skincare 3-step routine Instagram post"
                className="w-full max-w-[360px] h-auto object-contain"
              />
            </div>
          </div>

          <p className="mt-9 font-sans italic text-[#939393] text-[0.92rem] sm:text-[1.05rem] leading-[1.45] max-w-[960px]">
            {lume.disclaimer}
          </p>
        </div>
      </section>

      {/* 2) Maison Fleur - Fashion Brand */}
      <section
        className="w-full bg-ritzy-maison py-12 sm:py-16 md:py-[68px] px-5 sm:px-10 md:px-[56px] text-white"
        id="campaign-designs"
      >
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-10 xl:gap-12 items-start">
            {/* Left Copy Column */}
            <div className="min-w-0 space-y-6 font-sans text-[1rem] sm:text-[1.12rem] leading-[1.5] xl:pt-4">
              <h3 className="font-display font-bold text-white text-[1.5rem] sm:text-[1.8rem] md:text-[1.95rem] leading-tight break-words">
                {maison.number}
              </h3>

              <div>
                <h4 className="font-display font-bold text-white text-[1.05rem] sm:text-[1.15rem] mb-1">
                  About the Brand
                </h4>
                <p>{maison.about}</p>
              </div>

              <div>
                <h4 className="font-display font-bold italic text-white text-[1.05rem] sm:text-[1.15rem] mb-1">
                  Creative Direction:
                </h4>
                <p>{maison.creativeDirection}</p>
              </div>

              <div>
                <h4 className="font-display font-bold italic text-white text-[1.05rem] sm:text-[1.15rem] mb-1">
                  Project Deliverables:
                </h4>
                <ul className="list-disc pl-6 space-y-0.5">
                  {maison.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <PillButton
                  href={SHOWCASE_LINKS.maisonMore}
                  variant="maisonBlue"
                  arrow
                >
                  View More
                </PillButton>

                <PillButton
                  href={SHOWCASE_LINKS.maisonCanva}
                  variant="white"
                  arrow
                >
                  Canva Designs
                </PillButton>
              </div>

              <p className="pt-2 font-sans italic text-white/65 text-[0.9rem] sm:text-[1.02rem] leading-[1.45] max-w-[820px]">
                {maison.disclaimer}
              </p>
            </div>

            {/* Right Staggered Post & Story Pair */}
            <div className="min-w-0 w-full flex flex-col sm:flex-row items-center sm:items-start justify-center gap-6 sm:gap-4 xl:gap-5">
              <img
                src={maison.images.post}
                alt="Maison Fleur The Statement Edit Instagram post"
                className="w-full max-w-[330px] sm:max-w-none sm:w-[45%] xl:w-[325px] h-auto object-contain shrink-0 block"
              />

              <img
                src={maison.images.story}
                id="stories"
                alt="Maison Fleur Leather Burgundy Corset Top Instagram Story"
                className="w-full max-w-[330px] rounded-2xl sm:max-w-none sm:w-[45%] xl:w-[310px] h-auto object-contain shrink-0 block sm:mt-[56px] xl:mt-[68px] scroll-mt-6"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3) ShopwithRitzy - Personal Brand */}
      <section
        className="w-full bg-ritzy-shop py-12 sm:py-16 md:py-[72px] px-5 sm:px-10 md:px-[56px]"
        id="reels"
      >
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_380px] gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="space-y-6 text-ritzy-burgundy font-sans text-[1.04rem] sm:text-[1.2rem] leading-[1.45]">
            <h3 className="font-display font-bold text-ritzy-burgundy text-[1.7rem] sm:text-[2.1rem] md:text-[2.25rem] leading-tight">
              {shop.number}
            </h3>

            <div>
              <h4 className="font-display font-bold text-black text-[1.05rem] sm:text-[1.16rem] mb-1">
                About the Brand
              </h4>
              <p className="max-w-[680px]">{shop.about}</p>
            </div>

            <div>
              <h4 className="font-display font-bold italic text-black text-[1.05rem] sm:text-[1.16rem] mb-1">
                Content Focus:
              </h4>
              <ul className="list-disc pl-6 space-y-0.5">
                {shop.contentFocus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <p className="max-w-[680px]">
              <span className="font-display font-bold italic text-black">
                My Work:{" "}
              </span>
              {shop.myWork}
            </p>

            <div className="pt-4">
              <PillButton
                href={SHOWCASE_LINKS.shopReels}
                variant="white"
                arrow
                size="lg"
              >
                View More Reels
              </PillButton>
            </div>
          </div>

          {/* Right Realistic Phone Frame Mockup */}
          <div className="flex justify-center">
            <div className="phone-frame w-full max-w-[330px] sm:max-w-[356px] flex flex-col">
              <div className="relative w-full aspect-[9/14.8] bg-black overflow-hidden">
                <video
                  src={shop.reelVideo}
                  autoPlay
                  muted={isMuted}
                  loop
                  playsInline
                  className="w-full h-full object-cover object-center"
                />

                {/* Mute / Unmute Button */}
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="absolute bottom-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center backdrop-blur-sm hover:bg-black/80 transition-all"
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                >
                  {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
              </div>

              <div className="bg-white h-[54px] px-5 flex items-center justify-between text-black border-t border-black/10">
                <Home className="w-6 h-6" strokeWidth={1.8} />
                <Search className="w-6 h-6" strokeWidth={1.8} />
                <PlusSquare className="w-6 h-6" strokeWidth={1.8} />
                <Clapperboard className="w-6 h-6" strokeWidth={1.8} />
                <User className="w-6 h-6" strokeWidth={1.8} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Part II Banner */}
      <RomanDivider numeral="II." />

      {/* Academic & Professional Design */}
      <div className="w-full bg-ritzy-cream py-12 sm:py-16 md:py-[72px] px-5 sm:px-10 md:px-[56px]">
        <div className="max-w-[1280px] mx-auto space-y-16 sm:space-y-20 md:space-y-[84px]">
          {/* Section Header + What I Create */}
          <section>
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <LaptopOutlineIcon className="w-20 h-16 sm:w-[110px] sm:h-[86px] md:w-[128px] md:h-[98px] shrink-0" />
              <CalligraphicSectionHeading
                initial="A"
                rest="CADEMIC & PROFESSIONAL DESIGN"
              />
            </div>

            <p className="mt-8 font-sans text-ritzy-burgundy text-[1.06rem] sm:text-[1.28rem] md:text-[1.42rem] leading-[1.45]">
              {ACADEMIC_DATA.intro}
            </p>

            <div className="mt-8 flex justify-center">
              <div className="w-full max-w-[900px] border-[2.5px] border-ritzy-border bg-white overflow-hidden">
                <img
                  src={ACADEMIC_DATA.whatICreateImg}
                  alt="What I Create: Presentations, Documents & Reports, Resumes & CVs, Portfolios"
                  className="w-full aspect-[1265/342] object-cover object-top block"
                />
              </div>
            </div>
          </section>

          {/* 1) Presentation */}
          <section id="presentations" className="scroll-mt-6">
            <h3 className="font-display font-bold text-ritzy-burgundy text-[1.7rem] sm:text-[2.1rem] md:text-[2.25rem]">
              {presentations.title}
            </h3>
            <p className="mt-5 font-sans text-ritzy-burgundy text-[1.06rem] sm:text-[1.26rem] md:text-[1.38rem] leading-[1.45]">
              {presentations.description}
            </p>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1.72fr)_minmax(290px,1fr)] gap-9 items-start">
              {/* Left Slide Showcase */}
              <div className="space-y-4">
                <img
                  src={presentations.coverImg}
                  alt="OYO Operations Management Case Study cover slide"
                  className="w-full h-auto object-contain"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <img
                    src={presentations.subImg1}
                    alt="OYO Rooms Company Background slide"
                    className="w-full h-auto object-contain"
                  />
                  <img
                    src={presentations.subImg2}
                    alt="Quality Issues Reported by Customers slide"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>

              {/* Right Featured Project Details */}
              <div className="space-y-6 lg:pt-2">
                <div>
                  <h4 className="font-display font-bold uppercase text-black text-[1.25rem] sm:text-[1.42rem] tracking-[0.02em]">
                    {presentations.featuredLabel}
                  </h4>
                  <p className="mt-3 font-sans text-ritzy-burgundy text-[1.05rem] sm:text-[1.24rem] leading-[1.45]">
                    {presentations.featuredText}
                  </p>
                </div>

                <div className="flex items-start gap-3 text-ritzy-muted pt-3">
                  <InfoOutlineIcon className="w-7 h-7 shrink-0 mt-0.5" />
                  <p className="font-sans italic text-[0.98rem] sm:text-[1.12rem] leading-[1.4]">
                    {presentations.courseworkNote}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-4 pt-3">
                  <PillButton
                    href={SHOWCASE_LINKS.oyoDeck}
                    variant="pastel"
                    arrow
                    size="lg"
                    className="w-full sm:w-auto sm:min-w-[330px]"
                  >
                    View Full Presentation
                  </PillButton>
                  <PillButton
                    href={SHOWCASE_LINKS.allPpts}
                    variant="outline"
                    arrow
                    size="lg"
                    className="w-full sm:w-auto sm:min-w-[325px]"
                  >
                    Explore all PPTs/PDFs
                  </PillButton>
                </div>
              </div>
            </div>
          </section>

          {/* 2) Documents & Reports */}
          <section
            className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,1fr)] gap-8 items-center scroll-mt-6"
            id="documents-reports"
          >
            <div>
              <h3 className="font-display font-bold text-ritzy-burgundy text-[1.7rem] sm:text-[2.1rem] md:text-[2.25rem]">
                {documents.title}
              </h3>
              <p className="mt-5 font-sans text-ritzy-burgundy text-[1.06rem] sm:text-[1.26rem] md:text-[1.38rem] leading-[1.45]">
                {documents.description}
              </p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <img
                src={documents.whatIOfferImg}
                alt="What I Offer: Academic Assignments and Project Documents"
                className="w-full max-w-[440px] h-auto object-contain"
              />
            </div>
          </section>

          {/* 3) Resume & CV */}
          <section
            className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.12fr)_minmax(280px,1fr)] gap-10 lg:gap-12 items-start scroll-mt-6"
            id="resume-cv"
          >
            <div className="space-y-8">
              <div>
                <h3 className="font-display font-bold text-ritzy-burgundy text-[1.7rem] sm:text-[2.1rem] md:text-[2.25rem]">
                  {resume.title}
                </h3>
                <p className="mt-5 font-sans text-ritzy-burgundy text-[1.06rem] sm:text-[1.26rem] md:text-[1.38rem] leading-[1.45]">
                  {resume.description}
                </p>
              </div>

              {/* My Own Resume Callout Box */}
              <div className="border-[2px] border-ritzy-burgundy rounded-[12px] px-6 sm:px-8 py-6 sm:py-7 flex items-center gap-5 sm:gap-7 max-w-[590px]">
                <ResumeBadgeIcon className="w-16 h-16 sm:w-[82px] sm:h-[88px] shrink-0" />
                <div>
                  <h4 className="font-display font-bold uppercase text-black text-[1.2rem] sm:text-[1.48rem] leading-tight border-b-[2px] border-black pb-1 inline-block">
                    {resume.cardHeading}
                  </h4>
                  <p className="mt-3 font-sans text-ritzy-burgundy text-[1.06rem] sm:text-[1.28rem] leading-[1.35] whitespace-pre-line">
                    {resume.cardText}
                  </p>
                </div>
              </div>
            </div>

            {/* Resume Preview with overlaid solid pill button */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[490px]">
                <img
                  src={resume.resumeImg}
                  alt="Sumrita's personal resume preview"
                  className="w-full h-auto object-contain block"
                />
                <div className="absolute inset-x-0 top-[78.2%] flex justify-center px-4">
                  <PillButton
                    href={SHOWCASE_LINKS.resume}
                    variant="solid"
                    arrow
                    className="!px-7 sm:!px-10 !py-3.5 sm:!py-4 !text-[0.98rem] sm:!text-[1.15rem] min-w-[230px] sm:min-w-[280px]"
                  >
                    View Full Resume
                  </PillButton>
                </div>
              </div>
            </div>
          </section>

          {/* 4) Personal & Professional Portfolios */}
          <section id="portfolios" className="scroll-mt-6">
            <h3 className="font-display font-bold text-ritzy-burgundy text-[1.7rem] sm:text-[2.1rem] md:text-[2.25rem]">
              {portfolios.title}
            </h3>
            <p className="mt-5 font-sans text-ritzy-burgundy text-[1.06rem] sm:text-[1.26rem] md:text-[1.38rem] leading-[1.45]">
              {portfolios.description}
            </p>

            <p className="mt-9 font-serif italic font-semibold text-ritzy-burgundy text-[1.5rem] sm:text-[1.85rem] md:text-[2.05rem] underline underline-offset-[6px] decoration-[1.5px]">
              {portfolios.subHeading}
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {portfolios.cards.map((card) => (
                <article
                  key={card.id}
                  className="border-[3px] border-ritzy-border bg-ritzy-cream px-5 sm:px-8 py-7 sm:py-9 flex flex-col justify-between gap-9"
                >
                  <div className="flex items-center gap-4 sm:gap-5">
                    {card.icon === "layers" ? (
                      <LayersSolidIcon className="w-12 h-12 sm:w-14 sm:h-14 shrink-0" />
                    ) : (
                      <PaletteSolidIcon className="w-12 h-12 sm:w-14 sm:h-14 shrink-0" />
                    )}
                    <h4 className="font-display font-bold text-black text-[1.25rem] sm:text-[1.55rem] leading-tight">
                      {card.title}
                    </h4>
                  </div>

                  <LaptopMockup src={card.img} alt={card.title} />

                  <div className="flex justify-center">
                    <PillButton
                      href={card.href}
                      variant="pastel"
                      arrow
                      size="lg"
                      className="min-w-[230px] sm:min-w-[300px] h-[54px] sm:h-[62px]"
                    >
                      View Portfolio
                    </PillButton>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
