import { useState, type CSSProperties } from "react";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  BoltIcon,
  StarIcon,
} from "../assets/icons";
import { AboudebugLogo } from "../components/AboudebugLogo";
import { KiAuraCanvas } from "../components/KiAuraCanvas";
import {
  CURRENT_YEAR,
  ORBIT_TECHS,
  PROFILE,
  getYearsInTech,
  type OrbitTech,
} from "../data/content";
import {
  useHeroParallax,
  useMagnetic,
  useTextScramble,
} from "../lib/hooks";

interface HeroProps {
  kiSurge: boolean;
  onToggleKiSurge: () => void;
}

export function Hero({ kiSurge, onToggleKiSurge }: HeroProps) {
  const visualRef = useHeroParallax();
  const primaryCtaRef = useMagnetic<HTMLAnchorElement>(0.2);
  const ghostCtaRef = useMagnetic<HTMLAnchorElement>(0.18);
  const kiBtnRef = useMagnetic<HTMLButtonElement>(0.18);
  const { display: roleText, cycle: cycleRole } = useTextScramble(
    PROFILE.roleAlternates
  );
  const [activeTech, setActiveTech] = useState<OrbitTech | null>(null);
  const yearsInTech = getYearsInTech();

  const scouterLabel = activeTech
    ? `SCAN · ${activeTech.name.toUpperCase()}`
    : kiSurge
      ? "SURCHARGE KI · 全力"
      : "SCOUTER // ACTIF";

  const scouterPower = activeTech
    ? activeTech.power
    : kiSurge
      ? "18 000+"
      : "9 001+";

  return (
    <section
      id="presentation"
      className={`hero ${kiSurge ? "is-ki-surge" : ""}`}
      aria-labelledby="hero-title"
    >
      <div className="hero-halftone" aria-hidden="true" />
      <div className="hero-speedlines" aria-hidden="true" />
      <KiAuraCanvas surge={kiSurge} />

      <div className="shell hero__grid grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="manga-chapter">
              <span>第01話</span>
              <span className="manga-chapter__jp">{PROFILE.jpAlias}</span>
            </span>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              {PROFILE.alias} · Portfolio {CURRENT_YEAR}
            </p>
            <span
              className={`status-pill status-pill--${PROFILE.availability.status}`}
            >
              <span className="status-pill__pulse" aria-hidden="true" />
              <span>{PROFILE.availability.label}</span>
            </span>
          </div>

          <h1 className="hero-title" id="hero-title">
            <span className="hero-line">
              <span style={{ animationDelay: "100ms" }}>Aboubacar</span>
            </span>
            <span className="hero-line">
              <span style={{ animationDelay: "200ms" }}>Mamane</span>
            </span>
            <span className="hero-line">
              <span className="hero-title__accent" style={{ animationDelay: "300ms" }}>
                Ibrahim
              </span>
            </span>
            <span className="sr-only"> — {PROFILE.alias}, {PROFILE.role}</span>
          </h1>

          <div className="hero-role">
            <button
              type="button"
              onClick={cycleRole}
              onMouseEnter={cycleRole}
              className="hero-role__scramble"
              title="Cliquer pour alterner l'intitulé"
            >
              {roleText}
            </button>
            <span className="hero-role__years">
              · {yearsInTech} ans dans le code
            </span>
          </div>

          <p className="hero-bio">{PROFILE.bio}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              ref={primaryCtaRef}
              href="#competences"
              className="btn btn-primary btn-magnetic"
            >
              Explorer mes techniques
              <ArrowUpRightIcon className="text-base" />
            </a>
            <a
              ref={ghostCtaRef}
              href="#contact"
              className="btn btn-ghost btn-magnetic"
            >
              Me contacter
            </a>
            <button
              ref={kiBtnRef}
              type="button"
              aria-pressed={kiSurge}
              onClick={onToggleKiSurge}
              className={`btn btn-ki btn-magnetic ${kiSurge ? "is-active" : ""}`}
            >
              <BoltIcon className="text-base" />
              {kiSurge ? "Aura active" : "Charger le Ki"}
            </button>
          </div>

          <a href="#competences" className="scroll-cue mt-10">
            <span className="scroll-cue__line" aria-hidden="true" />
            Défiler pour découvrir
            <ArrowDownIcon className="text-sm" aria-hidden="true" />
          </a>
        </div>

        <div className="lg:col-span-5">
          <div className="hero-visual" ref={visualRef}>
            <div className="hero-visual__inner">
              <div className="hero-visual__aura" aria-hidden="true" />
              <div className="hero-visual__ring" aria-hidden="true" />
              <div className="hero-visual__ring-dashed" aria-hidden="true" />

              <div
                className={`scouter-hud ${activeTech || kiSurge ? "is-alert" : ""}`}
                aria-live="polite"
              >
                <span className="scouter-hud__label">{scouterLabel}</span>
                <span className="scouter-hud__power">
                  <BoltIcon className="text-xs" />
                  {scouterPower}
                </span>
              </div>

              <button
                type="button"
                className="hero-visual__disc cursor-pointer"
                onClick={onToggleKiSurge}
                aria-pressed={kiSurge}
                aria-label={
                  kiSurge
                    ? "Couper le chargement du Ki sur le logo Aboudebug"
                    : "Activer le chargement du Ki sur le logo Aboudebug"
                }
                title={kiSurge ? "Couper l'aura Ki" : "Cliquer pour charger le Ki"}
              >
                <div className="hero-visual__disc-bg" aria-hidden="true" />
                <AboudebugLogo kiSurge={kiSurge} className="hero-visual__logo" />
              </button>

              <div
                className="orbit-track"
                aria-label="Technologies principales en orbite"
              >
                {ORBIT_TECHS.map((tech) => {
                  const Icon = tech.Icon;
                  const isActive = activeTech?.id === tech.id;
                  return (
                    <div
                      key={tech.id}
                      className="orbit-arm"
                      style={{ "--angle": `${tech.angleDeg}deg` } as CSSProperties}
                    >
                      <span className="orbit-node-wrap">
                        <button
                          type="button"
                          className={`orbit-node ${isActive ? "is-active" : ""}`}
                          aria-label={`${tech.name} (${tech.stars} étoiles) — ${tech.note}`}
                          onMouseEnter={() => setActiveTech(tech)}
                          onMouseLeave={() => setActiveTech(null)}
                          onFocus={() => setActiveTech(tech)}
                          onBlur={() => setActiveTech(null)}
                        >
                          <Icon className="orbit-node__icon" />
                          <span className="orbit-node__stars">
                            <StarIcon className="orbit-node__star-svg" />
                            {tech.stars}
                          </span>
                        </button>
                      </span>
                    </div>
                  );
                })}
              </div>

              <div
                className={`orbit-readout ${activeTech ? "is-visible" : ""}`}
                aria-live="polite"
              >
                <span className="orbit-readout__sym">
                  {activeTech ? `★${activeTech.stars}` : "気"}
                </span>
                <span className="orbit-readout__text">
                  <strong>{activeTech?.name ?? "Chimie ⟶ Code"}</strong>
                  <span>
                    {activeTech?.note ?? "Survole une orbe pour scanner"}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
