import { SectionHeading } from "../components/SectionHeading";
import { Timeline } from "../components/Timeline";
import { EXPERIENCES, FORMATIONS } from "../data/content";

function padCount(value: number) {
  return String(value).padStart(2, "0");
}

export function Journey() {
  const allEntries = [...EXPERIENCES, ...FORMATIONS];
  const minYear = Math.min(...allEntries.map((entry) => entry.startYear));
  const maxYear = Math.max(...allEntries.map((entry) => entry.endYear));

  return (
    <section
      id="parcours"
      className="section section--alt section--halftone"
      aria-labelledby="journey-title"
    >
      <div className="shell">
        <SectionHeading
          index="03"
          episode="第03話"
          jpLabel="経歴"
          label="Parcours"
          titleId="journey-title"
          title={
            <>
              Arcs &amp; <span className="accent">entraînement</span>.
            </>
          }
          note={`Poste chez Qualios, stages en entreprise et parcours universitaire en informatique (${minYear}–${maxYear}).`}
        />

        <div className="mt-16 space-y-16">
          <div>
            <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
              <h3 id="experiences-title" className="font-display text-2xl">
                Expériences
              </h3>
              <span className="text-[0.68rem] font-semibold tracking-[0.2em] text-muted">
                {padCount(EXPERIENCES.length)}
              </span>
            </div>
            <div className="mt-2">
              <Timeline entries={EXPERIENCES} labelledBy="experiences-title" />
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
              <h3 id="formations-title" className="font-display text-2xl">
                Formations
              </h3>
              <span className="text-[0.68rem] font-semibold tracking-[0.2em] text-muted">
                {padCount(FORMATIONS.length)}
              </span>
            </div>
            <div className="mt-2">
              <Timeline entries={FORMATIONS} labelledBy="formations-title" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
