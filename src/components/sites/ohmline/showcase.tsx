"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { CATEGORIES, CTA, FOOTER, MARQUEE, PARTNERS, STORIES, TESTIMONIALS, type BrandStyle } from "./content";
import { BoltMark, Label, NavPair, prefersReducedMotion, RollButton, Scramble, useInView, Wordmark } from "./primitives";
import s from "./ohmline.module.css";

/* ---------- Logo marquee ---------- */

function BrandGlyph({ style }: { style: BrandStyle }) {
  const common = { className: s.brandIcon, viewBox: "0 0 24 24", "aria-hidden": true } as const;
  switch (style) {
    case "wide":
      return (
        <svg {...common}>
          <path d="M2 4h20l-6 8 6 8H2l6-8z" fill="currentColor" />
        </svg>
      );
    case "round":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="3" />
          <circle cx="12" cy="12" r="3.5" fill="currentColor" />
        </svg>
      );
    case "serif":
      return (
        <svg {...common}>
          <path d="M12 2 22 12 12 22 2 12Z" fill="none" stroke="currentColor" strokeWidth="2.4" />
        </svg>
      );
    case "stencil":
      return (
        <svg {...common}>
          <path d="M2 2h9v9H2zM13 2h9v9h-9zM2 13h9v9H2z" fill="currentColor" />
        </svg>
      );
    case "italic":
      return (
        <svg {...common}>
          <path d="M8 2h14L16 22H2z" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M3 3h18v4H3zM3 10h12v4H3zM3 17h18v4H3z" fill="currentColor" />
        </svg>
      );
  }
}

function MarqueeBand({ items, dir }: { items: readonly { name: string; style: BrandStyle }[]; dir: 1 | -1 }) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || prefersReducedMotion()) return;
    let x = 0;
    let lastY = window.scrollY;
    let velocity = 0;
    let heading = 1;
    let raf = 0;
    let visible = false;
    const loop = () => {
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      if (dy !== 0) heading = dy > 0 ? 1 : -1;
      velocity += (Math.min(40, Math.abs(dy)) - velocity) * 0.1;
      const half = track.scrollWidth / 2;
      x -= (0.6 + velocity * 0.35) * dir * heading;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      if (visible) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    });
    io.observe(track);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [dir]);

  const row = [...items, ...items];
  return (
    <div className={s.marquee}>
      <div ref={trackRef} className={s.marqueeTrack}>
        {[0, 1].map((copy) => (
          <div key={copy} className={s.marqueeSet} aria-hidden={copy === 1 || undefined}>
            {row.map((b, i) => (
              <span key={`${b.name}-${i}`} className={s.brand} data-style={b.style}>
                <BrandGlyph style={b.style} />
                <span>{b.name}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function LogoMarquee() {
  return (
    <section className={s.logos} aria-label={MARQUEE.title}>
      <h2 className={s.logosTitle}>{MARQUEE.title}</h2>
      <div className={s.logosBands}>
        <MarqueeBand items={MARQUEE.top} dir={1} />
        <MarqueeBand items={MARQUEE.bottom} dir={-1} />
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */

export function Testimonials() {
  const [i, setI] = useState(0);
  const n = TESTIMONIALS.length;
  const t = TESTIMONIALS[i];
  return (
    <section className={s.quotes} aria-label="What partners say">
      <div className={s.quoteCard}>
        <div className={s.quoteLeft}>
          <blockquote className={s.quoteText} key={i}>
            {t.quote.split(" ").map((word, k) => (
              <span key={k} style={{ animationDelay: `${k * 0.018}s` }}>
                {word}{" "}
              </span>
            ))}
          </blockquote>
          <div className={s.quoteFoot}>
            <NavPair onPrev={() => setI((i - 1 + n) % n)} onNext={() => setI((i + 1) % n)} label="testimonial" />
            <p className={s.quoteWho} key={`w${i}`}>
              <span>{t.name}</span>
              <span>{t.org}</span>
            </p>
          </div>
        </div>
        <div className={s.quoteRight}>
          {TESTIMONIALS.map((q, k) => (
            <Image
              key={q.image.src + k}
              src={q.image.src}
              alt={q.image.alt}
              fill
              sizes="(min-width: 1000px) 600px, 100vw"
              className={s.quoteImg}
              data-active={k === i || undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Product categories ---------- */

export function Categories() {
  const items = CATEGORIES.items;
  const [i, setI] = useState(0);
  const [ref, inView] = useInView<HTMLElement>(0.25);
  const n = items.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);
  const active = items[i];

  return (
    <section ref={ref} className={s.cats} id="categories" aria-label="What we take">
      <div className={s.catsGrid}>
        <div className={s.catsDesc}>
          <Label text={CATEGORIES.label} />
          <ul className={s.catsList}>
            {items.map((c, k) => (
              <li key={c.title} data-active={k === i || undefined}>
                <button type="button" onClick={() => setI(k)} aria-pressed={k === i}>
                  {c.title}
                </button>
                <div className={s.catsListPanel}>
                  <div>
                    <p>{c.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className={s.catsMedia}>
          <span className={s.catsCorner} data-pos="tl" aria-hidden="true" />
          <span className={s.catsCorner} data-pos="tr" aria-hidden="true" />
          <svg className={s.catsDial} viewBox="-100 -100 200 200" aria-hidden="true" style={{ "--turn": `${i * -30}deg` } as CSSProperties}>
            {Array.from({ length: 72 }, (_, k) => (
              <line key={k} x1="0" y1={k % 6 === 0 ? -96 : -92} x2="0" y2="-88" transform={`rotate(${k * 5})`} />
            ))}
          </svg>
          <div className={s.catsStage}>
            {items.map((c, k) => (
              <Image
                key={c.image}
                src={c.image}
                alt={k === i ? c.title : ""}
                fill
                sizes="(min-width: 1000px) 40vw, 80vw"
                className={s.catsImg}
                data-state={k === i ? "in" : "out"}
                priority={k === 0 && inView}
              />
            ))}
          </div>
          <ul className={s.catsSub} key={i}>
            {active.list.map((l, k) => (
              <li key={l} style={{ animationDelay: `${k * 0.05}s` }}>
                {l}
              </li>
            ))}
          </ul>
          <p className={s.catsCount} aria-hidden="true">
            <Scramble key={i} text={`0${i + 1} / 0${n}`} run />
          </p>
          <NavPair onPrev={() => go(-1)} onNext={() => go(1)} label="category" className={s.catsNav} />
        </div>
      </div>
    </section>
  );
}

/* ---------- Stories ---------- */

export function Stories() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = sectionRef.current;
    const track = trackRef.current;
    if (!sec || !track || prefersReducedMotion()) return;
    let raf = 0;
    let shown = 0;
    const loop = () => {
      const r = sec.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight + r.height)));
      const max = Math.max(0, track.scrollWidth - track.clientWidth + 80);
      const target = -p * max;
      shown += (target - shown) * 0.12;
      track.style.transform = `translate3d(${shown.toFixed(1)}px,0,0)`;
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting && window.innerWidth >= 1000) raf = requestAnimationFrame(loop);
      else track.style.transform = "";
    });
    io.observe(sec);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={sectionRef} className={s.stories} id="company" aria-label={STORIES.title}>
      <h2 className={s.storiesTitle}>{STORIES.title}</h2>
      <div className={s.storiesViewport}>
        <div ref={trackRef} className={s.storiesTrack}>
          {STORIES.items.map((item, k) => {
            if (item.kind === "image") {
              return (
                <figure key={k} className={s.story} data-kind="image" data-drop={item.drop || undefined}>
                  <Image src={item.image.src} alt={item.image.alt} fill sizes="360px" className={s.storyImg} />
                </figure>
              );
            }
            if (item.kind === "brand") {
              return (
                <div key={k} className={s.story} data-kind="brand" data-drop={item.drop || undefined} aria-hidden="true">
                  <BoltMark className={s.storyBolt} />
                </div>
              );
            }
            return (
              <a key={k} href="#company" className={s.story} data-kind="text" data-drop={item.drop || undefined}>
                <span className={s.storyLabel}>{item.label}</span>
                <span className={s.storyTitle}>{item.title}</span>
                <span className={s.storyLink}>{item.link}</span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Partners stack ---------- */

export function Partners() {
  const slides = PARTNERS.slides;
  const n = slides.length;
  const [i, setI] = useState(0);
  return (
    <section className={s.partners} id="network" aria-label={PARTNERS.title}>
      <div className={s.partnersText}>
        <h2 className={s.partnersTitle}>{PARTNERS.title}</h2>
        <p className={s.partnersBody}>{PARTNERS.body}</p>
        <RollButton href="#network" variant="text" className={s.partnersLink}>
          {PARTNERS.link}
        </RollButton>
      </div>
      <div className={s.partnersStage}>
        <div className={s.stack}>
          {slides.map((sl, k) => {
            const pos = (k - i + n) % n;
            return (
              <div key={sl.caption} className={s.stackCard} data-pos={pos} aria-hidden={pos !== 0}>
                <Image src={sl.image.src} alt={sl.image.alt} fill sizes="(min-width: 1000px) 560px, 80vw" className={s.stackImg} />
              </div>
            );
          })}
        </div>
        <div className={s.stackFoot}>
          <p className={s.stackCaption}>
            <span className={s.labelDot} aria-hidden="true" />
            <Scramble key={i} text={slides[i].caption} run />
          </p>
          <NavPair onPrev={() => setI((i - 1 + n) % n)} onNext={() => setI((i + 1) % n)} label="site" />
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA + footer ---------- */

export function ClosingCta() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let raf = 0;
    const loop = () => {
      const r = el.parentElement!.getBoundingClientRect();
      const p = (window.innerHeight - r.top) / (window.innerHeight + r.height);
      el.style.transform = `translate3d(0,${((p - 0.5) * 18).toFixed(2)}%,0) scale(1.18)`;
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(loop);
    });
    io.observe(el.parentElement!);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className={s.cta} id="contact" aria-label="Get in touch">
      <div ref={ref} className={s.ctaBg}>
        <Image src={CTA.image} alt="" fill sizes="100vw" className={s.ctaImg} />
      </div>
      <div className={s.ctaInner}>
        <h2 className={s.ctaTitle}>{CTA.title}</h2>
        <RollButton href="#contact" arrow>
          {CTA.button}
        </RollButton>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.footTop}>
        <div className={s.footLegal}>
          {FOOTER.legal.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
        <div className={s.footDots} aria-hidden="true" />
        <div className={s.footCols}>
          <div>
            <p className={s.footLabel}>Find us</p>
            <p className={s.footBig}>
              {FOOTER.findUs.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </p>
          </div>
          <div>
            <p className={s.footLabel}>Connect</p>
            <ul className={s.footBig}>
              {FOOTER.connect.map((l) => (
                <li key={l}>
                  <a href="#top">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={s.footLabel}>Let&rsquo;s work</p>
            <ul className={s.footBig}>
              {FOOTER.work.map((l) => (
                <li key={l}>
                  <a href="#top">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={s.footLabel}>Company</p>
            <ul className={s.footBig}>
              {FOOTER.company.map((l) => (
                <li key={l}>
                  <a href="#top">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className={s.footLogo}>
        <BoltMark className={s.footMark} />
        <Wordmark className={s.footWord} />
      </div>
      <p className={s.footNote}>{FOOTER.note}</p>
    </footer>
  );
}

