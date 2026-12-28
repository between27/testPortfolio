import type { ReactNode } from "react";

interface SectionHeadingProps {
  index: string;
  episode?: string;
  jpLabel?: string;
  label: string;
  title: ReactNode;
  note?: ReactNode;
  titleId?: string;
}

export function SectionHeading({
  index,
  episode,
  jpLabel,
  label,
  title,
  note,
  titleId,
}: SectionHeadingProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
      <div className="lg:col-span-8">
        <div className="flex flex-wrap items-center gap-2.5" data-reveal>
          {episode ? (
            <span className="manga-chapter">
              <span>{episode}</span>
              {jpLabel ? (
                <span className="manga-chapter__jp">{jpLabel}</span>
              ) : null}
            </span>
          ) : null}
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            {index} — {label}
          </p>
        </div>
        <h2
          className="section-title mt-5"
          id={titleId}
          data-reveal
          style={{ transitionDelay: "70ms" }}
        >
          {title}
        </h2>
      </div>
      {note ? (
        <p
          className="section-note lg:col-span-4 lg:pb-2"
          data-reveal
          style={{ transitionDelay: "140ms" }}
        >
          {note}
        </p>
      ) : null}
    </div>
  );
}
