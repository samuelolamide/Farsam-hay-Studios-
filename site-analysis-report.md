# Farsam’hay Studios — Website Archive Analysis

**Analysed:** 3 December 2026  
**Source archive:** `farsamhay-site (1).zip` (4,039,021 bytes, 15 files, flat structure)  
**Unpacked to:** `extracted/`  
**Production URL checked:** https://farsamhay-studios.vercel.app/

---

## 1. Executive summary

The archive is a **static, single-page marketing site** for an architectural design studio. It contains no framework, build config, or backend — just one `index.html`, one hero video, images, `robots.txt`, and `sitemap.xml`.

Overall it is a clean, valid, well-structured one-pager with a clear WhatsApp conversion path. The main problems are:

1. **Production is missing key assets.** The live site references `/hero.mp4` but it returns **404**, so the hero video does not play. `/og.jpg` and `/og.png` are also **404**, and the live HTML contains no `og:image` at all — social shares have no preview image.
2. **The archive uses unoptimised image assets.** `logo.png` is **139 KB** for a logo displayed at **79×48 px**, and the five portfolio JPGs total **314 KB**. The live deployment already has much smaller WebP versions (logo **7.6 KB**, portfolio **~88 KB** total), so deploying this archive as-is would be a performance regression.
3. **The 3.3 MB autoplay hero video is the dominant page weight** and is duplicated in a second `<video>` element. On desktop both videos play; on mobile the hidden one is still initialised and buffered.
4. **Accessibility contrast issues**: `--ink-subtle` on `--paper` is **4.22:1** (fails WCAG AA for 12 px text), and the `#50bcfa` focus ring is **2.12:1** on white (fails the 3:1 non-text contrast requirement).
5. **Content is thin**: only one portfolio project, no about/process/testimonials/FAQ, and no visible location beyond “Nigeria” (the project address is listed, but the business NAP is weak for local SEO).

**Verdict:** good visual/technical foundation, but fix the production asset mismatch and image/video weight before promoting the site.

---

## 2. Archive inventory

| File | Size | Role | Notes |
|---|---:|---|---|
| `index.html` | 20,396 B | Page | Valid, single page, inline CSS + JS |
| `hero.mp4` | 3,300,440 B | Hero video | 47.0 s, 576×1024, H.264/AVC, no audio, moov at front |
| `hero-poster.jpg` | 30,795 B | Video poster | 480×854, 9:16 |
| `logo.png` | 139,367 B | Header logo | 656×400 RGBA; displayed at 79×48 |
| `favicon.png` | 6,752 B | Favicon | 128×128 |
| `og.jpg` | 30,274 B | Social card | 1200×630 — correct size |
| `og.png` | 119,945 B | Unused | 1200×630; not referenced |
| `twitter.png` | 112,275 B | Unused | 1200×600; not referenced |
| `project-bunga.jpg` | 80,825 B | Portfolio | 595×634 |
| `project-bunga-2.jpg` | 53,435 B | Portfolio | 563×586 |
| `project-bunga-3.jpg` | 60,878 B | Portfolio | 562×616 |
| `project-bunga-4.jpg` | 57,728 B | Portfolio | 570×603 |
| `project-bunga-5.jpg` | 60,952 B | Portfolio | 570×596 |
| `robots.txt` | 82 B | Crawl rules | Allows all, points to sitemap |
| `sitemap.xml` | 170 B | Sitemap | One URL, no `lastmod` |

**Total uncompressed:** 4,074,314 B (~3.89 MiB)  
**Unused assets:** `og.png` + `twitter.png` = 232,220 B (~5.7% of the archive)  
**Media used on first load:** video 3.30 MB + logo 0.14 MB + poster 0.03 MB + HTML 0.02 MB ≈ **3.49 MB**, plus fonts and portfolio images.

---

## 3. Production vs archive (important)

The live site is **not the same build** as this archive.

| Check | Live production | Archive |
|---|---|---|
| HTML size | 19,216 B | 20,396 B |
| Title | `... Architectural Design & 3D Visualization` | `... Architectural Design & 3D Visualization in Nigeria` |
| Meta description | Shorter, no WhatsApp CTA | Longer, includes WhatsApp CTA |
| `meta robots` | Missing | `index,follow,max-image-preview:large` |
| `og:image` | **Missing from HTML** | Present (`og.jpg`) |
| JSON-LD `image` / `logo` | Missing | Present |
| Logo | `logo.webp` (7,596 B) — 200 OK | `logo.png` (139,367 B) |
| Hero poster | `hero-poster.webp` (17,752 B) — 200 OK | `hero-poster.jpg` (30,795 B) |
| Hero video | `/hero.mp4` — **404** | `hero.mp4` present |
| Portfolio images | `.webp` (15–20 KB each) — 200 OK | `.jpg` (53–81 KB each) |
| `og.jpg` | **404** | Present |
| `og.png` / `twitter.png` | 404 | Present but unused |
| Hero background fallback | `background:var(--ink)` present | **Missing** |
| Unused `.tile` CSS | Absent | Present |

### What this means

- The live deployment has already been **image-optimised** to WebP, but it lost the hero video and social image in the process.
- The archive appears to be a **newer SEO/content revision using JPG/PNG source assets**, not the optimised production build.
- **Do not deploy the archive as-is** without merging assets. You would fix the missing video/OG image but make the page several times heavier.
- Also re-add `background: var(--ink)` to `.hero` in the archive — it is a useful fallback if the poster/video fails.

---

## 4. Page and content structure

Single page with anchored navigation:

1. **Header** — logo, Services / Work / Start a Project; mobile `<details>` menu.
2. **Hero** — background video, poster, headline “Designs you can see before they’re built.”, Nigeria positioning, WhatsApp CTA.
3. **Services** — 4 cards: Architectural Designs, 3D Visualizations, Interior Design, Architectural Animations; each links to WhatsApp with a prefilled message.
4. **Portfolio** — one project, “Bunga High Estate”, with a 5-image slider, description, location, plot size, credit, Instagram link.
5. **Contact** — WhatsApp CTA and phone number.
6. **Footer** — copyright and Instagram.

**Strengths:** clear hierarchy (one `h1`, section `h2`s, card `h3`s), descriptive alt text, visible phone number, consistent CTA language, prefilled WhatsApp messages per service.

**Weaknesses:** one project only; no about/team/credentials; no process/timeline; no testimonials; no FAQ; no email or physical address; WhatsApp is the only conversion channel.

---

## 5. Technical validation

- HTML parsed with no unclosed or mismatched tags.
- Every local asset reference resolves inside the archive.
- All internal anchors (`#top`, `#services`, `#work`, `#contact`) exist.
- External links use `rel="noopener"`.
- `robots.txt` and `sitemap.xml` are consistent and reference the canonical Vercel URL.
- No duplicate IDs or broken internal links found.

### Responsive check (headless Chrome)

Tested at ~500, ~752, ~1008 and ~1424 CSS px viewport widths:

- **No page-level horizontal overflow** at any tested width.
- The slider track is intentionally wider than the viewport inside its own scroll container.
- The blurred hero video extends past the hero edges but is clipped by `overflow:hidden`.
- At desktop widths the 9:16 poster frame and copy fit without overlap (frame 265×471 at ~1008 px; 317×564 at ~1424 px).

### Media details

- `hero.mp4`: 47.0 s, 576×1024, H.264, **no audio track**, ~562 kbps, `moov` atom before `mdat` (good for progressive playback).
- Poster: 480×854 — matches the video’s 9:16 ratio.
- OG image: 1200×630 — correct for Open Graph/Twitter large card.

---

## 6. Performance findings

| Finding | Detail | Impact |
|---|---|---|
| **Hero video weight** | 3.3 MB, `preload="auto"`, autoplay on load | High — downloads before interaction, especially costly on mobile data |
| **Duplicate video element** | `hero-bg` + `hero-frame`; JS copies the src | High — desktop plays/decodes two videos; mobile still initialises the hidden one (`readyState 4` observed) |
| **Oversized logo** | 656×400 PNG (139 KB) shown at 79×48 | High — live WebP is 7.6 KB; save ~132 KB |
| **Portfolio JPGs** | 313.8 KB total; live WebP total ~87.7 KB | High — save ~226 KB |
| **Poster JPG** | 30.8 KB vs live WebP 17.8 KB | Low — save ~13 KB |
| **Unused images** | `og.png` (120 KB) + `twitter.png` (112 KB) | Low — remove from deploy |
| **Render-blocking fonts** | Google Fonts CSS for 2 families / 4 weights | Medium — extra connection + render delay |
| **No asset caching** | Live assets return `Cache-Control: max-age=0, must-revalidate` | Medium — repeat visits revalidate everything |
| **No poster preload** | Hero poster is discovered late | Low/Medium — possible LCP delay |

**Estimated first-load weight of this archive:** ~3.5 MB before fonts and lazy portfolio images; ~3.8–3.9 MB once the portfolio images load.

**Recommended target:** poster-first hero, compressed/short video (~1–1.5 MB), WebP/AVIF images, ~100–150 KB non-video payload. The live site currently achieves ~130 KB because the video is missing — that is not the intended state.

### Video recommendations

- Shorten the loop (15–20 s is usually enough).
- Re-encode at a lower bitrate (H.264 CRF ~28–30) and/or provide WebM/AV1.
- Use `preload="metadata"` (or `none`) and start playback after load/interaction.
- On mobile or `prefers-reduced-motion` / Save-Data, show the poster only.
- Remove the second `<video>` and use one element with CSS for the desktop frame, or only set the frame `src` at `min-width:768px`.

---

## 7. SEO findings

**Working:**
- Canonical URL, `og:url`, descriptive title/description, `robots` meta, `theme-color`.
- `ProfessionalService` JSON-LD with name, URL, phone, area served, Instagram, services.
- Open Graph and Twitter card tags in the archive (but not in live HTML).
- Semantic headings, descriptive image alt text, clean URL structure, sitemap + robots.
- Mobile-friendly viewport and tap targets.

**Improvements:**
- **Title is long** (75 raw characters / ~71 visible). Brand-first pushes “in Nigeria” toward truncation. Test a shorter variant such as `Architectural Design & 3D Visualization in Nigeria | Farsam’hay Studios` or `Farsam’hay Studios — Architecture & 3D Visualization, Nigeria`.
- **Only one indexable page.** Add service pages (Architectural Design, 3D Visualization, Interior Design, Animation) and project pages to create keyword surface and internal links.
- **Schema can be enriched**: add `addressLocality` (Port Harcourt), `priceRange`, `openingHours`, `geo`, `@id`, and a `hasOfferCatalog` for services. Add `WebSite` schema.
- **Local SEO**: put “Port Harcourt, Rivers State, Nigeria” in the contact section/footer and keep the same NAP everywhere (site, Instagram, Google Business Profile).
- **Sitemap** has no `lastmod`; add it when pages are added.
- **Twitter tags**: add `twitter:description` and `twitter:image:alt`.
- **OG image**: `og.jpg` exists in the archive but 404s on production. Fix the deploy and test with a social debugger.
- **H1** could include the primary keyword: e.g. “Architectural designs you can see before they’re built.”
- **Thin portfolio**: one project limits long-tail search and trust. Add 2–3 more projects with location/scope details.

---

## 8. Accessibility findings

**Good:**
- One `h1`, logical heading order.
- Descriptive alt text on portfolio images.
- 44 px minimum tap targets for links/buttons.
- Native `<details>` mobile menu.
- Decorative videos are `aria-hidden` and `tabindex="-1"`.
- Slider supports keyboard arrows and has labelled previous/next buttons.
- `prefers-reduced-motion` disables smooth scrolling, slider autoplay, and pauses hero videos.

**Issues:**
| Issue | Detail | Fix |
|---|---|---|
| Muted text contrast | `#6b7780` on `#f1f6fa` = **4.22:1**; used at 12 px (`sec-cap`, slider count, contact number) | Darken to ~`#5f6b74` (5.02:1) or `#5c6872` (5.25:1) |
| Focus ring contrast | `#50bcfa` on white = **2.12:1** | Use `outline:2px solid #136fa8` (5.43:1) or `#161717` |
| Unlabelled nav landmarks | Two `<nav>` elements (desktop + mobile) with no `aria-label` | Add `aria-label="Primary"` / `aria-label="Mobile"` |
| No skip link | Keyboard users must tab through header | Add a “Skip to content” link |
| Slider announcements | Count is visual only | Add `aria-live="polite"` to the count; consider `aria-roledescription="carousel"` |
| New-tab links | Instagram/WhatsApp open a new tab silently | Add visually hidden “(opens in new tab)” text |
| Mobile menu state | Menu stays open after choosing a link | Close the `<details>` on link click |

---

## 9. Security and deployment findings

**Working:**
- HTTPS with HSTS preload (Vercel).
- External links include `rel="noopener"`.
- No forms, cookies, analytics, or obvious injection surface.
- Static site, no server-side code.

**Missing / recommended:**
- Add security headers via `vercel.json`:
  - `Content-Security-Policy` (needs hashes/nonces for the inline script/style, or `'unsafe-inline'` as a temporary compromise)
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy` (camera, microphone, geolocation off)
  - `frame-ancestors 'none'` / `X-Frame-Options: DENY`
- Add long-lived caching for images/video/fonts (`Cache-Control: public, max-age=31536000, immutable` for fingerprinted assets; `max-age=86400` or longer for stable images).
- Add a branded `404.html` — the live 404 is Vercel’s plain-text response.
- Add `apple-touch-icon` (180×180) and a `favicon.ico` fallback.
- Add a `vercel.json` only if you need headers/redirects; it is not otherwise required.
- Asset paths were changed from root-absolute (`/logo.png`, `/hero.mp4`) to relative (`logo.png`, `hero.mp4`), so the page now works both when opened locally and when deployed at the domain root.
- No privacy policy. Add one before introducing analytics or lead forms.

---

## 10. Prioritised action plan

### P0 — fix before promoting
1. **Fix the production deploy**: make `/hero.mp4`, `/og.jpg`, and the OG/Twitter tags live; verify with a social share debugger and a 200 response.
2. **Keep the WebP assets**: update `index.html` to use `logo.webp`, `hero-poster.webp`, and `project-bunga*.webp` (or convert the archive’s JPG/PNG assets). Do not ship the 139 KB logo and 314 KB JPG set.
3. **Re-add `background: var(--ink)` to `.hero`** as a fallback.
4. **Tackle the video**: remove the duplicate `<video>`, use `preload="metadata"`, shorten/compress the loop, and show poster-only on mobile/reduced-motion.

### P1 — quality and robustness
5. Fix muted-text contrast (`#5f6b74` or darker) and the focus ring (`#136fa8`).
6. Add `aria-label`s to the two navs and a skip link; add `aria-live` to the slider count.
7. Add security headers, asset caching, `404.html`, and an apple-touch-icon.
8. Remove `og.png` and `twitter.png` from the deploy (or use `twitter.png` deliberately and add `twitter:description`).

### P2 — growth
9. Add 2–3 more projects, an About/Process section, testimonials, and an FAQ.
10. Create service and project pages; add `lastmod` to the sitemap.
11. Add a visible Port Harcourt address/location, an email option, and a privacy policy.
12. Enrich JSON-LD and consider a Google Business Profile link.

---

## 11. Quick reference: measured values

| Metric | Value |
|---|---|
| Archive size | 4,039,021 B (compressed zip) / 4,074,314 B (unpacked) |
| Hero video | 47.0 s, 576×1024, H.264, no audio, 3,300,440 B |
| Logo | 656×400 PNG, 139,367 B, displayed 79×48 |
| Portfolio images | 5 JPGs, 313,818 B total |
| Live WebP portfolio | 5 files, 87,698 B total |
| Live WebP logo | 7,596 B |
| Live WebP poster | 17,752 B |
| Unused images | 232,220 B |
| Muted text on paper | 4.22:1 (fails AA) |
| Focus ring on white | 2.12:1 (fails 3:1) |
| Page-level horizontal overflow | None at tested widths |
| Live `/hero.mp4` | **404** |
| Live `/og.jpg` | **404** |

---

*Report generated from the extracted archive plus live production checks. No site files were modified beyond unpacking and temporary local render tests.*
