"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/projects";
import { fmtDur } from "@/lib/projects";

/**
 * Full-screen player shared by every direction. Each direction themes it
 * through CSS variables on .theater (--th-bg, --th-fg, --th-accent, --th-font).
 * - Opens on a user tap, so it plays with sound; a mute button is always visible.
 * - Video keeps its true aspect ratio (object-fit: contain), never cropped.
 * - Swipe up/down or arrow keys move between projects; Esc / X closes.
 */
export default function Theater({
  items,
  start,
  onClose,
  onChange,
  className = "",
}: {
  items: Project[];
  start: number;
  onClose: () => void;
  onChange?: (i: number) => void; // e.g. keep the share link in step
  className?: string;
}) {
  const [i, setI] = useState(start);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [t, setT] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const vid = useRef<HTMLVideoElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const touchY = useRef<number | null>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const p = items[i];

  useEffect(() => {
    onChange?.(i);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);

  const go = useCallback(
    (d: 1 | -1) => {
      setDir(d);
      setI((x) => (x + d + items.length) % items.length);
      setT(0);
    },
    [items.length]
  );

  // lock page scroll + keyboard; trap Tab inside; give focus back on close
  useEffect(() => {
    const prev = document.body.style.overflow;
    const opener = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab" && dialog.current) {
        const f = [...dialog.current.querySelectorAll<HTMLElement>("button, a[href], [tabindex='0']")];
        if (f.length) {
          const first = f[0], last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown" || e.key === "ArrowRight") go(1);
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") go(-1);
      if (e.key === " ") {
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      opener?.focus?.({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [go, onClose]);

  // (re)start playback on project change
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    v.muted = muted;
    v.currentTime = 0;
    v.play()
      .then(() => setPlaying(true))
      .catch(() => {
        // browser refused audible autoplay: fall back to muted
        v.muted = true;
        setMuted(true);
        v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);

  function toggle() {
    const v = vid.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  }

  function seek(e: React.PointerEvent<HTMLDivElement>) {
    const v = vid.current;
    if (!v || !v.duration) return;
    const r = e.currentTarget.getBoundingClientRect();
    v.currentTime = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * v.duration;
  }

  return (
    <div
      ref={dialog}
      className={`theater ${className}`}
      role="dialog"
      aria-modal="true"
      aria-label={`${p.title}, video player`}
      onTouchStart={(e) => (touchY.current = e.touches[0].clientY)}
      onTouchEnd={(e) => {
        if (touchY.current == null) return;
        const dy = e.changedTouches[0].clientY - touchY.current;
        if (Math.abs(dy) > 60) go(dy < 0 ? 1 : -1);
        touchY.current = null;
      }}
    >
      <div className="th-stage" key={p.id} data-dir={dir}>
        <video
          ref={vid}
          className="th-video"
          src={p.src}
          poster={p.poster}
          playsInline
          preload="auto"
          onClick={toggle}
          onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
          onEnded={() => go(1)}
          style={{ aspectRatio: `${p.width} / ${p.height}` }}
        />
        {!playing && (
          <button className="th-bigplay" onClick={toggle} aria-label="Play">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5v14l11-7z" fill="currentColor" />
            </svg>
          </button>
        )}
      </div>

      <header className="th-top">
        <div className="th-meta">
          <span className="th-idx">{p.index}</span>
          <span className="th-title">{p.title}</span>
        </div>
        <button ref={closeBtn} className="th-btn" onClick={onClose} aria-label="Close player">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
      </header>

      <footer className="th-bottom">
        <p className="th-line">{p.line}</p>
        <p className="th-credit">
          {p.role} · {p.client} · {p.category}
        </p>
        <div
          className="th-scrub"
          role="slider"
          aria-label="Seek"
          aria-valuemin={0}
          aria-valuemax={Math.round(p.duration)}
          aria-valuenow={Math.round(t)}
          tabIndex={0}
          onPointerDown={seek}
        >
          <div className="th-fill" style={{ width: `${(t / p.duration) * 100}%` }} />
        </div>
        <div className="th-row">
          <button className="th-btn" onClick={() => go(-1)} aria-label="Previous project">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
          </button>
          <button className="th-btn th-play" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
            {playing ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" fill="currentColor" />
              </svg>
            )}
          </button>
          <span className="th-time">
            {fmtDur(t)} / {fmtDur(p.duration)}
          </span>
          <button
            className="th-btn"
            onClick={() => {
              const v = vid.current;
              if (!v) return;
              v.muted = !muted;
              setMuted(!muted);
            }}
            aria-label={muted ? "Sound on" : "Sound off"}
          >
            {muted ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 9h4l5-4v14l-5-4H4zM16 9l5 6M21 9l-5 6" stroke="currentColor" strokeWidth="1.8" fill="none" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 9h4l5-4v14l-5-4H4zM16 8a5 5 0 010 8M18.5 5.5a8.5 8.5 0 010 13" stroke="currentColor" strokeWidth="1.8" fill="none" />
              </svg>
            )}
          </button>
          <button className="th-btn" onClick={() => go(1)} aria-label="Next project">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
          </button>
        </div>
        <a className="th-ig" href={p.igUrl} target="_blank" rel="noreferrer">
          View on Instagram ↗
        </a>
      </footer>
    </div>
  );
}
