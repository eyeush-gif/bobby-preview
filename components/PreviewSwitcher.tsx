"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const dirs = [
  { href: "/preview/direction-01", n: "01", name: "Index" },
  { href: "/preview/direction-02", n: "02", name: "Gallery" },
  { href: "/preview/direction-03", n: "03", name: "Night Shift" },
  { href: "/preview/direction-04", n: "04", name: "Index × Night Shift" },
];

/** Floating pill to hop between the three preview directions. Preview-only UI. */
export default function PreviewSwitcher() {
  const path = usePathname();
  return (
    <nav className="pswitch" aria-label="Switch design direction">
      <Link href="/preview" className="pswitch-home" aria-label="All directions">
        ◎
      </Link>
      {dirs.map((d) => (
        <Link
          key={d.href}
          href={d.href}
          className={`pswitch-btn ${path === d.href ? "on" : ""}`}
          aria-current={path === d.href ? "page" : undefined}
          title={d.name}
        >
          {d.n}
        </Link>
      ))}
    </nav>
  );
}
