import type { ResumeEntry } from "../data/content";
import { useScrollTimeline, useSpotlightTilt } from "../lib/hooks";

interface TimelineProps {
  entries: ResumeEntry[];
  labelledBy: string;
}

function TimelineItem({ entry }: { entry: ResumeEntry }) {
  const cardRef = useSpotlightTilt<HTMLDivElement>(false);

  return (
    <li className="tl-item">
      <p className="tl-date">{entry.period}</p>
      <div className="tl-rail" aria-hidden="true">
        <span className="tl-dot" />
      </div>
      <div className="tl-body">
        <div ref={cardRef} className="tl-card manga-panel spotlight-surface">
          <div className="flex items-start gap-4">
            <span className="tl-logo">
              <img
                src={entry.logo}
                alt=""
                width={entry.logoWidth}
                height={entry.logoHeight}
                loading="lazy"
              />
            </span>
            <div className="min-w-0 flex-1">
              <span className="tl-arc">{entry.arc}</span>
              <h4 className="tl-title">{entry.title}</h4>
              <p className="tl-meta">
                {entry.company} · {entry.place}
              </p>

              {entry.tasks ? (
                <ul className="tl-tasks">
                  {entry.tasks.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
              ) : null}

              {entry.techs ? (
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {entry.techs.map((tech) => (
                    <li key={tech} className="chip">
                      {tech}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export function Timeline({ entries, labelledBy }: TimelineProps) {
  const listRef = useScrollTimeline();

  return (
    <ol ref={listRef} className="timeline" aria-labelledby={labelledBy}>
      {entries.map((entry) => (
        <TimelineItem
          key={`${entry.title}-${entry.period}`}
          entry={entry}
        />
      ))}
    </ol>
  );
}
