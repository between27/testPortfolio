import { useState } from "react";
import {
  ArrowUpIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
} from "../assets/icons";
import { GithubIcon } from "../assets/svgs";
import { CURRENT_YEAR, PROFILE } from "../data/content";
import { useMagnetic } from "../lib/hooks";

interface SiteFooterProps {
  onOpenPalette: () => void;
}

export function SiteFooter({ onOpenPalette }: SiteFooterProps) {
  const linkedinRef = useMagnetic<HTMLAnchorElement>(0.18);
  const githubRef = useMagnetic<HTMLAnchorElement>(0.18);
  const copyRef = useMagnetic<HTMLButtonElement>(0.18);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (!PROFILE.email) return;
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <footer className="site-footer section--halftone">
      <section id="contact" className="shell" aria-labelledby="contact-title">
        <div className="flex flex-wrap items-center gap-2.5" data-reveal>
          <span className="manga-chapter">
            <span>最終話</span>
            <span className="manga-chapter__jp">連絡</span>
          </span>
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            05 — Contact
          </p>
          <span
            className={`status-pill status-pill--${PROFILE.availability.status}`}
          >
            <span className="status-pill__pulse" aria-hidden="true" />
            <span>{PROFILE.availability.detail}</span>
          </span>
        </div>

        <h2 className="footer-title mt-6" id="contact-title" data-reveal>
          Prêt pour le <span className="hero-title__accent">prochain arc</span> ?
        </h2>

        <div className="mt-9 grid gap-8 lg:grid-cols-12 lg:items-end">
          <p className="section-note lg:col-span-6" data-reveal>
            Une question, une opportunité ou une mission full-stack ? Écris-moi
            sur LinkedIn ou retrouve mon code sur GitHub.
          </p>

          <div
            className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end"
            data-reveal
          >
            <a
              ref={linkedinRef}
              href={PROFILE.linkedin}
              target="_blank"
              rel="me noreferrer"
              className="btn btn-primary btn-magnetic"
            >
              LinkedIn
              <ArrowUpRightIcon className="text-base" />
            </a>
            <a
              ref={githubRef}
              href={PROFILE.github}
              target="_blank"
              rel="me noreferrer"
              className="btn btn-ghost btn-magnetic"
            >
              <GithubIcon className="text-base" />
              GitHub
            </a>
            {PROFILE.email ? (
              <button
                ref={copyRef}
                type="button"
                onClick={handleCopyEmail}
                className="btn btn-ghost btn-magnetic"
              >
                {copied ? (
                  <CheckIcon className="text-base text-[var(--ki)]" />
                ) : (
                  <CopyIcon className="text-base" />
                )}
                {copied ? "Copié !" : "Copier l'e-mail"}
              </button>
            ) : null}
          </div>
        </div>

        <div className="footer-meta">
          <p>
            © {CURRENT_YEAR} {PROFILE.alias} ({PROFILE.jpAlias}) — {PROFILE.name}
          </p>
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex items-center gap-2 transition-colors hover:text-text"
          >
            Capsule Terminal
            <kbd className="cmdk-kbd">⌘K</kbd>
          </button>
          <a
            href="#presentation"
            className="inline-flex items-center gap-2 transition-colors hover:text-text"
          >
            Retour en haut
            <ArrowUpIcon className="text-sm" />
          </a>
        </div>
      </section>
    </footer>
  );
}
