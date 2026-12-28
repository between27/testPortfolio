import { MoonIcon, SunIcon } from "../assets/icons";
import type { Theme } from "../lib/hooks";

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isLight = theme === "light";
  const label = isLight ? "Passer au thème sombre" : "Passer au thème clair";

  return (
    <button
      type="button"
      className="icon-link theme-toggle"
      onClick={onToggle}
      aria-label={label}
      title={label}
    >
      {isLight ? (
        <MoonIcon className="text-lg" />
      ) : (
        <SunIcon className="text-lg" />
      )}
    </button>
  );
}
