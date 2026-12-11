"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import s from "./ohmline.module.css";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True once the element has entered the viewport (or always, with `repeat`, while it is in it). */
export function useInView<T extends Element>(threshold = 0.25, repeat = false) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (!repeat) io.disconnect();
        } else if (repeat) {
          setInView(false);
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, repeat]);
  return [ref, inView] as const;
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#+-_";

/**
 * Text that resolves left to right through random glyphs each time `run` changes to true.
 * Renders the final string for assistive tech and keeps width stable with a hidden copy.
 */
export function Scramble({
  text,
  run,
  className,
  speed = 1,
}: {
  text: string;
  run: boolean;
  className?: string;
  speed?: number;
}) {
  const [shown, setShown] = useState(text);
  const frame = useRef(0);

  useEffect(() => {
    if (!run || prefersReducedMotion()) return;
    const start = performance.now();
    const duration = (260 + text.length * 26) / speed;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const settled = Math.floor(p * text.length);
      let out = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (i < settled || ch === " ") out += ch;
        else if (i < settled + 6) out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
        else out += " ";
      }
      setShown(out);
      if (p < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [run, text, speed]);

  return (
    <span className={`${s.scramble} ${className ?? ""}`} aria-label={text}>
      <span aria-hidden="true" className={s.scrambleSizer}>
        {text}
      </span>
      <span aria-hidden="true" className={s.scrambleLive}>
        {shown}
      </span>
    </span>
  );
}

/** Mono label with the red square, scrambling in when it scrolls into view. */
export function Label({ text, indicator = true, className }: { text: string; indicator?: boolean; className?: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.6);
  return (
    <span ref={ref} className={`${s.label} ${className ?? ""}`}>
      {indicator && <span className={s.labelDot} aria-hidden="true" />}
      <Scramble text={text} run={inView} />
    </span>
  );
}

/** Hover-triggered scramble for nav links and small mono links. */
export function HoverScramble({ text }: { text: string }) {
  const [n, setN] = useState(0);
  return (
    <span onMouseEnter={() => setN((v) => v + 1)} className={s.hoverScramble}>
      <Scramble key={n} text={text} run={n > 0} speed={1.6} />
    </span>
  );
}

/** Red square with a drawn arrow, as on every Registix-style call to action. */
export function ArrowSquare({ className, rotate = -45 }: { className?: string; rotate?: number }) {
  return (
    <span className={`${s.arrowSquare} ${className ?? ""}`} aria-hidden="true">
      <span className={s.arrowSquareArrow} style={{ "--rot": `${rotate}deg` } as CSSProperties}>
        <span className={s.arrowHead} />
        <span className={s.arrowLine} />
      </span>
    </span>
  );
}

function RollText({ text }: { text: string }) {
  return (
    <span className={s.roll} aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <span key={i} aria-hidden="true" style={{ transitionDelay: `${i * 10}ms` }}>
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}

/** Button whose letters roll up on hover; the background insets slightly. Optional red arrow square. */
export function RollButton({
  href,
  children,
  arrow = false,
  variant = "dark",
  className,
}: {
  href: string;
  children: string;
  arrow?: boolean;
  variant?: "dark" | "text";
  className?: string;
}) {
  return (
    <a href={href} className={`${s.rollBtn} ${className ?? ""}`} data-variant={variant} data-arrow={arrow || undefined}>
      {variant === "dark" && <span className={s.rollBtnBg} aria-hidden="true" />}
      <RollText text={children} />
      {arrow && <ArrowSquare className={s.rollBtnArrow} />}
    </a>
  );
}

/** Outlined square prev/next pair. */
export function NavPair({
  onPrev,
  onNext,
  label,
  className,
}: {
  onPrev: () => void;
  onNext: () => void;
  label: string;
  className?: string;
}) {
  return (
    <div className={`${s.navPair} ${className ?? ""}`}>
      <button type="button" className={s.pairBtn} data-dir="prev" onClick={onPrev} aria-label={`Previous ${label}`} />
      <button type="button" className={s.pairBtn} data-dir="next" onClick={onNext} aria-label={`Next ${label}`} />
    </div>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  return <span className={s.pill}>{children}</span>;
}

/** Ohmline mark: a chamfered bolt, the same angle as the 40px bevels. */
export function BoltMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 40" className={className} aria-hidden="true">
      <path d="M17 0h29L33 15h13L14 40l7-16H2Z" fill="currentColor" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`${s.wordmark} ${className ?? ""}`} aria-label="Ohmline">
      <span aria-hidden="true">OHMLINE</span>
    </span>
  );
}

