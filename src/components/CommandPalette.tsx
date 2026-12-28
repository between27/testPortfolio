import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRightIcon,
  BoltIcon,
  CloseIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
} from "../assets/icons";
import { GithubIcon, LinkedinIcon } from "../assets/svgs";
import { NAV_LINKS, PROFILE } from "../data/content";
import type { Theme } from "../lib/hooks";

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  group: "Navigation" | "Actions" | "Liens";
  keywords: string;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: Theme;
  onToggleTheme: () => void;
  kiSurge: boolean;
  onToggleKiSurge: () => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  kiSurge,
  onToggleKiSurge,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<CommandItem[]>(() => {
    const go = (id: string) => {
      onClose();
      window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      });
    };

    const items: CommandItem[] = [
      ...NAV_LINKS.map((link) => ({
        id: `nav-${link.id}`,
        label: `Aller à ${link.label}`,
        hint: link.episode,
        group: "Navigation" as const,
        keywords: `${link.label} ${link.id} ${link.jp} section chapitre`,
        run: () => go(link.id),
      })),
      {
        id: "nav-contact",
        label: "Aller à Contact",
        hint: "最終話",
        group: "Navigation",
        keywords: "contact email echanger message",
        run: () => go("contact"),
      },
      {
        id: "action-ki",
        label: kiSurge
          ? "Désactiver la surcharge Ki"
          : "Activer le Power-Up Ki (Aura)",
        hint: "Power-Up",
        group: "Actions",
        keywords: "ki aura dragon ball saiyan power up animation",
        run: () => {
          onToggleKiSurge();
          onClose();
        },
      },
      {
        id: "action-theme",
        label:
          theme === "light"
            ? "Passer en Mode Aura Sombre"
            : "Passer en Mode Manga Papier (Clair)",
        hint: "Thème",
        group: "Actions",
        keywords: "theme dark light sombre clair manga papier aura",
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: "link-linkedin",
        label: "Ouvrir mon profil LinkedIn",
        hint: "Externe",
        group: "Liens",
        keywords: "linkedin reseau profil contact",
        run: () => {
          window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "link-github",
        label: `Ouvrir GitHub (@${PROFILE.githubUsername})`,
        hint: "Externe",
        group: "Liens",
        keywords: "github code repos between27 open source",
        run: () => {
          window.open(PROFILE.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];

    if (PROFILE.email) {
      items.splice(items.length - 2, 0, {
        id: "action-email",
        label: `Copier ${PROFILE.email}`,
        hint: "Presse-papiers",
        group: "Actions",
        keywords: "email mail copier adresse contact",
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          onClose();
        },
      });
    }

    return items;
  }, [kiSurge, onClose, onToggleKiSurge, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setSelectedIndex(0);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => {
      document.body.style.overflow = prevOverflow;
      window.cancelAnimationFrame(raf);
    };
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!open) return null;

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
      );
    } else if (event.key === "Enter" && filtered[selectedIndex]) {
      event.preventDefault();
      filtered[selectedIndex].run();
    }
  };

  return (
    <div
      className="cmdk-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Terminal de navigation rapide"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={onKeyDown}
    >
      <div className="cmdk-dialog">
        <div className="cmdk-header">
          <SearchIcon className="cmdk-search-icon" />
          <input
            ref={inputRef}
            type="text"
            className="cmdk-input"
            placeholder="Aller à un chapitre, charger le Ki, basculer Manga Papier…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Rechercher une commande"
          />
          <button
            type="button"
            className="cmdk-close"
            onClick={onClose}
            aria-label="Fermer la palette"
          >
            <CloseIcon className="text-sm" />
          </button>
        </div>

        <ul className="cmdk-list" role="listbox">
          {filtered.length === 0 ? (
            <li className="cmdk-empty">Aucun résultat pour « {query} »</li>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <li key={item.id} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    className={`cmdk-item ${isSelected ? "is-selected" : ""}`}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={item.run}
                  >
                    <span className="cmdk-item__left">
                      {item.id === "action-ki" ? (
                        <BoltIcon className="text-sm text-[var(--ki)]" />
                      ) : item.id === "action-theme" ? (
                        theme === "light" ? (
                          <MoonIcon className="text-sm text-accent" />
                        ) : (
                          <SunIcon className="text-sm text-[var(--ki)]" />
                        )
                      ) : item.id === "link-github" ? (
                        <GithubIcon className="text-sm text-accent" />
                      ) : item.id === "link-linkedin" ? (
                        <LinkedinIcon className="text-sm text-accent" />
                      ) : (
                        <span className="cmdk-item__dot" aria-hidden="true" />
                      )}
                      <span>{item.label}</span>
                    </span>
                    <span className="cmdk-item__right">
                      <span className="cmdk-item__hint">{item.hint}</span>
                      {item.group === "Liens" ? (
                        <ArrowUpRightIcon className="text-xs opacity-70" />
                      ) : null}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="cmdk-footer" aria-hidden="true">
          <span>CAPSULE TERMINAL</span>
          <span>↑↓ naviguer · ↵ valider · ESC</span>
        </div>
      </div>
    </div>
  );
}
