import { useState } from "react";
import { ArrowUpRightIcon, ChevronDownIcon } from "../assets/icons";
import { GithubIcon } from "../assets/svgs";
import type { Project } from "../data/content";

interface ArchiveRowProps {
  project: Project;
  index: string;
}

/**
 * Ligne éditoriale discrète pour les anciennes intégrations (Landings).
 * Reste compacte par défaut et déplie l'aperçu uniquement à la demande.
 */
export function ArchiveRow({ project, index }: ArchiveRowProps) {
  const [open, setOpen] = useState(false);

  return (
    <li className={`archive-row ${open ? "is-open" : ""}`}>
      <div className="archive-row__head">
        <button
          type="button"
          className="archive-row__trigger"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="archive-row__idx">{index}</span>
          <span className="archive-row__title">{project.title}</span>
          <span className="archive-row__techs hidden sm:inline">
            {project.techs.join(" · ")}
          </span>
          <span className="archive-row__chevron" aria-hidden="true">
            <ChevronDownIcon className="text-sm" />
          </span>
        </button>

        <div className="archive-row__links">
          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="archive-row__link"
              aria-label={`Ouvrir ${project.title}`}
            >
              Démo
              <ArrowUpRightIcon className="text-xs" />
            </a>
          ) : null}
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="archive-row__link archive-row__link--muted"
              aria-label={`Code source de ${project.title}`}
            >
              <GithubIcon className="text-xs" />
              Code
            </a>
          ) : null}
        </div>
      </div>

      <div className={`accordion-panel ${open ? "is-open" : ""}`}>
        <div className="accordion-panel__inner">
          <div className="archive-row__preview">
            {project.image ? (
              <div className="archive-row__thumb">
                <img
                  src={project.image}
                  alt={project.imageAlt ?? project.title}
                  width={project.imageWidth}
                  height={project.imageHeight}
                  loading="lazy"
                />
              </div>
            ) : null}
            <div className="space-y-3">
              <p className="text-sm text-muted">{project.description}</p>
              <ul className="flex flex-wrap gap-1.5">
                {project.techs.map((tech) => (
                  <li key={tech} className="chip">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
