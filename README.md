# Farsam'hay Studios

Website for **Farsam'hay Studios**, an architecture and visualization practice based in
Lagos, Nigeria. The studio's line runs through the whole site: *We Envision. We Design.
We Build.*

- **Live site:** <https://farsamhay-studios.vercel.app>
- **Stack:** hand-built static HTML, CSS and vanilla JavaScript — no framework
- **Fonts:** self-hosted DM Sans and DM Serif Display
- **Deploy target:** Vercel (static, Root Directory = `site`)

## Structure

```text
site/                  deployable static site (what Vercel serves)
  *.html               21 pages: home, work, services, studio, contact,
                       privacy, 404, 4 service pages, 10 project pages
  assets/css/style.css  design system and all page styles
  assets/js/            progressive enhancement (menu, hero video, filters,
                       gallery, enquiry form)
  assets/img/           logo, icons, OG image, project images
  assets/media/         compressed hero video
  assets/fonts/         self-hosted WOFF2 fonts
tools/                 Node generators that write site/ from shared data
source-assets/         original Instagram thumbnails (reference, not deployed)
extracted/             original archived site (reference, not deployed)
```

## Rebuild

The HTML pages, sitemap, robots file, web manifest and `vercel.json` are generated
from `tools/`. Edit content in `tools/data.js` or the page generators, then:

```bash
node tools/build.js
```

Output is written to `site/`.

## Preview locally

```bash
cd site
python -m http.server 4173
```

Then open <http://127.0.0.1:4173/>.

## Deploy

```bash
cd site
vercel --prod
```

See [`DEPLOYMENT.md`](DEPLOYMENT.md) for the dashboard route, post-deploy checks and
the domain-change procedure.

## Content notes

- Testimonials are sample copy attributed by project type. Replace them with real
  client quotes before promoting the site.
- Project imagery uses the highest-resolution thumbnails exposed publicly on
  Instagram; replace them with original renders when available.
- The studio has no public email address on record. Contact runs through WhatsApp,
  phone and Instagram.
