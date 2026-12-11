"use client";

import Lenis from "lenis";
import { useEffect, useRef, useState } from "react";

import { NAV, PRELOADER_FRAMES } from "./content";
import { BoltMark, HoverScramble, prefersReducedMotion, Wordmark } from "./primitives";
import s from "./ohmline.module.css";

declare global {
  interface Window {
    __ohmLenis?: Lenis;
  }
}

/** Lenis smooth scrolling for the whole page, paused while the preloader is up. */
export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), anchors: true });
    window.__ohmLenis = lenis;
    let id = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      delete window.__ohmLenis;
    };
  }, []);
  return null;
}

const FRAME_MS = 620;

/** White intro: product renders swap with a motion-blur cut, then the sheet lifts away. */
export function Preloader() {
  const [frame, setFrame] = useState(0);
  const [phase, setPhase] = useState<"play" | "lift" | "done">("play");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    if (prefersReducedMotion()) {
      const id = requestAnimationFrame(() => setPhase("done"));
      return () => cancelAnimationFrame(id);
    }
    document.documentElement.dataset.ohmLoading = "true";
    const t = timers.current;
    PRELOADER_FRAMES.forEach((_, i) => {
      if (i > 0) t.push(window.setTimeout(() => setFrame(i), 350 + i * FRAME_MS));
    });
    t.push(window.setTimeout(() => setPhase("lift"), 350 + PRELOADER_FRAMES.length * FRAME_MS + 200));
    return () => t.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (phase === "lift") {
      delete document.documentElement.dataset.ohmLoading;
      window.dispatchEvent(new Event("ohm:ready"));
      const id = window.setTimeout(() => setPhase("done"), 950);
      return () => clearTimeout(id);
    }
    if (phase === "done") {
      delete document.documentElement.dataset.ohmLoading;
      window.dispatchEvent(new Event("ohm:ready"));
    }
  }, [phase]);

  const skip = () => {
    timers.current.forEach(clearTimeout);
    setPhase("lift");
  };

  if (phase === "done") return null;

  return (
    <div className={s.preloader} data-phase={phase} aria-hidden={phase === "lift"}>
      <div className={s.preFrame}>
        {PRELOADER_FRAMES.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element -- intro frames swap faster than next/image can schedule
          <img
            key={src}
            src={src}
            alt=""
            className={s.preImg}
            data-state={i === frame ? "in" : i < frame ? "out" : "wait"}
            decoding="async"
          />
        ))}
      </div>
      <button type="button" className={s.preSkip} onClick={skip}>
        <span className={s.preSkipText}>Skip intro</span>
        <span className={s.preSkipChevron} aria-hidden="true" />
      </button>
    </div>
  );
}

/** Floating bar: full width over the hero, narrows to a compact capsule with the bolt mark once you scroll. */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={s.nav} data-scrolled={scrolled || undefined} data-open={open || undefined}>
      <div className={s.navScrim} onClick={() => setOpen(false)} aria-hidden="true" />
      <div className={s.navWidth}>
        <div className={s.navBar}>
          <div className={s.navTop}>
            <a href="#top" className={s.navLogo} aria-label="Ohmline home">
              <Wordmark className={s.navWord} />
              <BoltMark className={s.navMark} />
            </a>
            <nav className={s.navDesktop} aria-label="Main">
              <ul className={s.navLinks}>
                {NAV.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className={s.navLink}>
                      <HoverScramble text={l.label} />
                    </a>
                  </li>
                ))}
              </ul>
              <div className={s.navButtons}>
                <a href={NAV.contact.href} className={s.navBtn} data-tone="red">
                  {NAV.contact.label}
                </a>
                <a href={NAV.shop.href} className={s.navBtn} data-tone="grey">
                  {NAV.shop.label}
                </a>
              </div>
            </nav>
            <button
              type="button"
              className={s.navToggle}
              aria-expanded={open}
              aria-controls="ohm-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
          <div className={s.navBottom} id="ohm-menu">
            <div className={s.navBottomInner}>
              <ul>
                {NAV.links.map((l, i) => (
                  <li key={l.href} style={{ transitionDelay: open ? `${0.35 + i * 0.06}s` : "0s" }}>
                    <a href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className={s.navBottomButtons}>
                <a href={NAV.contact.href} className={s.navBtn} data-tone="red" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
                  {NAV.contact.label}
                </a>
                <a href={NAV.shop.href} className={s.navBtn} data-tone="grey" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
                  {NAV.shop.label}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

