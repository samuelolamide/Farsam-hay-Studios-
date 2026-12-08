const fs = require("fs");
const path = require("path");
const C = require("./components");
const {
  SITE_URL, PHONE, PHONE_DISPLAY, WA, IG, ADDRESS, MAPS, waLink,
  services, projects, processSteps, values, faqs, testimonials, stats,
  ICONS, esc, head, header, footer, projectCard, ctaBand, breadcrumbs,
} = C;

const OUT = path.resolve(__dirname, "..", "site");

function write(file, html) {
  fs.mkdirSync(path.dirname(path.join(OUT, file)), { recursive: true });
  fs.writeFileSync(path.join(OUT, file), html, "utf8");
  console.log("wrote", file, (Buffer.byteLength(html) / 1024).toFixed(1) + "kb");
}

function icon(name) {
  return ICONS[name] || "";
}

function statusLine() {
  return `<p class="filter-status" role="status" aria-live="polite" data-filter-status>Showing ${projects.length} projects</p>`;
}

/* =====================================================================
   HOME
   ===================================================================== */
function homePage() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured).slice(0, 4);

  return (
    head({
      title: "Farsam'hay Studios — Architecture & 3D Visualization, Nigeria",
      description:
        "Architectural design, 3D visualization, interiors and animation studio in Lagos, Nigeria. Designs you can see before they're built.",
      slug: "index.html",
      preload: "assets/img/hero-poster.webp",
    }) +
    header("index.html") +
    `<main id="main" tabindex="-1">
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-inner">
      <div class="hero-copy">
        <p class="kicker">Architecture &amp; visualization · Lagos</p>
        <h1 id="hero-title">Architectural designs you can <em>see</em> before they're built.</h1>
        <p class="lede">Farsam'hay Studios is an architecture and visualization practice shaping homes, workplaces and commercial spaces across Nigeria.</p>
        <div class="hero-actions">
          <a class="btn btn--primary" href="${waLink("Hello Farsam'hay Studios, I would like to start a project.")}" target="_blank" rel="noopener">Start a project ${icon("arrow")}<span class="sr-only"> (opens in a new tab)</span></a>
          <a class="btn btn--ghost-light" href="work.html">See the work</a>
        </div>
        <div class="hero-stats">
          ${stats
            .map(
              (s) => `<div class="hero-stat"><strong>${s.value}</strong><span>${s.label}</span></div>`
            )
            .join("")}
        </div>
      </div>
      <div class="hero-media" data-reveal data-reveal-delay="1">
        <div class="hero-frame">
          <video data-hero-video poster="assets/img/hero-poster.webp" preload="metadata" muted loop playsinline aria-hidden="true" tabindex="-1">
            <source data-src="assets/media/hero.mp4" type="video/mp4" />
          </video>
          <span class="hero-badge">Studio reel</span>
          <div class="hero-caption">
            <div>
              <strong>Bunga High Estate</strong>
              <span>Eleme New City · Port Harcourt</span>
            </div>
            <button class="motion-toggle" type="button" data-motion-toggle hidden aria-label="Pause background video">
              ${icon("check")}
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <div class="brand-strip" role="region" aria-label="What the studio does">
    <div class="brand-strip-inner">
      <span>Architectural design</span>
      <span>3D visualization</span>
      <span>Interior design</span>
      <span>Architectural animation</span>
      <span>Project management</span>
    </div>
  </div>

  <section class="section" id="work" aria-labelledby="work-title">
    <div class="container container--wide">
      <div class="section-head">
        <div data-reveal>
          <p class="kicker">Selected work</p>
          <h2 class="h-display" id="work-title">Ten projects.<br /><em>One standard.</em></h2>
        </div>
        <div data-reveal data-reveal-delay="1">
          <p class="lede">Homes, offices, retail and commercial schemes — each one drawn, tested and shown before a single block is laid.</p>
          <p class="section-head-link"><a class="link-arrow" href="work.html">View all projects ${icon("arrow")}</a></p>
        </div>
      </div>
      <div class="work-grid">
        ${featured.map((p) => projectCard(p, true)).join("")}
        ${rest.map((p) => projectCard(p)).join("")}
      </div>
    </div>
  </section>

  <section class="section section--paper" id="services" aria-labelledby="services-title">
    <div class="container container--wide">
      <div class="section-head">
        <div data-reveal>
          <p class="kicker">What we do</p>
          <h2 class="h-display" id="services-title">From first sketch<br />to <em>final render.</em></h2>
        </div>
        <div data-reveal data-reveal-delay="1">
          <p class="lede">Four disciplines that work as one process. Take the full journey or commission just the piece you need.</p>
          <p class="section-head-link"><a class="link-arrow" href="services.html">Explore services ${icon("arrow")}</a></p>
        </div>
      </div>
      <div class="services-grid">
        ${services
          .map(
            (s, i) => `<a class="service-card${i === 1 ? " service-card--ink" : i === 3 ? " service-card--sky" : ""}" href="service-${s.slug}.html" data-reveal data-reveal-delay="${i % 3}">
          <span class="card-num"><span>${s.num} / Service</span>${icon(i === 0 ? "compass" : i === 1 ? "layers" : i === 2 ? "shield" : "spark")}</span>
          <h3>${s.title}</h3>
          <p>${s.short}</p>
          <span class="card-footer"><span class="link-arrow">Explore ${icon("arrow")}</span></span>
        </a>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="studio-title">
    <div class="container">
      <div class="studio-grid">
        <div class="studio-media" data-reveal>
          <img src="assets/img/projects/bunga-high-estate-2.webp" alt="Bunga High Estate duplex viewed from the garden" width="563" height="586" loading="lazy" decoding="async" />
          <div class="studio-note">
            <div>
              <span>Based in</span>
              <strong>Lagos, Nigeria</strong>
            </div>
            <span>Working nationwide</span>
          </div>
        </div>
        <div class="studio-copy" data-reveal data-reveal-delay="1">
          <p class="kicker">The studio</p>
          <h2 class="h-display" id="studio-title">We Envision.<br />We Design.<br /><em>We Build.</em></h2>
          <p>Farsam'hay Studios is an architectural design and visualization practice. We believe a building should be understood long before it is constructed — by the people paying for it, the people building it and the people who will live in it.</p>
          <p>That conviction shapes how we work: drawings and renders developed together, decisions made on screen, and a design that survives contact with the site.</p>
          <ul class="studio-values">
            ${values
              .map(
                (v) => `<li>${icon(v.icon)}<div><strong>${v.title}</strong><span>${v.text}</span></div></li>`
              )
              .join("")}
          </ul>
          <a class="btn btn--dark" href="studio.html">Meet the studio ${icon("arrow")}</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--paper" id="process" aria-labelledby="process-title">
    <div class="container">
      <div class="section-head">
        <div data-reveal>
          <p class="kicker">How we work</p>
          <h2 class="h-display" id="process-title">A clear path from<br /><em>idea to handover.</em></h2>
        </div>
        <div data-reveal data-reveal-delay="1">
          <p class="lede">No mystery, no endless revisions. Four stages, each with something concrete to review and approve.</p>
        </div>
      </div>
      <div class="process-grid">
        ${processSteps
          .map(
            (step, i) => `<article class="process-step" data-reveal data-reveal-delay="${i % 3}">
          <span class="step-num">${step.num}</span>
          <h3>${step.title}</h3>
          <p>${step.text}</p>
        </article>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <section class="manifesto" aria-labelledby="manifesto-title">
    <img src="assets/img/projects/bunga-high-estate-4.webp" alt="" width="570" height="603" loading="lazy" decoding="async" />
    <div class="container manifesto-inner">
      <div data-reveal>
        <blockquote id="manifesto-title">A drawing is a promise.<br />A render makes it <em>visible.</em></blockquote>
        <p class="manifesto-caption"><span>Our approach</span><span>Lagos</span><span>Nigeria</span></p>
      </div>
      <div class="manifesto-copy" data-reveal data-reveal-delay="1">
        <p>Great architecture is not a style. It is a series of well-considered decisions: how you arrive, where the light lands, how a room feels at 7am and how the building ages.</p>
        <p>We use visualization to make those decisions legible, then documentation to make them real.</p>
      </div>
    </div>
  </section>

  <section class="section section--paper" aria-labelledby="voices-title">
    <div class="container">
      <div class="section-head">
        <div data-reveal>
          <p class="kicker">Client voices</p>
          <h2 class="h-display" id="voices-title">What it feels like<br />to <em>work with us.</em></h2>
        </div>
        <div data-reveal data-reveal-delay="1">
          <p class="lede">The best projects run on clear decisions and honest conversations. Here is how that lands with clients.</p>
        </div>
      </div>
      <div class="voices-grid">
        ${testimonials
          .map(
            (t, i) => `<figure class="voice-card" data-reveal data-reveal-delay="${i % 3}">
          <span class="voice-mark" aria-hidden="true">“</span>
          <blockquote><p>${t.quote}</p></blockquote>
          <figcaption><strong>${t.name}</strong><span>${t.detail}</span></figcaption>
        </figure>`
          )
          .join("")}
      </div>
    </div>
  </section>

  ${ctaBand()}
</main>` +
    footer()
  );
}

module.exports = { write, homePage, OUT, statusLine };
