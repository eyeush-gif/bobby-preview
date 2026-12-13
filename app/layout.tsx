import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3100";
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Bobby — Abhinav Shripati · Shoots & edits",
  description:
    "Reels shot and cut by Abhinav 'Bobby' Shripati for bars, kitchens, runners, athletes and labels. No copies, just myself.",
  openGraph: {
    title: "Bobby — Abhinav Shripati",
    description: "Shoots & edits. No copies, just myself.",
    images: [`${BASE}/images/thumbnails/project-01-melvin-louis.jpg`],
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: false, follow: false }, // flip to index at launch (when original files are in)
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#070708",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
