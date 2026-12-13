import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ minHeight: "100svh", display: "grid", placeItems: "center", textAlign: "center", padding: 24, background: "#070708", color: "#f4f1ea", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}>
      <div>
        <p style={{ color: "#ffa31a", letterSpacing: "0.1em", fontSize: 12 }}>● REC 00:00:00:00 — 404</p>
        <h1 style={{ fontFamily: "system-ui, sans-serif", fontWeight: 900, fontSize: "clamp(48px, 14vw, 120px)", lineHeight: 0.9, margin: "12px 0 20px", textTransform: "uppercase" }}>
          Cut.
          <br />
          <span style={{ color: "#ff3d8b" }}>Wrong take.</span>
        </h1>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", minHeight: 48, padding: "0 22px", borderRadius: 999, background: "#ffa31a", color: "#000", textDecoration: "none", textTransform: "uppercase", letterSpacing: "0.08em", fontSize: 13 }}>
          Back to the reel
        </Link>
      </div>
    </main>
  );
}
