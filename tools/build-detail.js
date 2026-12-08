const {
  SITE_URL, PHONE, PHONE_DISPLAY, waLink,
  services, projects, processSteps, faqs,
  ICONS, esc, head, header, footer, projectCard, ctaBand, breadcrumbs,
} = require("./components");
const { write, statusLine } = require("./build-home");

function galleryMarkup(project) {
  if (!project.gallery || project.gallery.length < 2) return "";
  return `<section class="gallery-wrap" aria-labelledby="gallery-title">
    <h2 class="sr-only" id="gallery-title">${esc(project.title)} image gallery</h2>
    <div class="gallery" role="region" data-gallery aria-roledescription="carousel" aria-label="${esc(project.title)} images">
      <div class="gallery-viewport">
        <div class="gallery-track" tabindex="0" aria-label="Scrollable image gallery">
          ${project.gallery
            .map(
              (g, i) => `<figure class="gallery-slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${project.gallery.length}">
            <img src="${g.src}" alt="${esc(g.alt)}" width="1000" height="800" loading="${i === 0 ? "eager" : "lazy"}" decoding="async" />
          </figure>`
            )
            .join("")}
        </div>
        <button class="gallery-btn gallery-btn--prev" type="button" data-gallery-prev aria-label="Previous image">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18 9 12l6-6"/></svg>
        </button>
        <button class="gallery-btn gallery-btn--next" type="button" data-gallery-next aria-label="Next image">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
        </button>
      </div>
      <div class="gallery-bar">
        <p class="gallery-count" aria-live="polite"><span data-gallery-current>1</span> / ${project.gallery.length} images</p>
        <div class="gallery-dots">
          ${project.gallery
            .map(
              (g, i) => `<button class="gallery-dot" type="button" data-gallery-dot aria-label="Go to image ${i + 1}" aria-current="${i === 0}"></button>`
            )
            .join("")}
        </div>
      </div>
    </div>
  </section>`;
}

function projectPage(project) {
  const related = projects
    .filter((p) => p.slug !== project.slug)
    .sort((a, b) => {
      const score = (p) => (p.categories.some((c) => project.categories.includes(c)) ? 1 : 0);
      return score(b) - score(a);
    })
    .slice(0, 3);

  const heroMedia = project.gallery.length
    ? project.gallery[0]
    : { src: project.image, alt: project.imageAlt };

  const pageUrl = SITE_URL + "/project-" + project.slug + ".html";
  const schema = {
    "@type": "CreativeWork",
    "@id": pageUrl + "#project",
    name: project.title,
    description: project.summary,
    image: SITE_URL + "/" + heroMedia.src,
    url: pageUrl,
    dateCreated: project.year,
    creator: { "@id": SITE_URL + "/#studio" },
    locationCreated: { "@type": "Place", name: project.location },
    genre: project.categories.join(", "),
  };

  const breadcrumbSchema = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
      { "@type": "ListItem", position: 2, name: "Work", item: SITE_URL + "/work.html" },
      { "@type": "ListItem", position: 3, name: project.title, item: pageUrl },
    ],
  };

  return (
    head({
      title: project.title + " — Farsam'hay Studios",
      description: project.summary.slice(0, 158),
      slug: "project-" + project.slug + ".html",
      schema: [schema, breadcrumbSchema],
      ogType: "article",
    }) +
    header("work.html") +
    `<main id="main" tabindex="-1">
  <article>
    <header class="project-hero">
      <div class="project-hero-inner">
        ${breadcrumbs([["index.html", "Home"], ["work.html", "Work"], ["project-" + project.slug + ".html", project.title]])}
        <div class="project-hero-grid">
          <div>
            <p class="kicker">${esc(project.scope)}</p>
            <h1>${esc(project.title)}</h1>
            <p class="lede">${esc(project.tagline)}</p>
          </div>
          <div class="project-hero-aside">
            <dl>
              <div><dt>Location</dt><dd>${esc(project.location)}</dd></div>
              <div><dt>Typology</dt><dd>${esc(project.facts[1] ? project.facts[1][1] : project.scope)}</dd></div>
              <div><dt>Year</dt><dd>${esc(project.year)}</dd></div>
              <div><dt>Status</dt><dd>${esc(project.facts[project.facts.length - 1][1])}</dd></div>
            </dl>
          </div>
        </div>
      </div>
      <div class="project-hero-media${heroMedia.src.includes("interiors") || heroMedia.src.includes("residential-lagos") ? " project-hero-media--portrait" : ""}">
        <img src="${heroMedia.src}" alt="${esc(heroMedia.alt)}" width="1000" height="800" fetchpriority="high" decoding="async" />
      </div>
    </header>

    <section class="project-body" aria-labelledby="project-story">
      <div class="container">
        <div class="project-body-grid">
          <div class="project-copy">
            <p class="kicker">The project</p>
            <h2 id="project-story">${esc(project.tagline)}</h2>
            <p>${esc(project.summary)}</p>
            <h2>The challenge</h2>
            <p>${esc(project.challenge)}</p>
            <h2>Our response</h2>
            <p>${esc(project.response)}</p>
            ${galleryMarkup(project)}
          </div>
          <aside class="project-sidebar" aria-labelledby="project-facts">
            <h2 id="project-facts">Project facts</h2>
            <dl class="project-facts">
              ${project.facts
                .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
                .join("")}
            </dl>
            <a class="btn btn--primary" href="${waLink("Hello Farsam'hay Studios, I saw the " + project.title + " project and would like something similar.")}" target="_blank" rel="noopener">Discuss a similar project ${ICONS.arrow}<span class="sr-only"> (opens in a new tab)</span></a>
          </aside>
        </div>
      </div>
    </section>
  </article>

  <section class="related" aria-labelledby="related-title">
    <div class="container container--wide">
      <div class="section-head">
        <div data-reveal>
          <p class="kicker">More work</p>
          <h2 class="h-display" id="related-title">Keep <em>looking.</em></h2>
        </div>
        <div data-reveal data-reveal-delay="1">
          <p class="lede">Three more projects from the studio.</p>
          <p class="section-head-link"><a class="link-arrow" href="work.html">All projects ${ICONS.arrow}</a></p>
        </div>
      </div>
      <div class="related-grid">
        ${related
          .map(
            (p) => `<a class="related-card" href="project-${p.slug}.html" data-reveal>
          <img src="${p.image}" alt="${esc(p.imageAlt)}" width="640" height="640" loading="lazy" decoding="async" />
          <div class="related-card__body"><span>${esc(p.scope)}</span><h3>${esc(p.title)}</h3></div>
        </a>`
          )
          .join("")}
      </div>
    </div>
  </section>

  ${ctaBand({
    kicker: "Start yours",
    title: "Like this?<br />Let's make <em>yours.</em>",
    text: "Send the site and a rough brief. We will tell you what is possible and what it will take.",
  })}
</main>` +
    footer()
  );
}

function servicePage(service) {
  const related = projects
    .filter((p) => {
      const map = {
        "architectural-design": "architecture",
        "3d-visualization": "visualization",
        "interior-design": "interior",
        "architectural-animation": "visualization",
      };
      return p.categories.includes(map[service.slug]);
    })
    .slice(0, 3);

  const pageUrl = SITE_URL + "/service-" + service.slug + ".html";
  const schema = {
    "@type": "Service",
    "@id": pageUrl + "#service",
    name: service.title,
    description: service.description,
    url: pageUrl,
    provider: { "@id": SITE_URL + "/#studio" },
    areaServed: { "@type": "Country", name: "Nigeria" },
    serviceType: service.title,
  };

  const breadcrumbSchema = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
      { "@type": "ListItem", position: 2, name: "Services", item: SITE_URL + "/services.html" },
      { "@type": "ListItem", position: 3, name: service.title, item: pageUrl },
    ],
  };

  return (
    head({
      title: service.title + " in Nigeria — Farsam'hay Studios",
      description: service.description.slice(0, 158),
      slug: "service-" + service.slug + ".html",
      schema: [schema, breadcrumbSchema],
    }) +
    header("services.html") +
    `<main id="main" tabindex="-1">
  <section class="page-hero">
    <div class="page-hero-inner">
      ${breadcrumbs([["index.html", "Home"], ["services.html", "Services"], ["service-" + service.slug + ".html", service.title]])}
      <p class="kicker">Service ${service.num}</p>
      <h1>${esc(service.title)}</h1>
      <p class="lede">${esc(service.short)}</p>
      <div class="page-hero-actions">
        <a class="btn btn--primary" href="contact.html">Start a project ${ICONS.arrow}</a>
        <a class="btn btn--ghost-light" href="work.html">See related work</a>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="service-intro">
    <div class="container">
      <div class="service-intro-grid">
        <div class="service-intro-media" data-reveal>
          <img src="${service.image}" alt="${esc(service.imageAlt)}" width="640" height="800" loading="lazy" decoding="async" />
        </div>
        <div class="service-intro-copy" data-reveal data-reveal-delay="1">
          <p class="kicker">What we deliver</p>
          <h2 id="service-intro">${esc(service.title)} that answers the brief.</h2>
          <p>${esc(service.description)}</p>
          <ul class="check-list">
            ${service.outcomes
              .map((o) => `<li>${ICONS.check}<span>${esc(o)}</span></li>`)
              .join("")}
          </ul>
          <a class="btn btn--dark" href="${waLink("Hello Farsam'hay Studios, I would like to enquire about " + service.title + ".")}" target="_blank" rel="noopener">Enquire about this service ${ICONS.arrow}<span class="sr-only"> (opens in a new tab)</span></a>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--paper" aria-labelledby="includes-title">
    <div class="container">
      <div class="section-head">
        <div data-reveal>
          <p class="kicker">Included</p>
          <h2 class="h-display" id="includes-title">What the scope<br /><em>covers.</em></h2>
        </div>
        <div data-reveal data-reveal-delay="1">
          <p class="lede">Scope is agreed in writing before work begins, so you always know what is included.</p>
        </div>
      </div>
      <div class="service-includes">
        ${service.includes
          .map(
            (item, i) => `<article class="include-card" data-reveal data-reveal-delay="${i % 3}">
          <span>${String(i + 1).padStart(2, "0")}</span>
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.text)}</p>
        </article>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <section class="section section--ink on-dark" aria-labelledby="service-process">
    <div class="container">
      <div class="section-head">
        <div data-reveal>
          <p class="kicker">Process</p>
          <h2 class="h-display" id="service-process">From first call<br />to <em>final file.</em></h2>
        </div>
      </div>
      <div class="process-grid">
        ${processSteps
          .map(
            (s, i) => `<article class="process-step" data-reveal data-reveal-delay="${i % 3}">
          <span class="step-num">${s.num}</span>
          <h3>${s.title}</h3>
          <p>${s.text}</p>
        </article>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <section class="related" aria-labelledby="service-work">
    <div class="container container--wide">
      <div class="section-head">
        <div data-reveal>
          <p class="kicker">Related work</p>
          <h2 class="h-display" id="service-work">${esc(service.title)} in <em>practice.</em></h2>
        </div>
        <div data-reveal data-reveal-delay="1">
          <p class="section-head-link"><a class="link-arrow" href="work.html">All projects ${ICONS.arrow}</a></p>
        </div>
      </div>
      <div class="related-grid">
        ${related
          .map(
            (p) => `<a class="related-card" href="project-${p.slug}.html" data-reveal>
          <img src="${p.image}" alt="${esc(p.imageAlt)}" width="640" height="640" loading="lazy" decoding="async" />
          <div class="related-card__body"><span>${esc(p.scope)}</span><h3>${esc(p.title)}</h3></div>
        </a>`
          )
          .join("")}
      </div>
    </div>
  </section>

  ${ctaBand({
    kicker: "Next step",
    title: "Need " + service.title.toLowerCase() + "<br />done <em>properly?</em>",
    text: "Send a short brief and any drawings you have. We will reply with scope, timing and a clear fee.",
  })}
</main>` +
    footer()
  );
}

module.exports = { projectPage, servicePage };
