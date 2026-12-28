import type { CSSProperties } from "react";
import type { SkillElement } from "../data/content";
import { useSpotlightTilt } from "../lib/hooks";

interface SkillTileProps {
  skill: SkillElement;
  state: "default" | "linked" | "dimmed";
  delay: number;
}

export function SkillTile({ skill, state, delay }: SkillTileProps) {
  const tileRef = useSpotlightTilt<HTMLLIElement>(false);
  const Icon = skill.Icon;

  return (
    <li
      ref={tileRef}
      className={`chem-tile spotlight-surface ${
        state === "linked"
          ? "is-linked"
          : state === "dimmed"
            ? "is-dimmed"
            : ""
      }`}
      style={{ "--tile-delay": `${delay}ms` } as CSSProperties}
    >
      <div className="chem-tile__top">
        <span className="chem-tile__num">{skill.number}</span>
        <span className="chem-tile__icon" aria-hidden="true">
          {Icon ? <Icon /> : <span className="chem-tile__dot" />}
        </span>
      </div>
      <div className="chem-tile__sym">{skill.symbol}</div>
      <div className="chem-tile__name">{skill.name}</div>
      <div className="chem-tile__family">{skill.family}</div>
    </li>
  );
}
