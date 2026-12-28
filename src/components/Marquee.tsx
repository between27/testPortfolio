import { StarIcon } from "../assets/icons";
import { MARQUEE_ITEMS } from "../data/content";

export function Marquee() {
  const group = (key: string) => (
    <div className="marquee__group" key={key}>
      {MARQUEE_ITEMS.map((item, index) => (
        <span className="marquee__item" key={`${key}-${item}-${index}`}>
          <span>{item}</span>
          <StarIcon className="marquee__star" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {group("a")}
        {group("b")}
      </div>
    </div>
  );
}
