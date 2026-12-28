import { useState } from "react";
import { ArrowUpRightIcon, ChevronDownIcon } from "../assets/icons";
import { GithubIcon } from "../assets/svgs";
import type { Project } from "../data/content";
import { useSpotlightTilt } from "../lib/hooks";

interface ProjectCardProps {
  project: Project;
  index: string;
  delay: number;
}

export function ProjectCard({ project, index, delay }: ProjectCardProps) {
  const cardRef = useSpotlightTilt<HTMLElement>(true);
  const [expanded, setExpanded] = useState(false);
  const hasActions = Boolean(project.link || project.github);
  const hasHighlights = Boolean(project.highlights?.length);

  return (
    <div data-reveal style={{ transitionDelay: `${delay}ms` }}>
      <article ref={cardRef} className="project-card spotlight-surface tilt-card">
        <div className="project-card__chrome" aria-hidden="true">
          <span className="project-card__dot" />
          <span className="project-card__dot" />
          <span className="project-card__dot" />
          <span className="project-card__url">{project.domain}</span>
          {project.status ? (
            <span className="project-card__status">{project.status}</span>
          ) : null}
        </div>

        {project.image ? (
          <div className="project-card__media">
            <img
              src={project.image}
              alt={project.imageAlt ?? `Aperçu de ${project.title}`}
              width={project.imageWidth}
              height={project.imageHeight}
              loading="lazy"
            />
          </div>
        ) : null}

        <div className="project-card__body">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-muted">
              {index}
            </p>
            {project.year ? (
              <span className="text-[0.66rem] font-semibold tracking-[0.14em] text-muted">
                {project.year}
              </span>
            ) : null}
          </div>
          <h3 className="project-card__title">{project.title}</h3>
          <p className="project-card__desc">{project.description}</p>

          <ul className="flex flex-wrap gap-1.5">
            {project.techs.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>

          {hasHighlights ? (
            <div className="pt-1">
              <button
                type="button"
                className="archive-toggle"
                aria-expanded={expanded}
                onClick={() => setExpanded((value) => !value)}
              >
                <span>{expanded ? "Masquer les détails" : "Détails techniques"}</span>
                <ChevronDownIcon
                  className={`text-sm transition-transform ${
                    expanded ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div className={`accordion-panel ${expanded ? "is-open" : ""}`}>
                <div className="accordion-panel__inner">
                  <dl className="mt-3 grid gap-2 sm:grid-cols-2">
                    {project.highlights?.map((item) => (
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
            <div className="project-card__actions">
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="link-arrow"
                  aria-label={`Voir le site ${project.title}`}
                >
                  Voir le site
                  <ArrowUpRightIcon className="text-sm" />
                </a>
              ) : null}
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="link-arrow text-muted transition-colors hover:text-text"
                  aria-label={`Code source de ${project.title}`}
                >
                  <GithubIcon className="text-sm" />
                  Code
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </article>
    </div>
  );
}
