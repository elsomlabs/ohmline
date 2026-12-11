"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { PROCESS, TABS } from "./content";
import { Label, prefersReducedMotion, Scramble, useInView } from "./primitives";
import s from "./ohmline.module.css";

const STEPS = PROCESS.steps;

/** Small looping video card with a red play square and kinetic type laid over it. */
function VideoDock({ step }: { step: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [wrapRef, inView] = useInView<HTMLDivElement>(0.3, true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (inView && !paused && !prefersReducedMotion()) v.play().catch(() => undefined);
    else v.pause();
  }, [inView, paused]);

  const words = STEPS[step].words;
  const lead = words.slice(0, -1).join(" ");
  const last = words[words.length - 1];

  return (
    <div ref={wrapRef} className={s.dock}>
      <p className={s.dockMeta}>
        <Label text={PROCESS.label} />
      </p>
      <div className={s.dockFrame}>
        <video
          ref={ref}
          className={s.dockVideo}
          src={PROCESS.dock.src}
          poster={PROCESS.dock.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={PROCESS.dock.label}
        />
        <div className={s.dockType} key={step} aria-hidden="true">
          <span className={s.dockLead}>{lead}</span>
          <span className={s.dockStack}>
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} style={{ animationDelay: `${0.12 + i * 0.07}s`, opacity: 1 - i * 0.16 }}>
                {last}
              </span>
            ))}
          </span>
        </div>
        <button
          type="button"
          className={s.dockPlay}
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play video" : "Pause video"}
          data-paused={paused || undefined}
        >
          <span aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/** Pinned black section: scrolling scrubs the pallet video through three steps. */
export function Process() {
  const pinRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const railRef = useRef<HTMLSpanElement>(null);
  const [step, setStep] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(0);

  useEffect(() => {
    const pin = pinRef.current;
    const video = videoRef.current;
    if (!pin || !video) return;
    let raf = 0;
    let shown = 0;
    let target = 0;
    const compute = () => {
      const rect = pin.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      target = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0;
    };
    const loop = () => {
      compute();
      shown += (target - shown) * 0.14;
      if (Math.abs(target - shown) < 0.0005) shown = target;
      if (video.duration) {
        const t = shown * (video.duration - 0.05);
        if (Math.abs(video.currentTime - t) > 0.012) video.currentTime = t;
      }
      if (barRef.current) barRef.current.style.transform = `scaleX(${shown})`;
      if (railRef.current) railRef.current.style.transform = `translate(-50%) scaleY(${shown})`;
      const next = Math.min(STEPS.length - 1, Math.floor(shown * STEPS.length * 0.999));
      setStep((cur) => (cur === next ? cur : next));
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(loop);
    });
    io.observe(pin);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className={s.process} id="process" aria-label="How it works">
      <div ref={pinRef} className={s.processPin}>
        <div className={s.processSticky}>
          <div className={s.processVideoWrap}>
            <video
              ref={videoRef}
              className={s.processVideo}
              src={PROCESS.video}
              poster={PROCESS.poster}
              muted
              playsInline
              preload="auto"
              aria-label="A pallet of mixed used batteries is sorted, graded and rebuilt into a tidy stack of second-life modules"
            />
          </div>

          <div className={s.processIndex} aria-hidden="true">
            <span className={s.processRail}>
              <span ref={railRef} className={s.processRailFill} />
            </span>
            <ol>
              {STEPS.map((st, i) => (
                <li key={st.title} data-active={i === step || undefined}>
                  <span className={s.processMarker} />
                  <span className={s.processNum}>0{i + 1}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className={s.processRight}>
            <VideoDock step={step} />
            <div className={s.processText} aria-live="polite">
              <p className={s.processTitle}>
                <Scramble key={step} text={STEPS[step].title} run />
              </p>
              <p className={s.processBody} key={`b${step}`}>
                {STEPS[step].body}
              </p>
            </div>
          </div>

          <span className={s.processProgress} aria-hidden="true">
            <span ref={barRef} />
          </span>
        </div>
      </div>

      <div className={s.processMobile}>
        <VideoDock step={mobileOpen} />
        <ul className={s.accordion} data-tone="dark">
          {STEPS.map((st, i) => (
            <li key={st.title} data-active={i === mobileOpen || undefined}>
              <button type="button" onClick={() => setMobileOpen(i)} aria-expanded={i === mobileOpen}>
                <span>{st.title}</span>
                <span className={s.plus} aria-hidden="true" />
              </button>
              <div className={s.accPanel}>
                <div>
                  <p>{st.body}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** White accordion beside a large photo that crossfades with a slow zoom. */
export function Tabs() {
  const [open, setOpen] = useState(0);
  return (
    <section className={s.tabs} aria-label="Services">
      <div className={s.tabsInner}>
        <ul className={`${s.accordion} ${s.tabsLeft}`} data-tone="light">
          {TABS.map((t, i) => (
            <li key={t.title} data-active={i === open || undefined}>
              <button type="button" onClick={() => setOpen(i)} aria-expanded={i === open}>
                <span>{t.title}</span>
                <span className={s.plus} aria-hidden="true" />
              </button>
              <div className={s.accPanel}>
                <div>
                  <p>{t.body}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className={s.tabsRight}>
          {TABS.map((t, i) => (
            <Image
              key={t.image.src}
              src={t.image.src}
              alt={t.image.alt}
              fill
              sizes="(min-width: 1000px) 60vw, 100vw"
              className={s.tabsImg}
              data-active={i === open || undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

