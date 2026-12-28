import { useEffect, useRef } from "react";
import { reducedMotion } from "../lib/hooks";

interface KiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  kind: "bond" | "ember";
  gold: boolean;
  alpha: number;
}

interface KiAuraCanvasProps {
  surge: boolean;
}

/**
 * Arrière-plan animé fusionnant liaisons moléculaires (Chimie → Code)
 * et braises d'aura Ki (inspiration shōnen / Dragon Ball).
 * Accélère et génère des arcs électriques discrets lorsque `surge` est actif.
 */
export function KiAuraCanvas({ surge }: KiAuraCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const surgeRef = useRef(surge);

  useEffect(() => {
    surgeRef.current = surge;
  }, [surge]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let kiColor = "#ffb72b";
    let accentColor = "#b9a0ff";
    let mutedColor = "#a49eb1";

    const pointer = { x: -9999, y: -9999 };
    const particles: KiParticle[] = [];

    const readThemeColors = () => {
      const style = getComputedStyle(document.documentElement);
      kiColor = style.getPropertyValue("--ki").trim() || "#ffb72b";
      accentColor = style.getPropertyValue("--accent").trim() || "#b9a0ff";
      mutedColor = style.getPropertyValue("--muted").trim() || "#a49eb1";
    };

    const initParticles = (w: number, h: number) => {
      particles.length = 0;
      const bondCount = w < 640 ? 10 : 18;
      const emberCount = w < 640 ? 14 : 26;

      for (let i = 0; i < bondCount; i += 1) {
        const angle = (i * 2.39996) % (Math.PI * 2);
        const speed = 0.16 + (i % 3) * 0.08;
        particles.push({
          x: ((i * 197 + 43) % Math.max(1, Math.floor(w - 40))) + 20,
          y: ((i * 131 + 29) % Math.max(1, Math.floor(h - 40))) + 20,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: i % 3 === 0 ? 3 : 2,
          kind: "bond",
          gold: i % 2 === 0,
          alpha: 0.4,
        });
      }

      for (let i = 0; i < emberCount; i += 1) {
        particles.push({
          x: ((i * 149 + 19) % Math.max(1, Math.floor(w))) ,
          y: ((i * 89 + 17) % Math.max(1, Math.floor(h))),
          vx: ((i % 5) - 2) * 0.08,
          vy: -(0.35 + (i % 6) * 0.16),
          size: 1.4 + (i % 3) * 0.9,
          kind: "ember",
          gold: i % 3 !== 0,
          alpha: 0.25 + (i % 4) * 0.14,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (particles.length === 0) initParticles(width, height);
    };

    const drawLightningBolt = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      color: string
    ) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      const segments = 4;
      for (let s = 1; s < segments; s += 1) {
        const t = s / segments;
        const jx = (Math.random() - 0.5) * 18;
        const jy = (Math.random() - 0.5) * 18;
        ctx.lineTo(x1 + (x2 - x1) * t + jx, y1 + (y2 - y1) * t + jy);
      }
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.3;
      ctx.globalAlpha = 0.55;
      ctx.stroke();
    };

    const drawFrame = (animate: boolean) => {
      const isSurge = surgeRef.current;
      const boost = isSurge ? 3.1 : 1;
      ctx.clearRect(0, 0, width, height);

      const bonds: KiParticle[] = [];

      for (const p of particles) {
        if (p.kind === "bond") {
          if (animate) {
            p.x += p.vx * (isSurge ? 1.8 : 1);
            p.y += p.vy * (isSurge ? 1.8 : 1);
            if (p.x < 12 || p.x > width - 12) p.vx *= -1;
            if (p.y < 12 || p.y > height - 12) p.vy *= -1;
            p.x = Math.max(12, Math.min(width - 12, p.x));
            p.y = Math.max(12, Math.min(height - 12, p.y));
          }
          bonds.push(p);
        } else {
          if (animate) {
            p.x += p.vx * boost;
            p.y += p.vy * boost;
            if (p.y < -12) {
              p.y = height + 10;
              p.x = Math.random() * width;
            }
            if (p.x < -10) p.x = width + 10;
            if (p.x > width + 10) p.x = -10;
          }

          // Braise montante (aura Ki)
          ctx.beginPath();
          const tailLen = isSurge ? p.size * 6.5 : p.size * 2.4;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 3, p.y + tailLen);
          ctx.strokeStyle = p.gold ? kiColor : accentColor;
          ctx.lineWidth = p.size;
          ctx.lineCap = "round";
          ctx.globalAlpha = isSurge ? Math.min(0.85, p.alpha * 1.6) : p.alpha;
          ctx.stroke();
        }
      }

      // Liaisons moléculaires entre nœuds + attraction curseur
      const bondDist = width < 640 ? 115 : 150;
      const pointerDist = 175;
      ctx.lineWidth = 1;

      for (let i = 0; i < bonds.length; i += 1) {
        const a = bonds[i];
        for (let j = i + 1; j < bonds.length; j += 1) {
          const b = bonds[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < bondDist) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = isSurge ? kiColor : mutedColor;
            ctx.globalAlpha = (1 - dist / bondDist) * (isSurge ? 0.28 : 0.14);
            ctx.stroke();
          }
        }

        const dm = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (dm < pointerDist) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = a.gold ? kiColor : accentColor;
          ctx.globalAlpha = (1 - dm / pointerDist) * 0.48;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.size, 0, Math.PI * 2);
        ctx.fillStyle = a.gold ? kiColor : accentColor;
        ctx.globalAlpha = isSurge ? 0.72 : 0.45;
        ctx.fill();
      }

      // Arcs électriques ponctuels pendant le Power-Up
      if (animate && isSurge && bonds.length > 3 && Math.random() < 0.24) {
        const a = bonds[Math.floor(Math.random() * bonds.length)];
        const b = bonds[Math.floor(Math.random() * bonds.length)];
        if (a !== b && Math.hypot(a.x - b.x, a.y - b.y) < 260) {
          drawLightningBolt(
            a.x,
            a.y,
            b.x,
            b.y,
            Math.random() > 0.4 ? kiColor : accentColor
          );
        }
      }

      ctx.globalAlpha = 1;
    };

    const tick = () => {
      if (!isVisible) {
        frame = 0;
        return;
      }
      drawFrame(true);
      frame = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom
      ) {
        pointer.x = event.clientX - rect.left;
        pointer.y = event.clientY - rect.top;
      } else {
        pointer.x = -9999;
        pointer.y = -9999;
      }
    };

    const onThemeChange = () => {
      readThemeColors();
      if (reducedMotion()) drawFrame(false);
    };

    readThemeColors();
    resize();

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              const visible = entries[0]?.isIntersecting ?? true;
              isVisible = visible;
              if (visible && !reducedMotion() && !frame) {
                frame = window.requestAnimationFrame(tick);
              }
            },
            { threshold: 0.01 }
          )
        : null;

    observer?.observe(canvas);

    if (reducedMotion()) {
      drawFrame(false);
    } else {
      frame = window.requestAnimationFrame(tick);
      window.addEventListener("mousemove", onPointerMove, { passive: true });
    }

    window.addEventListener("resize", resize);
    window.addEventListener("themechange", onThemeChange);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("resize", resize);
      window.removeEventListener("themechange", onThemeChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}
