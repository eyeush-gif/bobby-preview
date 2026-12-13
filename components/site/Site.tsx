"use client";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import { useEffect, useMemo, useRef, useState } from "react";
import { projects, bobby, fmtDur, BASE } from "@/lib/projects";
import Logo from "./Logo";
import Theater from "@/components/Theater";
import PreviewSwitcher from "@/components/PreviewSwitcher";
import { canAutoplay, useReveal } from "@/components/useInViewVideo";
import HeroCanvas from "./HeroCanvas";
import "./site.css";

const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--f-display" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-mono" });

/**
 * BOBBY — the approved site (Direction 04, approved 13 Dec 2026).
 * Index × Night Shift: infinite draggable film canvas hero, condensed BOBBY
 * wordmark, index list where the row at mid-screen goes neon with its film
 * behind, filter chips, call sheet, contact.
 * The homepage and /preview/direction-04 both render this component, so the
 * live site can never drift from the approved preview.
 * Design tokens and motion specs: research/design-system.md
 */

const FILM_HASH = "#film/";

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

export default function Site({ preview = false }: { preview?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(0); // index into projects
  const root = useRef<HTMLElement>(null);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const tc = useTimecode();
  useReveal(root);

  const cats = useMemo(() => {
    const m = new Map<string, number>();
    projects.forEach((p) => m.set(p.category, (m.get(p.category) ?? 0) + 1));
    return [["All", projects.length] as const, ...[...m.entries()]];
  }, []);
  const shown = projects.filter((p) => filter === "All" || p.category === filter);

  // shareable film links: /#film/<id> opens that film in the player
  useEffect(() => {
    const fromHash = () => {
      if (!location.hash.startsWith(FILM_HASH)) return;
      const i = projects.findIndex((p) => p.id === location.hash.slice(FILM_HASH.length));
      if (i >= 0) setOpen(i);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);
  const showFilm = (i: number | null) => {
    const url = i === null ? location.pathname + location.search : `${FILM_HASH}${projects[i].id}`;
    history.replaceState(null, "", url);
  };
  const openFilm = (i: number) => {
    setOpen(i);
    showFilm(i);
  };
  const closeFilm = () => {
    setOpen(null);
    showFilm(null);
  };

  // keep the active row valid after filtering
  useEffect(() => {
    if (!shown.some((p) => projects.indexOf(p) === active)) setActive(projects.indexOf(shown[0]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  // row crossing the middle band = live
  useEffect(() => {
    const rows = document.querySelectorAll<HTMLElement>(".bb-row");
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

  const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "") + BASE;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: bobby.name,
        alternateName: bobby.alias,
        jobTitle: "Videographer and editor",
        description: bobby.bio,
        sameAs: [bobby.instagram.url, bobby.youtube],
      },
      ...projects.map((p) => ({
        "@type": "VideoObject",
        name: `${p.title} — ${p.category}`,
        description: p.line,
        thumbnailUrl: site + p.poster.slice(BASE.length),
        contentUrl: site + p.src.slice(BASE.length),
        duration: `PT${Math.round(p.duration)}S`,
        uploadDate: "2026-12-13",
        creator: { "@type": "Person", name: bobby.name },
      })),
    ],
  };

  return (
    <main ref={root} className={`bb ${display.variable} ${mono.variable}`}>
      <a href="#work" className="bb-skip">Skip to the work</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="bb-bar">
        <a href="#top" className="bb-mark" aria-label="bobby films., back to top"><Logo className="bb-logo" title="bobby films." /></a>
        <span className="bb-rec" aria-hidden="true">
          <i /> REC {tc}
        </span>
        <a href="#contact" className="bb-cta">Book</a>
      </header>

      {/* HERO: infinite draggable film canvas + condensed wordmark */}
      <section id="top" className="bb-hero">
        <HeroCanvas items={projects} onOpen={openFilm} />
        <div className="bb-hero-copy">
          <p className="bb-hero-k">Abhinav Shripati, aka</p>
          <h1 className="bb-word">BOBBY</h1>
          <p className="bb-hero-line">
            After dark, <span className="bb-neon">on the clock.</span>
          </p>
          <p className="bb-hero-p">
            Shoots &amp; edits reels for bars, kitchens, runners, athletes and labels. <em>&ldquo;{bobby.bio}&rdquo;</em>
          </p>
          <a href="#work" className="bb-down">
            <span>Roll the reel</span>
            <span className="bb-down-n">{String(projects.length).padStart(2, "0")} films ↓</span>
          </a>
        </div>
      </section>

      {/* WORK: index list + filter chips */}
      <section id="work" className="bb-work" aria-label="Work">
        <div className="bb-stage" aria-hidden="true">
          {projects.map((p, i) => (
            <video
              key={p.id}
              ref={(el) => {
                vids.current[i] = el;
              }}
              className={`bb-stage-vid ${i === active ? "on" : ""}`}
              poster={p.poster}
              muted
              loop
              playsInline
              preload="none"
            />
          ))}
        </div>

        <div className="bb-chips" role="tablist" aria-label="Filter by type">
          {cats.map(([c, n]) => (
            <button key={c} role="tab" aria-selected={filter === c} className={filter === c ? "on" : ""} onClick={() => setFilter(c)}>
              {c}
              <sup>{String(n).padStart(2, "0")}</sup>
            </button>
          ))}
        </div>

        <ol className="bb-list">
          {shown.map((p) => {
            const i = projects.indexOf(p);
            return (
              <li key={p.id} className={`bb-row ${i === active ? "on" : ""}`} data-i={i}>
                <button onClick={() => openFilm(i)} aria-label={`Play ${p.title}, ${p.category}, ${fmtDur(p.duration)}`}>
                  <span className="bb-row-n">{p.index}</span>
                  <span className="bb-row-t">{p.title}</span>
                  <span className="bb-row-m">
                    <i aria-hidden="true">●</i> {fmtDur(p.duration)} <span>{p.category}</span> <span>{p.client}</span>
                  </span>
                </button>
                <p className="bb-row-line">{p.line}</p>
              </li>
            );
          })}
        </ol>
      </section>

      {/* ABOUT: call sheet */}
      <section id="about" className="bb-about" aria-label="About">
        <h2 className="bb-h2" data-reveal>Call sheet</h2>
        <dl className="bb-sheet" data-reveal>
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

      {/* CONTACT */}
      <section id="contact" className="bb-contact" aria-label="Contact">
        <p className="bb-kicker">Wrap? <span className="bb-neon">Not yet.</span></p>
        <a className="bb-big" href={bobby.instagram.url} target="_blank" rel="noreferrer">
          {bobby.instagram.handle} <span aria-hidden="true">↗</span>
        </a>
        <div className="bb-btns">
          <a className="bb-btn primary" href={bobby.instagram.url} target="_blank" rel="noreferrer">DM on Instagram</a>
          <a className="bb-btn" href={bobby.youtube} target="_blank" rel="noreferrer">YouTube ↗</a>
        </div>
        <p className="bb-foot">© 2026 Abhinav Shripati · Films shown with permission of the brands featured</p>
      </section>

      {open !== null && (
        <Theater
          items={projects}
          start={open}
          onClose={closeFilm}
          onChange={(i) => showFilm(i)}
          className="bb-theater"
        />
      )}
      {preview && <PreviewSwitcher />}
    </main>
  );
}
