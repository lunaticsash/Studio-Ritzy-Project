import { CONTACT_DATA } from '../data/portfolioData';
import { StudioRitzyLogo } from '../components/BrandMark';
import { MailAtIcon } from '../components/Icons';

export function ContactPage() {
  return (
    <section className="w-full min-h-[calc(100vh-64px)] bg-ritzy-cream flex flex-col justify-center py-14 sm:py-16 md:py-[68px]">
      {/* Upper Text Block */}
      <div className="w-full max-w-[1160px] mx-auto px-6 text-center">
        <h1 className="font-serif italic font-semibold text-ritzy-burgundy text-[3.4rem] sm:text-[5.5rem] md:text-[6.85rem] leading-[1.05]">
          {CONTACT_DATA.heading}
        </h1>

        <p className="mt-8 sm:mt-12 md:mt-[64px] font-sans text-ritzy-burgundy text-[1.25rem] sm:text-[1.72rem] md:text-[1.95rem] leading-[1.35]">
          {CONTACT_DATA.subheading}
        </p>

        <p className="mt-6 sm:mt-8 md:mt-[42px] font-times italic text-black text-[1.12rem] sm:text-[1.58rem] md:text-[1.76rem] leading-[1.42] max-w-[1140px] mx-auto">
          Whether you're a student, professional or growing brand, I'm here to help bring your ideas to life
          <br className="hidden md:inline" />{' '}
          through thoughtful design and creative communication.
        </p>
      </div>

      {/* Full-width Pastel Blue Contact Band */}
      <div className="w-full bg-ritzy-blue mt-12 sm:mt-14 md:mt-[68px] py-5 sm:py-4 min-h-[77px] flex items-center justify-center px-5">
        <div className="w-full max-w-[1180px] flex flex-col md:flex-row items-center justify-center gap-4 md:gap-16 lg:gap-[88px]">
          <a
            href={CONTACT_DATA.emailHref}
            className="inline-flex items-center gap-2.5 sm:gap-3 text-ritzy-burgundy hover:opacity-80 transition-opacity font-display font-bold text-[0.92rem] sm:text-[1.28rem] md:text-[1.42rem] tracking-[0.04em] sm:tracking-[0.06em]"
          >
            <MailAtIcon className="w-8 h-7 sm:w-12 sm:h-10 shrink-0" />
            <span>: {CONTACT_DATA.email}</span>
          </a>

          <a
            href={CONTACT_DATA.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ritzy-burgundy hover:opacity-80 transition-opacity font-display font-bold text-[0.88rem] sm:text-[1.22rem] md:text-[1.42rem] tracking-[0.04em] sm:tracking-[0.05em] text-center break-all sm:break-normal"
          >
            {CONTACT_DATA.linkedin}
          </a>
        </div>
      </div>

      {/* Footer Logo with Rules */}
      <div className="w-full max-w-[1120px] mx-auto px-5 mt-12 sm:mt-14 md:mt-[56px] flex items-center justify-center gap-4 sm:gap-9">
        <span className="h-[3px] sm:h-[4px] flex-1 max-w-[154px] bg-black" />
        <StudioRitzyLogo size="footer" />
        <span className="h-[3px] sm:h-[4px] flex-1 max-w-[154px] bg-black" />
      </div>
    </section>
  );
}
