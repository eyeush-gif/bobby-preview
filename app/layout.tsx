import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3100";
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Bobby — Abhinav Shripati · Shoots & edits",
  description:
    "Reels shot and cut by Abhinav 'Bobby' Shripati for bars, kitchens, runners, athletes and labels in and around Navi Mumbai.",
  openGraph: {
    title: "Bobby — Abhinav Shripati",
    description: "Shoots & edits. No copies, just myself.",
    images: [`${BASE}/images/thumbnails/project-01-melvin-louis.jpg`],
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: false, follow: false }, // previews: keep out of search until launch
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0b0b0a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
