// Single source of truth for Bobby's work. Every fact here comes from the
// Instagram post caption or from what is visible in the clip itself.
// Files are copies of the public reels (sharing OK'd by Bobby); swap for
// Bobby's original exports before launch (see research/asset-manifest.md).

export type Project = {
  id: string;
  index: string; // "01"
  title: string; // client / subject
  line: string; // one-line description
  category: "Fashion" | "Sport" | "Branded series" | "Hospitality" | "Community" | "Food" | "Behind the scenes";
  client: string; // instagram handle of the account that posted it
  role: string;
  year: string;
  duration: number; // seconds
  width: number;
  height: number;
  src: string; // full file, theatre player only
  loop: string; // 6 s 360p silent loop for inline previews
  poster: string;
  igUrl: string;
};

// Prefix for files in /public when the site is served from a sub-path
// (GitHub Pages: /bobby-preview). Empty in local dev.
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => `${BASE}${path}`;
const v = (n: string) => asset(`/videos/${n}.mp4`);
const p = (n: string) => asset(`/images/thumbnails/${n}.jpg`);

export const projects: Project[] = [
  {
    id: "melvin-louis",
    index: "01",
    title: "Melvin Louis",
    line: "From the barber's chair to a warm-lit portrait. Outfit by @hibhana_.",
    category: "Fashion",
    client: "@melvinlouis",
    role: "Camera",
    year: "2026",
    duration: 7.24,
    width: 1080,
    height: 1920,
    src: v("project-01-melvin-louis"),
    loop: `${BASE}/videos/loops/hero-melvin-portrait.mp4`,
    poster: p("project-01-melvin-louis"),
    igUrl: "https://www.instagram.com/reel/Dd3GAYkIlDu/",
  },
  {
    id: "hyrox-mumbai",
    index: "02",
    title: "HYROX Mumbai",
    line: "Race day with athlete Arushi Chawla: smoke, sweat, sleds and the finish.",
    category: "Sport",
    client: "@arushi.chawla",
    role: "Shot & edited",
    year: "2026",
    duration: 57.02,
    width: 1080,
    height: 1920,
    src: v("project-02-hyrox-mumbai"),
    loop: `${BASE}/videos/loops/project-02-hyrox-mumbai-loop.mp4`,
    poster: p("project-02-hyrox-mumbai"),
    igUrl: "https://www.instagram.com/reel/DdnyicFxgyD/",
  },
  {
    id: "royal-oak-founders",
    index: "03",
    title: "Royal Oak Founder Series",
    line: "Ep. 02: he owns the brewery, but can he name his own beer blindfolded?",
    category: "Branded series",
    client: "@royaloakbrewery",
    role: "Shot & edited",
    year: "2026",
    duration: 108.83,
    width: 1080,
    height: 1920,
    src: v("project-03-royal-oak-founders"),
    loop: `${BASE}/videos/loops/project-03-royal-oak-founders-loop.mp4`,
    poster: p("project-03-royal-oak-founders"),
    igUrl: "https://www.instagram.com/reel/DdyDwaGI6CY/",
  },
  {
    id: "meera-vesh",
    index: "04",
    title: "Meera Vesh",
    line: "Concept to corset: a sketch on a tablet becomes a look on the street.",
    category: "Fashion",
    client: "@meera_vesh",
    role: "Shot & edited",
    year: "2026",
    duration: 14.72,
    width: 1080,
    height: 1920,
    src: v("project-04-meera-vesh"),
    loop: `${BASE}/videos/loops/project-04-meera-vesh-loop.mp4`,
    poster: p("project-04-meera-vesh"),
    igUrl: "https://www.instagram.com/reel/DeJ17CSSY0F/",
  },
  {
    id: "sai-mitra-villa",
    index: "05",
    title: "Sai Mitra Villa",
    line: "A family villa in Shirdi, walked through room by room, ending on the night exterior.",
    category: "Hospitality",
    client: "@sai_mitra_villa",
    role: "Shot & edited",
    year: "2026",
    duration: 58.01,
    width: 720,
    height: 1280,
    src: v("project-05-sai-mitra-villa"),
    loop: `${BASE}/videos/loops/project-05-sai-mitra-villa-loop.mp4`,
    poster: p("project-05-sai-mitra-villa"),
    igUrl: "https://www.instagram.com/reel/DeBT8ucBnd9/",
  },
  {
    id: "unbnd-run-club",
    index: "06",
    title: "UNBND Run Club",
    line: "Night run under the flyover lights, from warm-up to the group photo.",
    category: "Community",
    client: "@unbndrunclub",
    role: "Shot & edited",
    year: "2026",
    duration: 29.47,
    width: 1080,
    height: 1920,
    src: v("project-06-unbnd-run-club"),
    loop: `${BASE}/videos/loops/project-06-unbnd-run-club-loop.mp4`,
    poster: p("project-06-unbnd-run-club"),
    igUrl: "https://www.instagram.com/reel/DgDQFw7trQ_/",
  },
  {
    id: "tales-of-tavern",
    index: "07",
    title: "Tales of Tavern",
    line: "From the first order to the final plate: bar, kitchen, table.",
    category: "Food",
    client: "@talesoftavern_",
    role: "Shot & edited",
    year: "2026",
    duration: 17.83,
    width: 1080,
    height: 1920,
    src: v("project-07-tales-of-tavern"),
    loop: `${BASE}/videos/loops/project-07-tales-of-tavern-loop.mp4`,
    poster: p("project-07-tales-of-tavern"),
    igUrl: "https://www.instagram.com/reel/Dd1AZuEz9UA/",
  },
  {
    id: "mcc-bts",
    index: "08",
    title: "Behind the scenes",
    line: "Setting up a podcast shoot with the MyContentCrafters crew.",
    category: "Behind the scenes",
    client: "@mycontentcrafters",
    role: "Shot & edited",
    year: "2026",
    duration: 15.03,
    width: 1080,
    height: 1920,
    src: v("project-08-mcc-bts"),
    loop: `${BASE}/videos/loops/project-08-mcc-bts-loop.mp4`,
    poster: p("project-08-mcc-bts"),
    igUrl: "https://www.instagram.com/reel/DfHmxg2s5Ro/",
  },
];

// Verified public facts only (Instagram bio, 13 Dec 2026).
export const bobby = {
  name: "Abhinav Shripati",
  alias: "Bobby",
  bio: "No copies, just myself.",
  agency: { name: "MyContentCrafters", url: "https://www.instagram.com/mycontentcrafters/" },
  instagram: { handle: "@bobby._69", url: "https://www.instagram.com/bobby._69/" },
  youtube: "https://m.youtube.com/channel/UCUfm2MER-Ox9EB_FWRA-T7w",
};

export const fmtDur = (s: number) => {
  const m = Math.floor(s / 60);
  const r = Math.round(s % 60);
  return `${m}:${String(r).padStart(2, "0")}`;
};
