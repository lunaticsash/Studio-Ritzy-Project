import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../data/portfolioData";
import { StudioRitzyLogo } from "./BrandMark";
import { LoadingScreen } from "./LoadingScreen";
import { Footer } from "./Footer";
import { ProjectsLoader } from "./ProjectsLoader";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useProjectsPreload } from "../hooks/useProjectsPreload";
import { CursorTrail } from "./CursorTrail";
import { BackToTop } from "./BackToTop";

export function PageShell({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { loading, percent } = useProjectsPreload(pathname);
  const isProjects = pathname === "/projects";
  useScrollReveal(pathname, !loading);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isHome = pathname === "/";

  // Bottom of the page on Home, top on every other page
  const navBar = (
    <div
      className={`w-full py-5 print:hidden ${
        isProjects ? "bg-ritzy-lume" : "bg-ritzy-cream border-ritzy-blue"
      } ${isHome ? "border-t px-3" : "pl-3 pr-14 sm:px-14"} ${
        !isHome && !isProjects ? "border-b" : ""
      }`}
    >
      <nav
        aria-label="Page navigation"
        className="max-w-[1280px] mx-auto flex flex-nowrap items-center justify-center gap-x-3 sm:gap-x-8"
      >
        {NAV_LINKS.map((link) => {
          const active = pathname === link.to;
          return (
            <Link
              key={link.to}
              to={link.to}
              className={`font-sans whitespace-nowrap text-[0.72rem] sm:text-[0.84rem] tracking-[0.1em] sm:tracking-[0.16em] uppercase transition-colors ${
                active
                  ? "text-ritzy-burgundy font-bold underline underline-offset-4 decoration-ritzy-border decoration-2"
                  : "text-ritzy-burgundy/75 hover:text-ritzy-burgundy"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-ritzy-cream text-black relative overflow-x-clip">
      <LoadingScreen />
      {loading && <ProjectsLoader percent={percent} />}
      <BackToTop />
      <CursorTrail />
      {/* Unobtrusive navigation toggle — keeps top of every page true to reference screenshots */}
      <button
        type="button"
        onClick={() => setMenuOpen(true)}
        aria-label="Open navigation menu"
        className="fixed top-3.5 right-4 z-40 inline-flex items-center justify-center w-9 h-9 rounded-full bg-ritzy-cream/85 border border-ritzy-burgundy/40 text-ritzy-burgundy hover:bg-ritzy-blue transition-colors backdrop-blur-[2px]"
      >
        <Menu className="w-4 h-4" strokeWidth={2} />
      </button>

      {/* Slide-over navigation drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/20 backdrop-blur-[1px]"
          onClick={() => setMenuOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div
            className="w-[290px] max-w-[85vw] h-full bg-ritzy-cream border-l-2 border-ritzy-border flex flex-col justify-between p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-ritzy-blue">
                <Link
                  to="/"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex"
                >
                  <StudioRitzyLogo size="nav" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-ritzy-burgundy/40 text-ritzy-burgundy hover:bg-ritzy-blue transition-colors"
                >
                  <X className="w-4 h-4" strokeWidth={2} />
                </button>
              </div>

              <nav
                className="mt-8 flex flex-col gap-3"
                aria-label="Main navigation"
              >
                {NAV_LINKS.map((link) => {
                  const active = pathname === link.to;
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={`px-5 py-3 rounded-full font-sans text-[1.02rem] tracking-[0.12em] uppercase transition-colors border ${
                        active
                          ? "bg-ritzy-blue border-ritzy-burgundy text-ritzy-burgundy font-bold"
                          : "bg-transparent border-transparent text-ritzy-burgundy hover:bg-ritzy-blue/60"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="pt-6 border-t border-ritzy-blue text-center">
              <p className="font-sans text-[0.75rem] tracking-[0.14em] uppercase text-ritzy-burgundy">
                Creative Portfolio
              </p>
            </div>
          </div>
        </div>
      )}

      {!isHome && navBar}

      {/* Main page content */}
      <main className="flex-1 w-full">{children}</main>

      {isHome && navBar}

      {/* Home already has the page links just above */}
      <Footer showLinks={!isHome} />
    </div>
  );
}
