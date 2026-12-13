"use client";
import { Instrument_Serif, IBM_Plex_Mono } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { projects, bobby, fmtDur, type Project } from "@/lib/projects";
import Theater from "@/components/Theater";
import PreviewSwitcher from "@/components/PreviewSwitcher";
import { useInViewVideo, useReveal } from "@/components/useInViewVideo";
import "./d2.css";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--f-serif" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-mono" });

/**
 * DIRECTION 02 — GALLERY
 * One framed film at a time on an off-white wall, neighbours peeking in
 * above and below (Julio Caggiano ref). Museum placards, serif + mono.
 */
function Frame({ p, i, onOpen }: { p: Project; i: number; onOpen: (i: number) => void }) {
  const ref = useInViewVideo<HTMLVideoElement>(p.loop, 0.6);
  return (
    <section className="d2-slot" id={`w-${p.id}`} aria-label={`${p.index} ${p.title}`}>
      <figure className="d2-frame" data-reveal>
        <button className="d2-media" onClick={() => onOpen(i)} aria-label={`Play ${p.title} with sound`}>
          <video ref={ref} poster={p.poster} muted loop playsInline preload="none" style={{ aspectRatio: `${p.width}/${p.height}` }} />
          <span className="d2-play" aria-hidden="true">
            <i /> Watch
          </span>
        </button>
        <figcaption className="d2-placard">
          <span className="d2-no">No. {p.index}</span>
          <span className="d2-t">
            <em>{p.title}</em>, {p.year}
          </span>
          <span className="d2-d">{p.line}</span>
          <span className="d2-s">
            {p.role} · {p.category} · {fmtDur(p.duration)}
          </span>
        </figcaption>
      </figure>
    </section>
  );
}

export default function Direction02() {
  const [open, setOpen] = useState<number | null>(null);
  const [index, setIndex] = useState(false);
  const [cur, setCur] = useState(0);
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) setCur(projects.findIndex((p) => `w-${p.id}` === e.target.id));
        }),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    document.querySelectorAll(".d2-slot").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <main ref={root} className={`d2 ${serif.variable} ${mono.variable}`}>
      <header className="d2-bar">
        <a href="#top" className="d2-mark">
          Bobby<span className="d2-rec" aria-hidden="true" />
        </a>
        <span className="d2-count" aria-live="polite">
          {String(cur + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
        <button className="d2-indexbtn" onClick={() => setIndex(true)} aria-haspopup="dialog">
          Index
        </button>
      </header>

      <section id="top" className="d2-hero">
        <p className="d2-hero-k" data-reveal>Abhinav Shripati — shoots &amp; edits</p>
        <h1 className="d2-hero-h" data-reveal style={{ ["--d" as string]: "0.1s" }}>
          Small screens,
          <br />
          <em>full attention.</em>
        </h1>
        <p className="d2-hero-p" data-reveal style={{ ["--d" as string]: "0.2s" }}>
          Eight vertical films for brands, athletes and friends. Hung one at a time, so each gets the whole wall.
        </p>
        <a href="#wall" className="d2-down" data-reveal style={{ ["--d" as string]: "0.3s" }}>
          Enter the room <span aria-hidden="true">↓</span>
        </a>
      </section>

      <div id="wall" className="d2-wall">
        {projects.map((p, i) => (
          <Frame key={p.id} p={p} i={i} onOpen={setOpen} />
        ))}
      </div>

      <section id="about" className="d2-about">
        <p className="d2-label" data-reveal>Wall text</p>
        <p className="d2-about-h" data-reveal>
          Everyone calls him <em>Bobby</em>. His Instagram bio says <em>artist</em>, and then one rule:{" "}
          <em>&ldquo;No copies, just myself.&rdquo;</em>
        </p>
        <div className="d2-cols" data-reveal>
          <p>
            He shoots and cuts short films for the feed: a brewery founder tasting his own beer blindfolded, a designer&apos;s
            sketch becoming a corset, an athlete bowing in at HYROX Mumbai.
          </p>
          <p>
            He is building{" "}
            <a href={bobby.agency.url} target="_blank" rel="noreferrer">
              MyContentCrafters
            </a>
            , a content studio, with the same rule.
          </p>
        </div>
      </section>

      <section id="contact" className="d2-contact">
        <p className="d2-label">Enquiries</p>
        <a className="d2-contact-big" href={bobby.instagram.url} target="_blank" rel="noreferrer">
          Write to him on <em>Instagram</em> →
        </a>
        <ul className="d2-contact-list">
          <li>
            <a href={bobby.instagram.url} target="_blank" rel="noreferrer"><span>Instagram</span><span>{bobby.instagram.handle}</span></a>
          </li>
          <li>
            <a href={bobby.youtube} target="_blank" rel="noreferrer"><span>YouTube</span><span>Channel ↗</span></a>
          </li>
          <li>
            <a href={bobby.agency.url} target="_blank" rel="noreferrer"><span>Studio</span><span>@mycontentcrafters</span></a>
          </li>
        </ul>
        <p className="d2-foot">© 2026 Abhinav Shripati · Preview build, videos for review only</p>
      </section>

      {index && (
        <div className="d2-sheet" role="dialog" aria-modal="true" aria-label="Index of works">
          <div className="d2-sheet-top">
            <span>Index</span>
            <button onClick={() => setIndex(false)} aria-label="Close index">Close</button>
          </div>
          <ul className="d2-sheet-grid">
            {projects.map((p, i) => (
              <li key={p.id}>
                <a
                  href={`#w-${p.id}`}
                  onClick={() => setIndex(false)}
                  aria-label={`Go to ${p.title}`}
                >
                  <img src={p.poster} alt="" loading="lazy" style={{ aspectRatio: `${p.width}/${p.height}` }} />
                  <span>
                    {p.index} <em>{p.title}</em>
                  </span>
                </a>
                <span className="sr-only">{i}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {open !== null && <Theater items={projects} start={open} onClose={() => setOpen(null)} className="d2-theater" />}
      <PreviewSwitcher />
    </main>
  );
}
