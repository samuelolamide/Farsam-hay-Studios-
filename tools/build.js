const fs = require("fs");
const path = require("path");
const { SITE_URL, LAST_MOD, services, projects } = require("./data");
const { write } = require("./build-home");
const { homePage } = require("./build-home");
const {
  workPage, studioPage, servicesPage, contactPage, privacyPage, notFoundPage,
} = require("./build-pages");
const { projectPage, servicePage } = require("./build-detail");

const OUT = path.resolve(__dirname, "..", "site");
const url = (file) => (file === "index.html" ? SITE_URL + "/" : SITE_URL + "/" + file);

/* ---------------- pages ---------------- */
write("index.html", homePage());
write("work.html", workPage());
write("services.html", servicesPage());
write("studio.html", studioPage());
write("contact.html", contactPage());
write("privacy.html", privacyPage());
write("404.html", notFoundPage());

services.forEach((s) => write("service-" + s.slug + ".html", servicePage(s)));
projects.forEach((p) => write("project-" + p.slug + ".html", projectPage(p)));

/* ---------------- sitemap ---------------- */
const staticPages = [
  ["index.html", "1.0"],
  ["work.html", "0.9"],
  ["services.html", "0.9"],
  ["studio.html", "0.8"],
  ["contact.html", "0.8"],
  ["privacy.html", "0.3"],
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${staticPages
  .map(
    ([file, priority]) => `  <url>
    <loc>${url(file)}</loc>
    <lastmod>${LAST_MOD}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`
  )
  .join("\n")}
${services
  .map(
    (s) => `  <url>
    <loc>${url("service-" + s.slug + ".html")}</loc>
    <lastmod>${LAST_MOD}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`
  )
  .join("\n")}
${projects
  .map(
    (p) => `  <url>
    <loc>${url("project-" + p.slug + ".html")}</loc>
    <lastmod>${LAST_MOD}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.7</priority>
    <image:image>
      <image:loc>${SITE_URL}/${p.image}</image:loc>
      <image:title>${p.title.replace(/&/g, "&amp;")}</image:title>
    </image:image>
  </url>`
  )
  .join("\n")}
</urlset>
`;
writeFile("sitemap.xml", sitemap);

/* ---------------- robots ---------------- */
writeFile(
  "robots.txt",
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
);

/* ---------------- web manifest ---------------- */
writeFile(
  "site.webmanifest",
  JSON.stringify(
    {
      name: "Farsam'hay Studios",
      short_name: "Farsam'hay",
      description: "Architectural design, 3D visualization, interiors and animation in Nigeria.",
      start_url: "/",
      display: "standalone",
      background_color: "#0f1418",
      theme_color: "#0f1418",
      icons: [
        { src: "assets/img/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "assets/img/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
    },
    null,
    2
  )
);

/* ---------------- vercel config ---------------- */
const csp =
  "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self'; img-src 'self' data:; media-src 'self'; font-src 'self'; connect-src 'self'; form-action 'self'; base-uri 'self'; frame-ancestors 'none'; upgrade-insecure-requests";

const vercel = {
  $schema: "https://openapi.vercel.sh/vercel.json",
  trailingSlash: false,
  headers: [
    {
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
        { key: "Content-Security-Policy", value: csp },
      ],
    },
    {
      source: "/assets/img/(.*)",
      headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
    },
    {
      source: "/assets/fonts/(.*)",
      headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
    },
    {
      source: "/assets/media/(.*)",
      headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
    },
    {
      source: "/assets/(css|js)/(.*)",
      headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
    },
  ],
  rewrites: [
    { source: "/hero.mp4", destination: "/assets/media/hero.mp4" },
    { source: "/hero-poster.jpg", destination: "/assets/img/hero-poster.webp" },
    { source: "/og.jpg", destination: "/assets/img/og.jpg" },
    { source: "/logo.png", destination: "/assets/img/logo.webp" },
  ],
};

writeFile("vercel.json", JSON.stringify(vercel, null, 2) + "\n");

/* ---------------- helper ---------------- */
function writeFile(file, content) {
  fs.mkdirSync(path.dirname(path.join(OUT, file)), { recursive: true });
  fs.writeFileSync(path.join(OUT, file), content, "utf8");
  console.log("wrote", file, (Buffer.byteLength(content) / 1024).toFixed(1) + "kb");
}
