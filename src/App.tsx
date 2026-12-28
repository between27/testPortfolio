import { useCallback, useEffect, useState } from "react";
import { CommandPalette } from "./components/CommandPalette";
import { Marquee } from "./components/Marquee";
import { Nav } from "./components/Nav";
import { SiteFooter } from "./components/SiteFooter";
import { useReveal, useTheme } from "./lib/hooks";
import { Hero } from "./sections/Hero";
import { Journey } from "./sections/Journey";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";

function App() {
  useReveal();
  const { theme, toggleTheme } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [kiSurge, setKiSurge] = useState(false);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);
  const toggleKiSurge = useCallback(() => setKiSurge((value) => !value), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((current) => !current);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>

      <Nav
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenPalette={openPalette}
      />

      <main id="contenu">
        <Hero kiSurge={kiSurge} onToggleKiSurge={toggleKiSurge} />
        <Marquee />
        <Skills />
        <Journey />
        <Projects />
      </main>

      <SiteFooter onOpenPalette={openPalette} />

      <CommandPalette
        open={paletteOpen}
        onClose={closePalette}
        theme={theme}
        onToggleTheme={toggleTheme}
        kiSurge={kiSurge}
        onToggleKiSurge={toggleKiSurge}
      />
    </>
  );
}

export default App;
