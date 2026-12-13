import Link from "next/link";

// Until a direction is APPROVED, the root just points at the previews.
// Static-export safe: a meta refresh plus a visible link (no server redirect).
export default function Home() {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return (
    <main style={{ minHeight: "100svh", display: "grid", placeItems: "center", background: "#1a1918", color: "#f4f1ea", fontFamily: "ui-monospace, monospace" }}>
      <meta httpEquiv="refresh" content={`0; url=${base}/preview/`} />
      <Link href="/preview" style={{ padding: 16 }}>Open the Bobby previews →</Link>
    </main>
  );
}
