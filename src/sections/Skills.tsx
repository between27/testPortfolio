import { useEffect, useMemo, useRef, useState } from "react";
import { BoltIcon } from "../assets/icons";
import { SectionHeading } from "../components/SectionHeading";
import { SkillTile } from "../components/SkillTile";
import {
  PRACTICE_GROUPS,
  SKILL_CATEGORIES,
  SKILL_ELEMENTS,
  STACK_REACTIONS,
  type SkillCategory,
} from "../data/content";

export function Skills() {
  const [category, setCategory] = useState<SkillCategory>("all");
  const [lockedReaction, setLockedReaction] = useState<string | null>(null);
  const [hoveredReaction, setHoveredReaction] = useState<string | null>(null);

  const tabBarRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  const activeReactionId = hoveredReaction ?? lockedReaction;
  const activeReaction = useMemo(
    () => STACK_REACTIONS.find((r) => r.id === activeReactionId) ?? null,
    [activeReactionId]
  );

  const visibleElements = useMemo(
    () =>
      category === "all"
        ? SKILL_ELEMENTS
        : SKILL_ELEMENTS.filter((item) => item.category === category),
    [category]
  );

  useEffect(() => {
    const updatePill = () => {
      const bar = tabBarRef.current;
      const pill = pillRef.current;
      if (!bar || !pill) return;
      const activeBtn = bar.querySelector<HTMLButtonElement>(
        `[data-cat="${category}"]`
      );
      if (!activeBtn) return;
      pill.style.width = `${activeBtn.offsetWidth}px`;
      pill.style.transform = `translateX(${activeBtn.offsetLeft - 4}px)`;
    };

    updatePill();
    window.addEventListener("resize", updatePill);
    return () => window.removeEventListener("resize", updatePill);
  }, [category]);

  return (
    <section id="competences" className="section" aria-labelledby="skills-title">
      <div className="shell">
        <SectionHeading
          index="02"
          episode="第02話"
          jpLabel="技術"
          label="Compétences"
          titleId="skills-title"
          title={
            <>
              Arsenal &amp; tableau de ma <span className="accent">stack</span>.
            </>
          }
          note={`Entre chimie et shōnen : ${SKILL_ELEMENTS.length} techniques filtrables et combinables par fusions.`}
        />

        <div className="skills-controls mt-12" data-reveal>
          <div
            ref={tabBarRef}
            className="filter-tabs"
            role="tablist"
            aria-label="Filtrer les compétences par catégorie"
          >
            <span ref={pillRef} className="filter-tabs__pill" aria-hidden="true" />
            {SKILL_CATEGORIES.map((cat) => {
              const isSelected = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-cat={cat.id}
                  className={`filter-tabs__btn ${isSelected ? "is-active" : ""}`}
                  onClick={() => {
                    setCategory(cat.id);
                    setLockedReaction(null);
                  }}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div
            className="reaction-bar"
            aria-label="Mettre en évidence une combinaison de technologies"
          >
            <span className="reaction-bar__label">
              <BoltIcon className="text-sm text-[var(--ki)]" />
              Fusions &amp; combos :
            </span>
            <div className="reaction-bar__list">
              {STACK_REACTIONS.map((reaction) => {
                const isActive = activeReactionId === reaction.id;
                return (
                  <button
                    key={reaction.id}
                    type="button"
                    aria-pressed={lockedReaction === reaction.id}
                    className={`reaction-chip ${isActive ? "is-active" : ""}`}
                    onMouseEnter={() => setHoveredReaction(reaction.id)}
                    onMouseLeave={() => setHoveredReaction(null)}
                    onClick={() => {
                      setCategory("all");
                      setLockedReaction((current) =>
                        current === reaction.id ? null : reaction.id
                      );
                    }}
                  >
                    <span>{reaction.label}</span>
                    <span className="reaction-chip__formula">
                      {reaction.formula}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <ul
          key={category}
          className="chem-grid mt-7"
          aria-label="Liste des technologies"
        >
          {visibleElements.map((skill, idx) => {
            const state = activeReaction
              ? activeReaction.elements.includes(skill.id)
                ? "linked"
                : "dimmed"
              : "default";

            return (
              <SkillTile
                key={skill.id}
                skill={skill}
                state={state}
                delay={idx * 24}
              />
            );
          })}
        </ul>

        <div className="mt-10 grid gap-4 md:grid-cols-3" data-reveal>
          {PRACTICE_GROUPS.map((group) => (
            <div key={group.title} className="practice-card manga-panel">
              <div className="flex items-center justify-between gap-2">
                <h3 className="practice-card__title">{group.title}</h3>
                <span className="practice-card__jp" aria-hidden="true">
                  {group.jp}
                </span>
              </div>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
