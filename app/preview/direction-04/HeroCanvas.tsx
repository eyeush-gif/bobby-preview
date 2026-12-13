"use client";
import { useEffect, useRef } from "react";
import type { Project } from "@/lib/projects";
import { canAutoplay } from "@/components/useInViewVideo";

/**
 * Infinite, draggable film canvas for the hero.
 * Motion studied from generaladmission.house (motion only, none of its look):
 *  - an endless 2D field that wraps in every direction
 *  - drag/swipe to pan, with inertia after release
 *  - tiles sit on depth layers that pan at different speeds
 *  - slight cursor drift on desktop
 * Adapted for a scrolling page and phones:
 *  - touch: sideways swipes pan the canvas, vertical swipes still scroll the page
 *  - slow idle auto-drift so the motion is visible before any touch
 *  - page scroll also pans the field (vertical parallax)
 *  - a tap (moved < 8 px) opens the film; a drag never does
 *  - the world is sized so a film never appears twice on screen
 *  - reduced motion: no drift or inertia; still draggable
 */

// fixed layout in world fractions; depth = pan speed factor
const LAYOUT = [
  { fx: 0.04, fy: 0.06, w: 0.3, d: 0.75 },
  { fx: 0.5, fy: 0.02, w: 0.26, d: 1 },
  { fx: 0.3, fy: 0.3, w: 0.22, d: 0.6 },
  { fx: 0.74, fy: 0.3, w: 0.24, d: 0.9 },
  { fx: 0.02, fy: 0.52, w: 0.26, d: 1 },
  { fx: 0.46, fy: 0.6, w: 0.28, d: 0.8 },
  { fx: 0.24, fy: 0.84, w: 0.2, d: 0.65 },
  { fx: 0.76, fy: 0.76, w: 0.22, d: 0.95 },
];

export default function HeroCanvas({ items, onOpen }: { items: Project[]; onOpen: (i: number) => void }) {
  const host = useRef<HTMLDivElement>(null);
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const motion = canAutoplay();
    const vids = [...el.querySelectorAll<HTMLVideoElement>("video")];

    // pan state (world px)
    let ox = 0, oy = 0; // offset
    let vx = 0, vy = 0; // velocity px/frame (inertia)
    let mx = 0, my = 0, tmx = 0, tmy = 0; // cursor drift (eased)
    let W = 0, H = 0, tileW: number[] = [];
    let dragging = false, moved = 0, lastX = 0, lastY = 0, startX = 0, startY = 0, axis: "x" | "y" | null = null;
    let pointerType = "mouse";
    let raf = 0, visible = true, last = performance.now();

    const measure = () => {
      const r = el.getBoundingClientRect();
      const desk = r.width >= 900;
      tileW = LAYOUT.map((l) => Math.max(120, Math.min(desk ? 280 : 200, l.w * r.width * (desk ? 0.62 : 0.78))));
      // smallest world that still guarantees each film appears at most once on screen:
      // viewport + the largest tile (+ gap) in each direction
      const maxW = Math.max(...tileW);
      W = r.width + maxW + 40;
      H = r.height + (maxW * 16) / 9 + 40;
    };
    measure();

    const wrap = (v: number, m: number) => ((v % m) + m) % m;

    const render = (now: number) => {
      const dt = Math.min(48, now - last) / 16.67;
      last = now;
      if (!dragging && motion) {
        // inertia, then settle into a slow idle drift
        vx *= Math.pow(0.94, dt);
        vy *= Math.pow(0.94, dt);
        const idle = Math.abs(vx) + Math.abs(vy) < 0.4;
        ox += (vx + (idle ? -0.35 : 0)) * dt;
        oy += (vy + (idle ? -0.22 : 0)) * dt;
      }
      mx += (tmx - mx) * 0.06;
      my += (tmy - my) * 0.06;
      const sy = window.scrollY * 0.6; // page scroll pans the field too
      for (let i = 0; i < LAYOUT.length; i++) {
        const t = tiles.current[i];
        if (!t) continue;
        const l = LAYOUT[i];
        const tw = tileW[i];
        const th = tw * 16 / 9;
        // wrap inside the world, then shift so tiles enter from beyond the edges
        const x = wrap(l.fx * W + (ox + mx) * l.d, W) - tw;
        const y = wrap(l.fy * H + (oy + my - sy) * l.d, H) - th;
        t.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        t.style.width = `${tw}px`;
      }
      if (visible) raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    // pointer: drag to pan, tap to open
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      pointerType = e.pointerType;
      dragging = true;
      moved = 0;
      axis = null;
      startX = lastX = e.clientX;
      startY = lastY = e.clientY;
      vx = vy = 0;
    };
    const move = (e: PointerEvent) => {
      if (!dragging) {
        if (e.pointerType === "mouse") {
          const r = el.getBoundingClientRect();
          tmx = -((e.clientX - r.left) / r.width - 0.5) * 40;
          tmy = -((e.clientY - r.top) / r.height - 0.5) * 30;
        }
        return;
      }
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      moved = Math.max(moved, Math.hypot(e.clientX - startX, e.clientY - startY));
      if (pointerType !== "mouse" && !axis && moved > 8) {
        axis = Math.abs(e.clientX - startX) > Math.abs(e.clientY - startY) ? "x" : "y";
        if (axis === "y") dragging = false; // let the page scroll
      }
      if (pointerType !== "mouse" && axis !== "x") return;
      if (moved > 8) el.classList.add("is-drag");
      ox += dx;
      oy += pointerType === "mouse" ? dy : dy * 0.4;
      // smoothed, capped release velocity so a fast flick glides instead of flinging
      const cap = (v: number) => Math.max(-28, Math.min(28, v));
      vx = cap(vx * 0.5 + dx * 0.5);
      vy = cap(vy * 0.5 + (pointerType === "mouse" ? dy : dy * 0.4) * 0.5);
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const up = () => {
      dragging = false;
      el.classList.remove("is-drag");
      if (!motion) vx = vy = 0;
    };
    // suppress the click that ends a drag
    const click = (e: MouseEvent) => {
      if (moved > 8) {
        e.stopPropagation();
        e.preventDefault();
      }
    };
    const leave = () => {
      tmx = tmy = 0;
    };

    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    el.addEventListener("click", click, true);
    el.addEventListener("pointerleave", leave);
    window.addEventListener("resize", measure);

    // play films + run the loop only while the hero is on screen
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) {
        last = performance.now();
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(render);
      }
      if (!motion) return;
      vids.forEach((v) => {
        if (visible) {
          if (!v.src) v.src = v.dataset.src!;
          v.play().catch(() => {});
        } else v.pause();
      });
    });
    io.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      el.removeEventListener("click", click, true);
      el.removeEventListener("pointerleave", leave);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div ref={host} className="d4-canvas">
      {items.map((p, i) => (
        <button
          key={p.id}
          ref={(b) => {
            tiles.current[i] = b;
          }}
          className="d4-tile"
          style={{ ["--d" as string]: LAYOUT[i].d, ["--i" as string]: i }}
          onClick={() => onOpen(i)}
          aria-label={`Play ${p.title}`}
          tabIndex={-1}
        >
          <video data-src={p.loop} poster={p.poster} muted loop playsInline preload="none" draggable={false} />
          <span className="d4-tile-cap">
            {p.index} {p.title}
          </span>
        </button>
      ))}
      <span className="d4-hint" aria-hidden="true">
        <span className="d4-hint-desk">Drag to explore</span>
        <span className="d4-hint-touch">Swipe sideways to explore</span>
      </span>
    </div>
  );
}
