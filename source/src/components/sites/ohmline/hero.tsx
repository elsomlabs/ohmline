"use client";

import { Fragment, useEffect, useRef, useState } from "react";

import { HERO, STATEMENT } from "./content";
import { ArrowSquare, Pill, prefersReducedMotion, Scramble, useInView } from "./primitives";
import s from "./ohmline.module.css";

type Panel = (typeof HERO)[number];

/** Builds the soft-edged hole: clear in the middle, fading to solid between 20% and 70% of the radius. */
function xrayMask(x: number, y: number, radius: number) {
  if (radius < 1) return "none";
  const stops: string[] = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    const u = Math.min(1, Math.max(0, (t - 0.2) / 0.5));
    const a = 1 - Math.pow(1 - u, 3);
    const pos = (t * radius).toFixed(1);
    stops.push(a <= 0.001 ? `transparent ${pos}px` : a >= 0.999 ? `#000 ${pos}px` : `rgba(0,0,0,${a.toFixed(3)}) ${pos}px`);
  }
  return `radial-gradient(circle at ${x.toFixed(1)}px ${y.toFixed(1)}px, ${stops.join(", ")})`;
}

function HeroSide({ panel, ready }: { panel: Panel; ready: boolean }) {
  const sideRef = useRef<HTMLAnchorElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const [hoverCount, setHoverCount] = useState(0);

  useEffect(() => {
    const side = sideRef.current;
    const surface = surfaceRef.current;
    if (!side || !surface) return;

    const state = { x: 0, y: 0, tx: 0, ty: 0, scale: 0, target: 0, from: 0, start: 0, raf: 0, auto: false, autoStart: 0 };
    const DURATION = 400;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = prefersReducedMotion();

    const paint = () => {
      const r = Math.max(window.innerHeight, 600) * state.scale;
      const mask = xrayMask(state.x, state.y, r);
      surface.style.maskImage = mask;
      surface.style.webkitMaskImage = mask;
    };

    const loop = (now: number) => {
      if (state.auto) {
        // Touch screens: the lens drifts across the panel by itself.
        const t = (now - state.autoStart) / 1000;
        const rect = side.getBoundingClientRect();
        state.tx = rect.width * (0.5 + 0.32 * Math.sin(t * 0.55));
        state.ty = rect.height * (0.45 + 0.12 * Math.sin(t * 0.9));
      }
      state.x += (state.tx - state.x) * 0.22;
      state.y += (state.ty - state.y) * 0.22;
      const p = Math.min(1, (now - state.start) / DURATION);
      const e = state.target > state.from ? 1 - (1 - p) * (1 - p) : p * p;
      state.scale = state.from + (state.target - state.from) * e;
      paint();
      const settled = p >= 1 && Math.abs(state.tx - state.x) < 0.5 && Math.abs(state.ty - state.y) < 0.5;
      if (!settled || state.auto || state.scale > 0) state.raf = requestAnimationFrame(loop);
      else state.raf = 0;
      if (state.scale === 0 && p >= 1 && !state.auto) {
        surface.style.maskImage = "none";
        surface.style.webkitMaskImage = "none";
        cancelAnimationFrame(state.raf);
        state.raf = 0;
      }
    };
    const kick = () => {
      if (!state.raf) state.raf = requestAnimationFrame(loop);
    };
    const animateTo = (target: number) => {
      state.from = state.scale;
      state.target = target;
      state.start = performance.now();
      kick();
    };
    const setPoint = (e: PointerEvent, snap = false) => {
      const rect = side.getBoundingClientRect();
      state.tx = e.clientX - rect.left;
      state.ty = e.clientY - rect.top;
      if (snap) {
        state.x = state.tx;
        state.y = state.ty;
      }
    };

    if (reduced) return;

    if (canHover) {
      const enter = (e: PointerEvent) => {
        if (window.innerWidth < 1000) return;
        setPoint(e, true);
        animateTo(1);
      };
      const move = (e: PointerEvent) => setPoint(e);
      const leave = () => animateTo(0);
      side.addEventListener("pointerenter", enter);
      side.addEventListener("pointermove", move);
      side.addEventListener("pointerleave", leave);
      return () => {
        side.removeEventListener("pointerenter", enter);
        side.removeEventListener("pointermove", move);
        side.removeEventListener("pointerleave", leave);
        cancelAnimationFrame(state.raf);
      };
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          state.auto = true;
          state.autoStart = performance.now() - 1500;
          animateTo(0.55);
        } else {
          state.auto = false;
          animateTo(0);
        }
      },
      { threshold: 0.5 },
    );
    io.observe(side);
    return () => {
      io.disconnect();
      cancelAnimationFrame(state.raf);
    };
  }, []);

  return (
    <a
      ref={sideRef}
      href={`#${panel.id === "suppliers" ? "process" : "categories"}`}
      id={panel.id}
      className={s.heroSide}
      data-tone={panel.tone}
      data-ready={ready || undefined}
      onMouseEnter={() => {
        setHover(true);
        setHoverCount((n) => n + 1);
      }}
      onMouseLeave={() => setHover(false)}
      aria-label={`${panel.title}: ${panel.subtitle}`}
    >
      <div className={s.xray} aria-hidden="true">
        <div className={s.xrayReveal} style={{ backgroundImage: `url(${panel.xray})` }} />
        <div ref={surfaceRef} className={s.xraySurface} style={{ backgroundImage: `url(${panel.surface})` }} />
      </div>
      <div className={s.heroContent}>
        <div className={s.heroText}>
          <div className={s.heroTextInner}>
            <h2 className={s.heroTitle}>
              <span>{panel.title}</span>
            </h2>
            <p className={s.heroSubtitle} data-show={hover || undefined}>
              <Scramble key={hoverCount} text={panel.subtitle} run={hover} />
            </p>
          </div>
          <div className={s.heroPills}>
            {panel.tags.map((t) => (
              <Pill key={t}>{t}</Pill>
            ))}
          </div>
        </div>
        <ArrowSquare className={s.heroArrow} />
      </div>
    </a>
  );
}

export function Hero() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const on = () => setReady(true);
    if (!document.documentElement.dataset.ohmLoading) {
      const id = window.setTimeout(on, 50);
      window.addEventListener("ohm:ready", on);
      return () => {
        clearTimeout(id);
        window.removeEventListener("ohm:ready", on);
      };
    }
    window.addEventListener("ohm:ready", on);
    return () => window.removeEventListener("ohm:ready", on);
  }, []);

  return (
    <section className={s.hero} id="top" aria-label="Who we work with">
      {HERO.map((p) => (
        <HeroSide key={p.id} panel={p} ready={ready} />
      ))}
    </section>
  );
}

/**
 * Centred statement on three lines: the opening words, the red word on its own line
 * (swapping behind a red wipe), then the rest of the sentence. Lines rise in.
 */
export function Statement() {
  const [ref, inView] = useInView<HTMLElement>(0.35);
  const [index, setIndex] = useState(0);
  const [wipe, setWipe] = useState<"idle" | "cover" | "reveal">("idle");
  const measureRef = useRef<HTMLSpanElement>(null);
  const [width, setWidth] = useState<number | null>(null);

  useEffect(() => {
    if (!inView || prefersReducedMotion()) return;
    let t1 = 0;
    let t2 = 0;
    const id = window.setInterval(() => {
      setWipe("cover");
      t1 = window.setTimeout(() => {
        setIndex((i) => (i + 1) % STATEMENT.words.length);
        setWipe("reveal");
        t2 = window.setTimeout(() => setWipe("idle"), 420);
      }, 420);
    }, 2600);
    return () => {
      clearInterval(id);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [inView]);

  useEffect(() => {
    const m = measureRef.current;
    if (!m) return;
    const measure = () => setWidth(m.getBoundingClientRect().width);
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [index]);

  const word = STATEMENT.words[index];
  const before = STATEMENT.before.split(" ");
  const after = STATEMENT.after.split(" ");
  let n = 0;
  const w = (text: string, i: number, all: string[]) => (
    <Fragment key={`${text}-${i}`}>
      <span className={s.stWord} style={{ transitionDelay: `${(n++ * 0.025).toFixed(3)}s` }}>
        <span>{text}</span>
      </span>
      {i < all.length - 1 ? " " : null}
    </Fragment>
  );

  return (
    <section ref={ref} className={s.statement} data-in={inView || undefined}>
      <h2 className={s.statementText}>
        {before.map(w)}
        {/* The changing word sits on its own line so the text around it never moves. */}
        <br />
        <span className={s.stWord} style={{ transitionDelay: `${(n++ * 0.025).toFixed(3)}s` }}>
          <span>
            <span className={s.rotator} style={width ? { width } : undefined} data-wipe={wipe}>
              <span className={s.rotatorWord}>{word}</span>
              <span className={s.rotatorWipe} aria-hidden="true" />
              <span ref={measureRef} className={s.rotatorMeasure} aria-hidden="true">
                {word}
              </span>
            </span>
          </span>
        </span>
        <br />
        {after.map(w)}
      </h2>
    </section>
  );
}

