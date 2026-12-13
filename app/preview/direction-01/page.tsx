"use client";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { projects, bobby, fmtDur, asset } from "@/lib/projects";
import Theater from "@/components/Theater";
import PreviewSwitcher from "@/components/PreviewSwitcher";
import HeroVideo from "@/components/HeroVideo";
import { canAutoplay, useReveal } from "@/components/useInViewVideo";
import "./d1.css";

const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--f-display" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-mono" });

/**
 * DIRECTION 01 — INDEX
 * Credits-roll list of project names (Motto list + VFX dark index refs).
 * The row crossing the middle of the screen becomes active and its film
 * plays behind the list (mobile) or in a sticky frame (desktop).
 */
export default function Direction01() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const root = useRef<HTMLElement>(null);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  useReveal(root);

  // active row = the one crossing the middle band of the viewport
  useEffect(() => {
    const rows = document.querySelectorAll<HTMLElement>(".d1-row");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-48% 0px -48% 0px" }
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  // only the active film loads/plays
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

  const a = projects[active];

  return (
    <main ref={root} className={`d1 ${display.variable} ${mono.variable}`}>
      <header className="d1-bar">
        <a href="#top" className="d1-mark">BOBBY</a>
        <nav className="d1-nav" aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact" className="d1-cta">Contact</a>
        </nav>
      </header>

      {/* HERO */}
      <section id="top" className="d1-hero">
        <HeroVideo className="d1-hero-vid" src={asset("/videos/loops/hero-melvin-portrait.mp4")} poster={projects[0].poster} />
        <div className="d1-hero-shade" />
        <h1 className="d1-hero-name">
          <span className="d1-hero-small">Abhinav Shripati, aka</span>
          <span className="d1-word">BOBBY</span>
        </h1>
        <p className="d1-hero-line">
          Shoots &amp; edits reels for bars, kitchens, runners, athletes and labels.
          <br />
          <em>&ldquo;{bobby.bio}&rdquo;</em>
        </p>
        <a href="#work" className="d1-scroll">
          <span>Scroll</span>
          <span className="d1-scroll-n">{String(projects.length).padStart(2, "0")} films</span>
          <i aria-hidden="true" />
        </a>
      </section>

      {/* INDEX */}
      <section id="work" className="d1-work">
        <div className="d1-stage" aria-hidden="true">
          {projects.map((p, i) => (
            <video
              key={p.id}
              ref={(el) => {
                vids.current[i] = el;
              }}
              className={`d1-stage-vid ${i === active ? "on" : ""}`}
              poster={p.poster}
              muted
              loop
              playsInline
              preload="none"
            />
          ))}
          <div className="d1-stage-meta">
            <span>{a.category}</span>
            <span>{fmtDur(a.duration)}</span>
          </div>
        </div>

        <div className="d1-list-head">
          <span>Index</span>
          <span>Client</span>
          <span>Len.</span>
        </div>
        <ol className="d1-list">
          {projects.map((p, i) => (
            <li key={p.id} className={`d1-row ${i === active ? "on" : ""}`} data-i={i}>
              <button onClick={() => setOpen(i)} aria-label={`Play ${p.title}, ${p.category}`}>
                <span className="d1-row-n">{p.index}</span>
                <span className="d1-row-t">{p.title}</span>
                <span className="d1-row-m">
                  {p.client} <b>{fmtDur(p.duration)}</b>
                </span>
              </button>
              <p className="d1-row-line">{p.line}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ABOUT */}
      <section id="about" className="d1-about">
        <p className="d1-kicker" data-reveal>About</p>
        <p className="d1-statement" data-reveal>
          Abhinav Shripati goes by <span>Bobby</span>. He calls himself an artist, and his bio has one rule:{" "}
          <span>no copies, just myself.</span>
        </p>
        <p className="d1-statement d1-dim" data-reveal style={{ ["--d" as string]: "0.1s" }}>
          Most of his work happens after dark: brewery taps, kitchen pans, club strobes, runners under
          flyover lights. He is also building{" "}
          <a href={bobby.agency.url} target="_blank" rel="noreferrer">
            MyContentCrafters
          </a>
          , a content studio.
        </p>
        <dl className="d1-facts" data-reveal>
          <div><dt>Does</dt><dd>Shoot · Edit</dd></div>
          <div><dt>For</dt><dd>Hospitality, fashion, sport, founders</dd></div>
          <div><dt>Format</dt><dd>Vertical first, 9:16</dd></div>
        </dl>
      </section>

      {/* CONTACT */}
      <section id="contact" className="d1-contact">
        <p className="d1-kicker">Contact</p>
        <a className="d1-big" href={bobby.instagram.url} target="_blank" rel="noreferrer">
          {bobby.instagram.handle} <span aria-hidden="true">↗</span>
        </a>
        <div className="d1-links">
          <a href={bobby.youtube} target="_blank" rel="noreferrer">YouTube ↗</a>
          <a href={bobby.agency.url} target="_blank" rel="noreferrer">@mycontentcrafters ↗</a>
        </div>
        <p className="d1-foot">© 2026 Abhinav Shripati · Preview build, videos for review only</p>
      </section>

      {open !== null && <Theater items={projects} start={open} onClose={() => setOpen(null)} className="d1-theater" />}
      <PreviewSwitcher />
    </main>
  );
}
