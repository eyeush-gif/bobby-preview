"use client";
import { Big_Shoulders, IBM_Plex_Mono } from "next/font/google";
import { useEffect, useMemo, useRef, useState } from "react";
import { projects, bobby, fmtDur, type Project } from "@/lib/projects";
import Theater from "@/components/Theater";
import PreviewSwitcher from "@/components/PreviewSwitcher";
import { canAutoplay, useReveal } from "@/components/useInViewVideo";
import "./d3.css";

const display = Big_Shoulders({ subsets: ["latin"], weight: ["600", "800", "900"], variable: "--f-display", adjustFontFallback: false });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-mono" });

/**
 * DIRECTION 03 — NIGHT SHIFT
 * Scattered floating films on black that drift at different speeds
 * (David William Baum scatter ref), sodium-amber + neon-magenta from
 * Bobby's own club and brewery footage, a running REC timecode, filter chips with
 * counts, and a staggered reel where the film nearest centre grows and plays.
 */

// fixed scatter layout (percent of hero) so it is identical on every load
const SCATTER = [
  { x: 4, y: 10, w: 30, s: 0.35 },
  { x: 66, y: 6, w: 28, s: 0.6 },
  { x: 38, y: 30, w: 24, s: 0.2 },
  { x: 74, y: 44, w: 22, s: 0.5 },
  { x: 2, y: 56, w: 26, s: 0.7 },
  { x: 46, y: 64, w: 30, s: 0.4 },
  { x: 24, y: 84, w: 20, s: 0.55 },
  { x: 78, y: 82, w: 20, s: 0.3 },
];

function useTimecode() {
  const [tc, setTc] = useState("00:00:00:00");
  useEffect(() => {
    if (!canAutoplay()) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = () => {
      const ms = performance.now() - t0;
      const f = Math.floor((ms / 1000) * 25) % 25;
      const s = Math.floor(ms / 1000);
      const p = (n: number) => String(n).padStart(2, "0");
      setTc(`${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}:${p(f)}`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return tc;
}

function Tile({ p, onOpen, i }: { p: Project; onOpen: () => void; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  // "focus" = this tile is in the middle band of the screen: grow + play
  useEffect(() => {
    const el = ref.current;
    const v = vid.current;
    if (!el || !v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        el.classList.toggle("focus", e.isIntersecting);
        if (e.isIntersecting && canAutoplay()) {
          if (!v.src) v.src = p.loop;
          v.muted = true;
          v.play().catch(() => {});
        } else v.pause();
      },
      { rootMargin: "-38% 0px -38% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [p.loop]);
  return (
    <div ref={ref} className="d3-tile" data-reveal style={{ ["--d" as string]: `${(i % 2) * 0.08}s` }}>
      <button onClick={onOpen} aria-label={`Play ${p.title}`}>
        <video ref={vid} poster={p.poster} muted loop playsInline preload="none" style={{ aspectRatio: `${p.width}/${p.height}` }} />
        <span className="d3-tile-tc" aria-hidden="true">
          ● {fmtDur(p.duration)}
        </span>
      </button>
      <div className="d3-tile-meta">
        <span className="d3-tile-n">{p.index}</span>
        <span className="d3-tile-t">{p.title}</span>
        <span className="d3-tile-c">{p.category}</span>
      </div>
    </div>
  );
}

export default function Direction03() {
  const [open, setOpen] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>("All");
  const hero = useRef<HTMLElement>(null);
  const root = useRef<HTMLElement>(null);
  const tc = useTimecode();
  useReveal(root);

  const cats = useMemo(() => {
    const m = new Map<string, number>();
    projects.forEach((p) => m.set(p.category, (m.get(p.category) ?? 0) + 1));
    return [["All", projects.length] as const, ...[...m.entries()]];
  }, []);
  const shown = projects.filter((p) => filter === "All" || p.category === filter);

  // scroll parallax for the scatter (transform only, rAF-throttled)
  useEffect(() => {
    if (!canAutoplay()) return;
    const els = hero.current?.querySelectorAll<HTMLElement>(".d3-float");
    if (!els) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        els.forEach((el) => {
          const s = Number(el.dataset.s);
          el.style.transform = `translate3d(0, ${-y * s}px, 0)`;
        });
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // scatter films play muted while the hero is on screen
  useEffect(() => {
    const h = hero.current;
    if (!h || !canAutoplay()) return;
    const vids = h.querySelectorAll<HTMLVideoElement>("video");
    const io = new IntersectionObserver(([e]) =>
      vids.forEach((v) => {
        if (e.isIntersecting) {
          if (!v.src) v.src = v.dataset.src!;
          v.play().catch(() => {});
        } else v.pause();
      })
    );
    io.observe(h);
    return () => io.disconnect();
  }, []);

  return (
    <main ref={root} className={`d3 ${display.variable} ${mono.variable}`}>
      <header className="d3-bar">
        <a href="#top" className="d3-mark">BOBBY</a>
        <span className="d3-rec" aria-hidden="true">
          <i /> REC {tc}
        </span>
        <a href="#contact" className="d3-cta">Book</a>
      </header>

      <section id="top" ref={hero} className="d3-hero">
        <div className="d3-scatter" aria-hidden="true">
          {projects.map((p, i) => {
            const s = SCATTER[i];
            return (
              <div
                key={p.id}
                className="d3-float"
                data-s={s.s}
                style={{ left: `${s.x}%`, top: `${s.y}%`, ["--w" as string]: s.w, ["--i" as string]: i }}
              >
                <video data-src={p.loop} poster={p.poster} muted loop playsInline preload="none" />
              </div>
            );
          })}
        </div>
        <div className="d3-hero-copy">
          <p className="d3-hero-k">Abhinav Shripati · shoots &amp; edits</p>
          <h1 className="d3-hero-h">
            <span>After</span>
            <span className="d3-neon">dark,</span>
            <span>on the</span>
            <span>clock.</span>
          </h1>
          <p className="d3-hero-p">Brewery taps, club strobes, kitchen pans, runners under flyover lights. Reels with a pulse.</p>
        </div>
        <a href="#reel" className="d3-down">
          <span>Roll the reel</span> <span aria-hidden="true">↓</span>
        </a>
      </section>

      <section id="reel" className="d3-reel">
        <div className="d3-chips" role="tablist" aria-label="Filter by type">
          {cats.map(([c, n]) => (
            <button
              key={c}
              role="tab"
              aria-selected={filter === c}
              className={filter === c ? "on" : ""}
              onClick={() => setFilter(c)}
            >
              {c}
              <sup>{String(n).padStart(2, "0")}</sup>
            </button>
          ))}
        </div>
        <div className="d3-grid">
          {shown.map((p, i) => (
            <Tile key={p.id} p={p} i={i} onOpen={() => setOpen(projects.indexOf(p))} />
          ))}
        </div>
      </section>

      <section id="about" className="d3-about">
        <h2 className="d3-h2" data-reveal>Call sheet</h2>
        <dl className="d3-sheet" data-reveal>
          <div><dt>Name</dt><dd>Abhinav Shripati</dd></div>
          <div><dt>Goes by</dt><dd>Bobby</dd></div>
          <div><dt>Calls himself</dt><dd>Artist</dd></div>
          <div><dt>House rule</dt><dd className="amber">&ldquo;{bobby.bio}&rdquo;</dd></div>
          <div><dt>Role</dt><dd>Camera · Edit</dd></div>
          <div><dt>Beat</dt><dd>Bars · kitchens · clubs · runners · labels · stays</dd></div>
          <div>
            <dt>Building</dt>
            <dd>
              <a href={bobby.agency.url} target="_blank" rel="noreferrer">MyContentCrafters ↗</a>
            </dd>
          </div>
        </dl>
      </section>

      <section id="contact" className="d3-contact">
        <h2 className="d3-h2">Wrap?<br /><span className="d3-neon">Not yet.</span></h2>
        <div className="d3-btns">
          <a className="d3-btn primary" href={bobby.instagram.url} target="_blank" rel="noreferrer">
            DM {bobby.instagram.handle}
          </a>
          <a className="d3-btn" href={bobby.youtube} target="_blank" rel="noreferrer">YouTube ↗</a>
        </div>
        <p className="d3-foot">© 2026 Abhinav Shripati · Preview build, videos for review only</p>
      </section>

      {open !== null && <Theater items={projects} start={open} onClose={() => setOpen(null)} className="d3-theater" />}
      <PreviewSwitcher />
    </main>
  );
}
