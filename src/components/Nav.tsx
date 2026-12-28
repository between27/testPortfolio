import { useEffect, useRef, useState } from "react";
import { GithubIcon, LinkedinIcon } from "../assets/svgs";
import { CloseIcon, MenuIcon, SearchIcon } from "../assets/icons";
import logoUrl from "../assets/images/logo1.svg";
import { NAV_LINKS, PROFILE } from "../data/content";
import {
  useActiveSection,
  useScrollProgress,
  type Theme,
} from "../lib/hooks";
import { ThemeToggle } from "./ThemeToggle";

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

interface NavProps {
  theme: Theme;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
}

export function Nav({ theme, onToggleTheme, onOpenPalette }: NavProps) {
  const active = useActiveSection(SECTION_IDS);
  const progressRef = useScrollProgress();
  const [open, setOpen] = useState(false);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    firstLinkRef.current?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header className="site-header">
        <div className="progress" ref={progressRef} />
        <div className="shell flex h-[68px] items-center justify-between gap-6">
          <a
            href="#presentation"
            className="brand"
            aria-label="Aboudebug — retour en haut"
          >
            <img src={logoUrl} alt="" width={28} height={30} />
            <span className="brand__stack">
              <span className="brand__name">Aboudebug</span>
              <span className="brand__jp" aria-hidden="true">
                {PROFILE.jpAlias}
              </span>
            </span>
          </a>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`nav-link ${active === link.id ? "is-active" : ""}`}
                    aria-current={active === link.id ? "true" : undefined}
                  >
                    <span className="nav-link__num" aria-hidden="true">
                      {link.index}
                    </span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={onOpenPalette}
              className="cmdk-trigger"
              aria-label="Ouvrir le terminal de navigation rapide (Ctrl+K)"
              title="Navigation rapide (Ctrl+K)"
            >
              <SearchIcon className="text-sm" />
              <kbd className="cmdk-kbd">⌘K</kbd>
            </button>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <a
              href={PROFILE.github}
              target="_blank"
              rel="me noreferrer"
              className="icon-link"
              aria-label="Profil GitHub d'Aboubacar Mamane Ibrahim"
            >
              <GithubIcon />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="me noreferrer"
              className="icon-link"
              aria-label="Profil LinkedIn d'Aboubacar Mamane Ibrahim"
            >
              <LinkedinIcon />
            </a>
            <a href="#contact" className="btn btn-primary btn-sm">
              Me contacter
            </a>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              className="icon-link"
              aria-label="Ouvrir la navigation rapide"
              onClick={onOpenPalette}
            >
              <SearchIcon className="text-base" />
            </button>
            <button
              type="button"
              className="icon-link menu-toggle"
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="text-lg">
                {open ? <CloseIcon /> : <MenuIcon />}
              </span>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div id="menu-mobile" className="mobile-menu lg:hidden">
          <nav
            aria-label="Navigation mobile"
            className="shell flex flex-1 flex-col"
          >
            <ul>
              {NAV_LINKS.map((link, index) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    ref={index === 0 ? firstLinkRef : undefined}
                    className="mobile-menu__link"
                    onClick={() => setOpen(false)}
                  >
                    <span className="mobile-menu__index">{link.episode}</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-8">
              <a
                href="#contact"
                className="btn btn-primary w-full"
                onClick={() => setOpen(false)}
              >
                Me contacter
              </a>
              <div className="mt-5 flex items-center justify-center gap-3">
                <ThemeToggle theme={theme} onToggle={onToggleTheme} />
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-link"
                  aria-label="Profil GitHub"
                >
                  <GithubIcon />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-link"
                  aria-label="Profil LinkedIn"
                >
                  <LinkedinIcon />
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
