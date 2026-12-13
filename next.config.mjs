/** @type {import('next').NextConfig} */
const isPages = process.env.GITHUB_PAGES === "true";
const base = isPages ? "/bobby-preview" : "";

const nextConfig = {
  reactStrictMode: true,
  // allow opening the dev server from a phone on the same Wi-Fi
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.16.*.*"],
  // GitHub Pages build: fully static site served from /bobby-preview
  ...(isPages && {
    output: "export",
    basePath: base,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
  env: {
    NEXT_PUBLIC_BASE_PATH: base,
    NEXT_PUBLIC_SITE_URL: isPages ? "https://eyeush-gif.github.io" : "http://localhost:3100",
  },
};
export default nextConfig;
