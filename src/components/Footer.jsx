import { Link } from 'react-router-dom';
import { NAV_LINKS, CONTACT_DATA } from '../data/portfolioData';
import { StudioRitzyLogo } from './BrandMark';

const LINK_CLASS = 'hover:underline underline-offset-4';

export function Footer({ showLinks = true }) {
  return (
    <footer className="w-full bg-ritzy-blue text-ritzy-burgundy font-sans print:hidden">
      <div className="max-w-[1280px] mx-auto px-6 py-10 flex flex-col items-center gap-6 text-center">
        <Link to="/" aria-label="Studio Ritzy home">
          <StudioRitzyLogo size="nav" />
        </Link>

        {showLinks && (
          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-[0.84rem] tracking-[0.16em] uppercase">
            {NAV_LINKS.map((link) => (
              <Link key={link.to} to={link.to} className={LINK_CLASS}>
                {link.label}
              </Link>
            ))}
          </nav>
        )}

        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[0.95rem]">
          <a href={CONTACT_DATA.emailHref} className={LINK_CLASS}>Email</a>
          <a href={CONTACT_DATA.linkedin} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
            LinkedIn
          </a>
        </div>

        <p className="w-full border-t border-ritzy-burgundy/30 pt-5 text-[0.8rem]">
          © {new Date().getFullYear()} Studio Ritzy. All rights reserved.
        </p>
      </div>
    </footer>
  );
}