import { useState } from "react";
import { ArrowUpRightIcon, ChevronDownIcon, StarIcon } from "../assets/icons";
import { GithubIcon } from "../assets/svgs";
import { ArchiveRow } from "../components/ArchiveRow";
import { ProjectCard } from "../components/ProjectCard";
import { SectionHeading } from "../components/SectionHeading";
import {
  ARCHIVE_LANDINGS,
  FEATURED_PROJECTS,
  GITHUB_SYNC,
  type Project,
} from "../data/content";
import { useMagnetic, useSpotlightTilt } from "../lib/hooks";

function FeaturedProjectSpread({ project }: { project: Project }) {
  const cardRef = useSpotlightTilt<HTMLElement>(true);
  const linkBtnRef = useMagnetic<HTMLAnchorElement>(0.18);
  const githubBtnRef = useMagnetic<HTMLAnchorElement>(0.18);
  const [showDetails, setShowDetails] = useState(true);
  const hasActions = Boolean(project.link || project.github);

  return (
    <article
      ref={cardRef}
      className="bento-featured manga-panel spotlight-surface tilt-card mt-14"
      data-reveal
    >
      <div className="bento-featured__body">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="manga-chapter">
            <span>主役</span>
            <span className="manga-chapter__jp">
              {project.status ?? "Projet phare"}
            </span>
          </span>
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            {project.domain}
            {project.year ? ` · ${project.year}` : ""}
          </p>
        </div>

        <h3 className="bento-featured__title">{project.title}</h3>
        {project.tagline ? (
          <p className="bento-featured__tagline">{project.tagline}</p>
        ) : null}
        <p className="bento-featured__text">{project.description}</p>

        <ul className="mt-6 flex flex-wrap gap-1.5">
          {project.techs.map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
        </ul>

        {project.highlights?.length ? (
          <div className="mt-6">
            <button
              type="button"
              className="archive-toggle"
              aria-expanded={showDetails}
              onClick={() => setShowDetails((v) => !v)}
            >
              <StarIcon className="text-[11px]" />
              <span>
                {showDetails
                  ? "Masquer la fiche technique"
                  : "Ouvrir la fiche technique"}
              </span>
              <ChevronDownIcon
                className={`text-sm transition-transform ${
                  showDetails ? "rotate-180" : ""
                }`}
              />
            </button>

            <div className={`accordion-panel ${showDetails ? "is-open" : ""}`}>
              <div className="accordion-panel__inner">
                <dl className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                  {project.highlights.map((item) => (
                    <div key={item.label} className="highlight-box">
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        ) : null}

        {hasActions ? (
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.link ? (
              <a
                ref={linkBtnRef}
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-magnetic"
              >
                Découvrir le projet
                <ArrowUpRightIcon className="text-base" />
              </a>
            ) : null}
            {project.github ? (
              <a
                ref={githubBtnRef}
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost btn-magnetic"
              >
                <GithubIcon className="text-base" />
                Code source
              </a>
            ) : null}
          </div>
        ) : null}
      </div>

      {project.image ? (
        <div className="bento-featured__media">
          <div className="bento-featured__glow" aria-hidden="true" />
          <img
            src={project.image}
            alt={project.imageAlt ?? `Logo de ${project.title}`}
            width={project.imageWidth}
            height={project.imageHeight}
            loading="lazy"
            className="bento-featured__logo"
          />
          <span className="bento-featured__caption" aria-hidden="true">
            {project.title.toUpperCase()} // {project.year ?? "V2"}
          </span>
        </div>
      ) : null}
    </article>
  );
}

export function Projects() {
  const syncedProjects: Project[] = GITHUB_SYNC.repos.map((repo) => ({
    title: repo.name,
    description: repo.description,
    techs: [
      ...(repo.language ? [repo.language] : []),
      ...repo.topics.filter((t) => t.toLowerCase() !== "portfolio").slice(0, 4),
    ],
    link: repo.homepage,
    github: repo.url,
    domain: repo.homepage
      ? repo.homepage.replace(/^https?:\/\//, "")
      : `github.com/${GITHUB_SYNC.username}/${repo.name}`,
    year: repo.updatedAt
      ? String(new Date(repo.updatedAt).getFullYear())
      : undefined,
    status: "Open source",
  }));

  const [leadProject, ...otherFeatured] = FEATURED_PROJECTS;
  const secondaryProjects = [...otherFeatured, ...syncedProjects];

  return (
    <section id="projets" className="section" aria-labelledby="projects-title">
      <div className="shell">
        <SectionHeading
          index="04"
          episode="第04話"
          jpLabel="任務"
          label="Projets"
          titleId="projects-title"
          title={
            <>
              Missions &amp; <span className="accent">réalisations</span>.
            </>
          }
          note="Mon projet personnel phare en cours de développement, suivi de quelques anciennes intégrations archivées."
        />

        {leadProject ? <FeaturedProjectSpread project={leadProject} /> : null}

        {secondaryProjects.length > 0 ? (
          <div className="mt-10 grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
            {secondaryProjects.map((project, index) => (
              <ProjectCard
                key={`${project.title}-${index}`}
                project={project}
                index={String(index + (leadProject ? 2 : 1)).padStart(2, "0")}
                delay={index * 70}
              />
            ))}
          </div>
        ) : null}

        {ARCHIVE_LANDINGS.length > 0 ? (
          <div className="archive-block mt-16" data-reveal>
            <div className="archive-block__header">
              <div>
                <h3 className="archive-block__title">
                  Archives · Exercices d'intégration
                </h3>
                <p className="archive-block__note">
                  Anciennes landing pages conservées à titre de référence — clique sur une ligne pour ouvrir l'aperçu.
                </p>
              </div>
              <span className="text-[0.68rem] font-semibold tracking-[0.2em] text-muted">
                {String(ARCHIVE_LANDINGS.length).padStart(2, "0")}
              </span>
            </div>

            <ol className="archive-list mt-4">
              {ARCHIVE_LANDINGS.map((project, index) => (
                <ArchiveRow
                  key={project.title}
                  project={project}
                  index={String(index + 1).padStart(2, "0")}
                />
              ))}
            </ol>
          </div>
        ) : null}
      </div>
    </section>
  );
}
