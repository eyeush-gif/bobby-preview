import Link from "next/link";
import { projects } from "@/lib/projects";
import "./index.css";

const dirs = [
  {
    n: "04",
    href: "/preview/direction-04",
    name: "Index × Night Shift",
    from: "Merge of 01 + 03, as requested",
    idea: "APPROVED 13 Dec 2026, now live at the site root. 03's drifting films, neon and REC timecode behind 01's giant BOBBY; 01's index list, now with 03's filter chips, where the row at mid-screen turns neon and its film plays behind.",
    type: "Archivo (condensed width axis) + IBM Plex Mono",
    colour: ["#070708", "#ffa31a", "#ff3d8b"],
    poster: projects[2].poster,
  },
  {
    n: "01",
    href: "/preview/direction-01",
    name: "Index",
    from: "Motto list + VFX dark index",
    idea: "A credits roll. Huge condensed project names; the one crossing the middle of the screen lights up and its film plays behind the list.",
    type: "Archivo (condensed width axis) + IBM Plex Mono",
    colour: ["#0c0b09", "#ece6da", "#f2a33a"],
    poster: projects[0].poster,
  },
  {
    n: "02",
    href: "/preview/direction-02",
    name: "Gallery",
    from: "Julio Caggiano white-wall stack",
    idea: "A quiet room. One framed vertical film at a time on an off-white wall, the next one peeking in, museum placards underneath.",
    type: "Instrument Serif + IBM Plex Mono",
    colour: ["#efece6", "#161513", "#c8321b"],
    poster: projects[3].poster,
  },
  {
    n: "03",
    href: "/preview/direction-03",
    name: "Night Shift",
    from: "David William Baum scatter",
    idea: "The after-dark one. Films float and drift on black, a REC timecode runs, filter chips with counts, the reel tile nearest centre grows and plays.",
    type: "Big Shoulders Display + IBM Plex Mono",
    colour: ["#070708", "#ffa31a", "#ff3d8b"],
    poster: projects[1].poster,
  },
];

export default function PreviewIndex() {
  return (
    <main className="pi">
      <header className="pi-head">
        <p>Bobby · portfolio previews · 13 Dec 2026</p>
        <h1>Direction 04 approved. It is now the live site.</h1>
        <p className="pi-note">
          Open on your phone first. Every preview uses the same 8 real films, plays muted 6&nbsp;s loops inline and the
          full film with sound when you tap. Nothing here is approved until you say <b>APPROVED</b>.
        </p>
      </header>
      <ol className="pi-list">
        {dirs.map((d) => (
          <li key={d.n}>
            <Link href={d.href} className="pi-card" style={{ background: d.colour[0], color: d.colour[0] === "#efece6" ? "#161513" : "#f4f1ea" }}>
              <img src={d.poster} alt="" />
              <div>
                <span className="pi-n" style={{ color: d.colour[2] }}>{d.n}</span>
                <h2>{d.name}</h2>
                <p>{d.idea}</p>
                <p className="pi-small">Ref: {d.from}</p>
                <p className="pi-small">Type: {d.type}</p>
                <p className="pi-sw">
                  {d.colour.map((c) => (
                    <i key={c} style={{ background: c }} title={c} />
                  ))}
                </p>
                <span className="pi-go">Open preview →</span>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
