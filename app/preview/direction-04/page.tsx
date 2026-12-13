"use client";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import { useEffect, useMemo, useRef, useState } from "react";
import { projects, bobby, fmtDur } from "@/lib/projects";
import Theater from "@/components/Theater";
import PreviewSwitcher from "@/components/PreviewSwitcher";
import { canAutoplay, useReveal } from "@/components/useInViewVideo";
import HeroCanvas from "./HeroCanvas";
import "./d4.css";

const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--f-display" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-mono" });

/**
 * DIRECTION 04 — INDEX × NIGHT SHIFT (merge of 01 + 03)
 * 03: drifting film scatter hero, black/amber/neon palette, REC timecode,
 *     Book CTA, filter chips with counts, call sheet.
 * 01: giant condensed BOBBY wordmark, index list where the row at
 *     mid-screen goes live (neon) and its film plays behind, big handle.
 */

const SCATTER = [
  { x: 4, y: 8, w: 30, s: 0.35 },
  { x: 66, y: 5, w: 28, s: 0.6 },
  { x: 38, y: 24, w: 22, s: 0.2 },
  { x: 74, y: 40, w: 22, s: 0.5 },
  { x: 2, y: 52, w: 26, s: 0.7 },
  { x: 46, y: 60, w: 28, s: 0.4 },
  { x: 22, y: 80, w: 20, s: 0.55 },
  { x: 76, y: 78, w: 20, s: 0.3 },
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

export default function Direction04() {
  const [open, setOpen] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(0); // index into projects
  const root = useRef<HTMLElement>(null);
  const hero = useRef<HTMLElement>(null);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const tc = useTimecode();
  // new infinite canvas hero by default; ?hero=scatter shows the previous version
  const [heroMode, setHeroMode] = useState<"canvas" | "scatter">("canvas");
  useEffect(() => {
    if (new URLSearchParams(location.search).get("hero") === "scatter") setHeroMode("scatter");
  }, []);
  useReveal(root);

  const cats = useMemo(() => {
    const m = new Map<string, number>();
    projects.forEach((p) => m.set(p.category, (m.get(p.category) ?? 0) + 1));
    return [["All", projects.length] as const, ...[...m.entries()]];
  }, []);
  const shown = projects.filter((p) => filter === "All" || p.category === filter);

  // keep the active row valid after filtering
  useEffect(() => {
    if (!shown.some((p) => projects.indexOf(p) === active)) setActive(projects.indexOf(shown[0]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  // row crossing the middle band = live
  useEffect(() => {
    const rows = document.querySelectorAll<HTMLElement>(".d4-row");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-48% 0px -48% 0px" }
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, [filter]);

  // only the live film loads/plays behind the list
  useEffect(() => {
    if (!canAutoplay()) return;
    vids.current.forEach((v, i) => {
      if (!v) return;
      if (i === active && open === null) {
        if (!v.src) v.src = projects[i].loop;
        v.muted = true;
        v.play().catch(() => {});
      } else v.pause();
    });
  }, [active, open]);

  // scatter: parallax + play only while the hero is on screen
  useEffect(() => {
    const h = hero.current;
    if (!h || !canAutoplay() || heroMode !== "scatter") return;
    const floats = h.querySelectorAll<HTMLElement>(".d4-float");
    const fv = h.querySelectorAll<HTMLVideoElement>("video");
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        floats.forEach((el) => (el.style.transform = `translate3d(0, ${-y * Number(el.dataset.s)}px, 0)`));
      });
    };
    const io = new IntersectionObserver(([e]) =>
      fv.forEach((v) => {
        if (e.isIntersecting) {
          if (!v.src) v.src = v.dataset.src!;
          v.play().catch(() => {});
        } else v.pause();
      })
    );
    io.observe(h);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [heroMode]);

  return (
    <main ref={root} className={`d4 ${display.variable} ${mono.variable}`}>
      <header className="d4-bar">
        <a href="#top" className="d4-mark">BOBBY</a>
        <span className="d4-rec" aria-hidden="true">
          <i /> REC {tc}
        </span>
        <a href="#contact" className="d4-cta">Book</a>
      </header>

      {/* HERO: infinite draggable film canvas (motion from generaladmission.house) + 01 wordmark */}
      <section id="top" ref={hero} className={`d4-hero ${heroMode === "canvas" ? "is-canvas" : ""}`}>
        {heroMode === "canvas" ? (
          <HeroCanvas items={projects} onOpen={setOpen} />
        ) : (
        <div className="d4-scatter" aria-hidden="true">
          {projects.map((p, i) => {
            const s = SCATTER[i];
            return (
              <div
                key={p.id}
                className="d4-float"
                data-s={s.s}
                style={{ left: `${s.x}%`, top: `${s.y}%`, ["--w" as string]: s.w, ["--i" as string]: i }}
              >
                <video data-src={p.loop} poster={p.poster} muted loop playsInline preload="none" />
              </div>
            );
          })}
        </div>
        )}
        <div className="d4-hero-copy">
          <p className="d4-hero-k">Abhinav Shripati, aka</p>
          <h1 className="d4-word">BOBBY</h1>
          <p className="d4-hero-line">
            After dark, <span className="d4-neon">on the clock.</span>
          </p>
          <p className="d4-hero-p">
            Shoots &amp; edits reels for bars, kitchens, runners, athletes and labels. <em>&ldquo;{bobby.bio}&rdquo;</em>
          </p>
          <a href="#work" className="d4-down">
            <span>Roll the reel</span>
            <span className="d4-down-n">{String(projects.length).padStart(2, "0")} films ↓</span>
          </a>
        </div>
      </section>

      {/* WORK: 01 index list + 03 chips */}
      <section id="work" className="d4-work">
        <div className="d4-stage" aria-hidden="true">
          {projects.map((p, i) => (
            <video
              key={p.id}
              ref={(el) => {
                vids.current[i] = el;
              }}
              className={`d4-stage-vid ${i === active ? "on" : ""}`}
              poster={p.poster}
              muted
              loop
              playsInline
              preload="none"
            />
          ))}
        </div>

        <div className="d4-chips" role="tablist" aria-label="Filter by type">
          {cats.map(([c, n]) => (
            <button key={c} role="tab" aria-selected={filter === c} className={filter === c ? "on" : ""} onClick={() => setFilter(c)}>
              {c}
              <sup>{String(n).padStart(2, "0")}</sup>
            </button>
          ))}
        </div>

        <ol className="d4-list">
          {shown.map((p) => {
            const i = projects.indexOf(p);
            return (
              <li key={p.id} className={`d4-row ${i === active ? "on" : ""}`} data-i={i}>
                <button onClick={() => setOpen(i)} aria-label={`Play ${p.title}, ${p.category}`}>
                  <span className="d4-row-n">{p.index}</span>
                  <span className="d4-row-t">{p.title}</span>
                  <span className="d4-row-m">
                    <i aria-hidden="true">●</i> {fmtDur(p.duration)} <span>{p.category}</span> <span>{p.client}</span>
                  </span>
                </button>
                <p className="d4-row-line">{p.line}</p>
              </li>
            );
          })}
        </ol>
      </section>

      {/* ABOUT: 03 call sheet */}
      <section id="about" className="d4-about">
        <h2 className="d4-h2" data-reveal>Call sheet</h2>
        <dl className="d4-sheet" data-reveal>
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

      {/* CONTACT: 03 sign-off + 01 big handle */}
      <section id="contact" className="d4-contact">
        <p className="d4-kicker">Wrap? <span className="d4-neon">Not yet.</span></p>
        <a className="d4-big" href={bobby.instagram.url} target="_blank" rel="noreferrer">
          {bobby.instagram.handle} <span aria-hidden="true">↗</span>
        </a>
        <div className="d4-btns">
          <a className="d4-btn primary" href={bobby.instagram.url} target="_blank" rel="noreferrer">DM on Instagram</a>
          <a className="d4-btn" href={bobby.youtube} target="_blank" rel="noreferrer">YouTube ↗</a>
        </div>
        <p className="d4-foot">© 2026 Abhinav Shripati · Preview build</p>
      </section>

      {open !== null && <Theater items={projects} start={open} onClose={() => setOpen(null)} className="d4-theater" />}
      <PreviewSwitcher />
    </main>
  );
}
