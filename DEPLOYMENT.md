# Farsam'hay Studios — rebuild & deployment notes

The rebuilt site lives in **`site/`** and is ready to deploy. It is a static,
multi-page site with no build step required at deploy time.

## What was done

This rebuild implements the findings in `site-analysis-report.md`:

**P0**
- WebP assets throughout, with a 1.4 MB, 20-second hero video (`assets/media/hero.mp4`) instead of the 3.3 MB original.
- One hero `<video>` only. It is poster-first: the poster shows immediately, the video loads after idle on desktop only, and mobile / Save-Data / reduced-motion users get the poster only.
- `background: var(--ink)` fallback on the hero.
- `og.jpg` ships with the site, and every page has Open Graph and Twitter tags.
- `vercel.json` rewrites legacy `/hero.mp4`, `/og.jpg` and `/logo.png` paths into the new asset folder.

**P1**
- Muted text darkened to `#5f6b74`; focus ring changed to `#0f5f8f` on light and `#7accfb` on dark. All automated contrast checks pass.
- `aria-label`s on every nav, a skip link, a live filter status, a live gallery counter, and a mobile menu that closes on link click, Escape, or outside click.
- Security headers and asset caching in `vercel.json`.
- Branded `404.html`, apple-touch-icon, PNG icons and a multi-size `favicon.ico`.
- Self-hosted DM Sans / DM Serif Display fonts (no Google Fonts request).

**P2**
- 21 pages: home, work index, four service pages, ten project pages, studio, contact, privacy and 404.
- Ten projects built from the studio's Instagram captions and thumbnails.
- About/studio, process, testimonials, FAQ, Lagos location, privacy note.
- Sitemap with `lastmod` and image entries; enriched `ProfessionalService` / `WebSite` / `Service` / `CreativeWork` / `BreadcrumbList` JSON-LD.

## Preview locally

From the project root:

```bash
cd site
python -m http.server 4173
```

Then open <http://127.0.0.1:4173/>.

## Deploy to Vercel

**Option A — CLI**

```bash
cd site
vercel --prod
```

When prompted, set the framework preset to **Other** and leave the build command
and output directory empty (the folder is already static).

**Option B — dashboard**

Drag the `site` folder into a new Vercel project, or connect the repository and set
the **Root Directory** to `site`.

After deploying, check:

1. `https://YOUR-DOMAIN/hero.mp4` returns 200 (legacy rewrite) and `/assets/media/hero.mp4` plays.
2. `https://YOUR-DOMAIN/og.jpg` returns 200 with `image/jpeg`.
3. Paste the home URL into a social preview debugger (Facebook Sharing Debugger,
   LinkedIn Post Inspector) to confirm the card.
4. Run Lighthouse on mobile and desktop.
5. Submit `https://YOUR-DOMAIN/sitemap.xml` in Google Search Console.

## If the domain changes

The canonical domain is set once in `tools/data.js` as `SITE_URL`. Update it, then:

```bash
node tools/build.js
```

This regenerates every page, the sitemap, `robots.txt`, the web manifest and
`vercel.json`.

## Content that still needs real input

- **Testimonials are sample copy.** They are attributed by project type, not by a
  named client, and should be replaced with real quotes (or removed) before the
  site is promoted.
- **No public email address was found** in the archive, the live site or the
  Instagram profile. WhatsApp and phone are the only contact channels until a real
  email is supplied.
- **No street address or opening hours** were available. The site uses
  "Lagos, Lagos State, Nigeria" consistently; add a street address and
  opening hours to the footer and JSON-LD when the studio confirms them.
- Project years are set to the year the work was published on Instagram. Adjust if
  that is not accurate.
- The "challenge" and "response" paragraphs on each project page are written from
  the public captions and general design reasoning, not from a private brief. Read
  them once and correct any detail that does not match what actually happened.
- Instagram thumbnails are 360–640 px wide, which is the highest resolution
  exposed publicly. Replace them with original renders in
  `site/assets/img/projects/` (same filenames) when available, then rebuild.
- A Google Business Profile link can be added to the footer and `sameAs` once it
  exists.

## Source layout

```text
site/                     deployable static site
  assets/css/style.css    design system + all page styles
  assets/js/head.js       removes the no-js class before paint
  assets/js/main.js       menu, hero video, reveal, filters, gallery, enquiry form
  assets/img/             logo, mark, icons, OG image, project images
  assets/media/hero.mp4   compressed 20 s hero loop
  assets/fonts/           self-hosted WOFF2 fonts
tools/
  data.js                 projects, services, FAQs, testimonials, studio constants
  components.js           head, header, footer, cards, schema
  build-home.js           home page
  build-pages.js          work, services, studio, contact, privacy, 404
  build-detail.js         project and service templates
  build.js                writes pages, sitemap, robots, manifest, vercel.json
source-assets/            original Instagram thumbnails (not deployed)
extracted/                original archive (not deployed)
```

To change copy or add a project, edit `tools/data.js` and run `node tools/build.js`.
