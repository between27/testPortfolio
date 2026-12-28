import { useCallback, useEffect, useRef, useState } from "react";

export const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const finePointer = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export type Theme = "dark" | "light";

const THEME_KEY = "aboudebug-theme";

function readStoredTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  try {
    return window.localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

type DocumentWithTransition = Document & {
  startViewTransition?: (cb: () => void) => { finished: Promise<void> };
};

/** Thème clair / sombre, mémorisé dans le navigateur, avec transition douce. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readStoredTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "light" ? "#f6f2e8" : "#09080f");
    }

    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Stockage indisponible : le thème reste appliqué pour la session.
    }

    window.dispatchEvent(new CustomEvent("themechange", { detail: theme }));
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const apply = () =>
      setTheme((current) => (current === "dark" ? "light" : "dark"));

    const doc = document as DocumentWithTransition;
    if (!reducedMotion() && typeof doc.startViewTransition === "function") {
      doc.startViewTransition(apply);
    } else {
      apply();
    }
  }, []);

  return { theme, toggleTheme };
}

/**
 * Révèle une seule fois les éléments [data-reveal] à leur entrée dans le viewport.
 */
export function useReveal() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );

    if (!elements.length) return;

    if (!("IntersectionObserver" in window) || reducedMotion()) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

/** Met en évidence le lien de navigation de la section visible. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0] ?? "");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

/** Barre de progression de lecture, mise à jour sans re-render React. */
export function useScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const max = root.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (ref.current) {
        ref.current.style.transform = `scaleX(${progress})`;
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return ref;
}

/** Parallaxe subtile du visuel du hero, uniquement au pointeur. */
export function useHeroParallax() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion() || !finePointer()) return;

    let frame = 0;
    let x = 0;
    let y = 0;

    const apply = () => {
      frame = 0;
      element.style.setProperty("--px", x.toFixed(3));
      element.style.setProperty("--py", y.toFixed(3));
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    const onMove = (event: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      x = (event.clientX - rect.left) / rect.width - 0.5;
      y = (event.clientY - rect.top) / rect.height - 0.5;
      schedule();
    };

    const onLeave = () => {
      x = 0;
      y = 0;
      schedule();
    };

    element.addEventListener("mousemove", onMove);
    element.addEventListener("mouseleave", onLeave);

    return () => {
      element.removeEventListener("mousemove", onMove);
      element.removeEventListener("mouseleave", onLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return ref;
}

/** Effet magnétique léger sur un bouton / CTA (Option A). */
export function useMagnetic<T extends HTMLElement>(strength = 0.22) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || !finePointer()) return;

    let frame = 0;
    let tx = 0;
    let ty = 0;

    const apply = () => {
      frame = 0;
      el.style.setProperty("--mag-x", `${tx.toFixed(1)}px`);
      el.style.setProperty("--mag-y", `${ty.toFixed(1)}px`);
    };

    const onMove = (event: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      tx = (event.clientX - (rect.left + rect.width / 2)) * strength;
      ty = (event.clientY - (rect.top + rect.height / 2)) * strength;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    const onLeave = () => {
      tx = 0;
      ty = 0;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [strength]);

  return ref;
}

/** Halo spotlight suiveur + léger tilt 3D optionnel (Option A). */
export function useSpotlightTilt<T extends HTMLElement>(withTilt = false) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !finePointer()) return;

    let frame = 0;
    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;

    const apply = () => {
      frame = 0;
      el.style.setProperty("--mx", `${mx.toFixed(1)}px`);
      el.style.setProperty("--my", `${my.toFixed(1)}px`);
      if (withTilt && !reducedMotion()) {
        el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
        el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      }
    };

    const onMove = (event: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      mx = event.clientX - rect.left;
      my = event.clientY - rect.top;
      if (withTilt) {
        rx = (my / rect.height - 0.5) * -5.5;
        ry = (mx / rect.width - 0.5) * 5.5;
      }
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    const onLeave = () => {
      rx = 0;
      ry = 0;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [withTilt]);

  return ref;
}

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+#";

/** Déchiffrement typographique fluide au chargement et sur interaction (Option C). */
export function useTextScramble(phrases: readonly string[]) {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState(phrases[0] ?? "");
  const timerRef = useRef<number | null>(null);

  const runScramble = useCallback((target: string) => {
    if (timerRef.current) window.clearInterval(timerRef.current);

    if (reducedMotion()) {
      setDisplay(target);
      return;
    }

    let step = 0;
    const total = target.length * 2;
    timerRef.current = window.setInterval(() => {
      const revealed = Math.floor(step / 2);
      const next = target
        .split("")
        .map((char, idx) => {
          if (char === " " || char === "·" || idx < revealed) return char;
          return SCRAMBLE_CHARS[(idx + step * 3) % SCRAMBLE_CHARS.length];
        })
        .join("");

      setDisplay(next);
      step += 1;
      if (step > total) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        timerRef.current = null;
        setDisplay(target);
      }
    }, 24);
  }, []);

  useEffect(() => {
    const startDelay = window.setTimeout(() => {
      runScramble(phrases[0] ?? "");
    }, 360);

    return () => {
      window.clearTimeout(startDelay);
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [phrases, runScramble]);

  const cycle = useCallback(() => {
    const nextIdx = (index + 1) % phrases.length;
    setIndex(nextIdx);
    runScramble(phrases[nextIdx] ?? "");
  }, [index, phrases, runScramble]);

  const replay = useCallback(() => {
    runScramble(phrases[index] ?? "");
  }, [index, phrases, runScramble]);

  return { display, cycle, replay };
}

/**
 * Pilote le rail lumineux d'une timeline au rythme du défilement (Option C).
 * Active les jalons au fur et à mesure que le rail les atteint.
 */
export function useScrollTimeline() {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;

    const items = Array.from(list.querySelectorAll<HTMLLIElement>(".tl-item"));

    if (reducedMotion()) {
      list.style.setProperty("--rail-progress", "1");
      items.forEach((item) => item.classList.add("is-reached"));
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = list.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.72;
      const raw = (triggerY - rect.top) / Math.max(1, rect.height);
      const progress = Math.min(1, Math.max(0, raw));
      list.style.setProperty("--rail-progress", progress.toFixed(4));

      items.forEach((item) => {
        const itemTop = item.getBoundingClientRect().top + 28;
        item.classList.toggle("is-reached", itemTop <= triggerY);
      });
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return ref;
}
