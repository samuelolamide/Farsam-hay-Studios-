const {
  SITE_URL, PHONE, PHONE_DISPLAY, WA, IG, ADDRESS, MAPS, waLink,
  services, projects, processSteps, values, faqs, testimonials, stats,
} = require("./data");

const NAV = [
  ["work.html", "Work"],
  ["services.html", "Services"],
  ["studio.html", "Studio"],
  ["contact.html", "Contact"],
];

const ICONS = {
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  arrowUp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  phone:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z"/></svg>',
  whatsapp:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8.6 8.4c.2 1 .7 2.1 1.5 2.9.8.8 1.9 1.3 2.9 1.5l1-1c.2-.2.5-.2.8-.1l1.4.5c.3.1.4.4.4.7 0 1-.8 1.8-1.8 1.8-3 0-5.5-2.5-5.5-5.5 0-1 .8-1.8 1.8-1.8.3 0 .6.1.7.4l.5 1.4c.1.3 0 .6-.1.8l-.8.8"/></svg>',
  pin:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  instagram:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg>',
  compass:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/></svg>',
  layers:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/><path d="m3 17 9 5 9-5"/></svg>',
  shield:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/><path d="m8.5 12 2.5 2.5 5-5"/></svg>',
  spark:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></svg>',
  print:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/></svg>',
};

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function absUrl(path) {
  if (!path) return SITE_URL + "/";
  return SITE_URL + "/" + path.replace(/^\/+/, "");
}

function head({
  title,
  description,
  slug,
  ogImage = "assets/img/og.jpg",
  noindex = false,
  bodyClass = "",
  preload,
  schema = [],
  ogType = "website",
}) {
  const canonical = slug === "index.html" || !slug ? SITE_URL + "/" : absUrl(slug);
  const og = absUrl(ogImage);
  const graph = [
    {
      "@type": "ProfessionalService",
      "@id": SITE_URL + "/#studio",
      name: "Farsam'hay Studios",
      description:
        "Architectural design, 3D visualization, interior design and architectural animation studio based in Lagos, Nigeria.",
      url: SITE_URL + "/",
      telephone: PHONE,
      image: og,
      logo: absUrl("assets/img/icon-512.png"),
      priceRange: "₦₦",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lagos",
        addressRegion: "Lagos State",
        addressCountry: "NG",
      },
      geo: { "@type": "GeoCoordinates", latitude: 6.5244, longitude: 3.3792 },
      areaServed: [
        { "@type": "City", name: "Lagos" },
        { "@type": "City", name: "Port Harcourt" },
        { "@type": "State", name: "Rivers State" },
        { "@type": "Country", name: "Nigeria" },
      ],
      sameAs: [IG],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Architecture and visualization services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, url: absUrl("service-" + s.slug + ".html") },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": SITE_URL + "/#website",
      url: SITE_URL + "/",
      name: "Farsam'hay Studios",
      publisher: { "@id": SITE_URL + "/#studio" },
      inLanguage: "en-NG",
    },
    ...schema,
  ];

  return `<!DOCTYPE html>
<html lang="en-NG" class="no-js">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="canonical" href="${canonical}" />
  <meta name="robots" content="${noindex ? "noindex,follow" : "index,follow,max-image-preview:large"}" />
  <meta name="theme-color" content="#0f1418" />
  <meta name="author" content="Farsam'hay Studios" />
  <meta name="geo.region" content="NG-LA" />
  <meta name="geo.placename" content="Lagos" />
  <meta property="og:type" content="${ogType}" />
  <meta property="og:site_name" content="Farsam'hay Studios" />
  <meta property="og:locale" content="en_NG" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${og}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Farsam'hay Studios — architectural design and 3D visualization in Nigeria" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${og}" />
  <meta name="twitter:image:alt" content="Farsam'hay Studios — architectural design and 3D visualization in Nigeria" />
  <link rel="icon" href="assets/img/favicon.ico" sizes="any" />
  <link rel="icon" type="image/png" href="assets/img/favicon-32.png" sizes="32x32" />
  <link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png" />
  <link rel="manifest" href="site.webmanifest" />
  <link rel="preload" href="assets/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="preload" href="assets/fonts/dm-serif-display-latin.woff2" as="font" type="font/woff2" crossorigin />
  ${preload ? `<link rel="preload" as="image" href="${preload}" fetchpriority="high" />` : ""}
  <link rel="stylesheet" href="assets/css/style.css" />
  <script src="assets/js/head.js"></script>
  <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph })}</script>
</head>
<body id="top"${bodyClass ? ` class="${bodyClass}"` : ""}>
  <a class="skip-link" href="#main">Skip to content</a>
`;
}

function header(active) {
  const desktop = NAV.map(
    ([href, label]) =>
      `<a href="${href}"${active === href ? ' aria-current="page"' : ""}>${label}</a>`
  ).join("");
  const mobile = NAV.map(
    ([href, label]) =>
      `<a href="${href}"${active === href ? ' aria-current="page"' : ""}>${label}${ICONS.arrow}</a>`
  ).join("");

  return `<header class="site-header">
  <div class="header-inner">
    <a class="brand" href="index.html" aria-label="Farsam'hay Studios — home">
      <img src="assets/img/mark.webp" width="120" height="104" alt="" />
      <span class="brand-name"><strong>Farsam'hay</strong><span>Studios</span></span>
    </a>
    <nav class="nav-desktop" aria-label="Primary">${desktop}</nav>
    <a class="btn btn--primary btn--sm header-cta" href="contact.html">Start a project ${ICONS.arrow}</a>
    <details class="menu">
      <summary>Menu</summary>
      <nav class="menu-panel" aria-label="Mobile">
        ${mobile}
        <a class="btn btn--primary" href="contact.html">Start a project ${ICONS.arrow}</a>
      </nav>
    </details>
  </div>
</header>
`;
}

function footer() {
  const serviceLinks = services
    .map((s) => `<li><a href="service-${s.slug}.html">${s.title}</a></li>`)
    .join("");
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <img src="assets/img/logo.webp" width="160" height="98" alt="Farsam'hay Studios" />
        <p>Architectural design, 3D visualization, interiors and animation. We Envision. We Design. We Build.</p>
        <div class="footer-social">
          <a href="${IG}" target="_blank" rel="noopener">${ICONS.instagram} Instagram<span class="sr-only"> (opens in a new tab)</span></a>
          <a href="${waLink("Hello Farsam'hay Studios, I would like to discuss a project.")}" target="_blank" rel="noopener">${ICONS.whatsapp} WhatsApp<span class="sr-only"> (opens in a new tab)</span></a>
        </div>
      </div>
      <div>
        <h2 class="footer-title">Explore</h2>
        <ul class="footer-links">
          <li><a href="work.html">Work</a></li>
          <li><a href="services.html">Services</a></li>
          <li><a href="studio.html">Studio</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div>
        <h2 class="footer-title">Services</h2>
        <ul class="footer-links">${serviceLinks}</ul>
      </div>
      <div>
        <h2 class="footer-title">Studio</h2>
        <ul class="footer-contact">
          <li><a href="${MAPS}" target="_blank" rel="noopener">${ADDRESS}<span class="sr-only"> (opens in a new tab)</span></a></li>
          <li><a href="tel:${PHONE}">${PHONE_DISPLAY}</a></li>
          <li><a href="${waLink("Hello Farsam'hay Studios, I would like to discuss a project.")}" target="_blank" rel="noopener">WhatsApp the studio<span class="sr-only"> (opens in a new tab)</span></a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© <span data-year>2026</span> Farsam'hay Studios. All rights reserved.</p>
      <div class="footer-legal">
        <a href="privacy.html">Privacy</a>
        <a href="sitemap.xml">Sitemap</a>
        <a href="#top">Back to top</a>
      </div>
    </div>
  </div>
</footer>
<script src="assets/js/main.js"></script>
</body>
</html>
`;
}

function projectCard(project, lead = false) {
  const image = project.image.startsWith("assets/") ? project.image : "assets/img/projects/" + project.image;
  return `<a class="project-card${lead ? " project-card--lead" : ""}" href="project-${project.slug}.html" data-categories="${project.categories.join(" ")}" data-reveal>
  <img src="${image}" alt="${esc(project.imageAlt)}" width="640" height="640" loading="lazy" decoding="async" />
  <div class="project-card__body">
    <div>
      <span class="project-card__tag">${esc(project.scope)}</span>
      <h3>${esc(project.title)}</h3>
      <span class="project-card__loc">${esc(project.location)}</span>
    </div>
    <span class="project-card__arrow">${ICONS.arrow}</span>
  </div>
</a>`;
}

function ctaBand({
  kicker = "Start a project",
  title = "Tell us what you want to build.",
  text = "Send a short message with your location, project type and timeline. We will reply with a clear next step.",
} = {}) {
  return `<section class="cta-band" aria-labelledby="cta-title">
  <div class="container cta-band__inner">
    <div data-reveal>
      <p class="kicker">${kicker}</p>
      <h2 class="h-display" id="cta-title">${title}</h2>
    </div>
    <div class="cta-band__actions" data-reveal data-reveal-delay="1">
      <p>${text}</p>
      <div class="cta-band__buttons">
        <a class="btn btn--primary" href="${waLink("Hello Farsam'hay Studios, I would like to start a project.")}" target="_blank" rel="noopener">WhatsApp the studio ${ICONS.arrow}<span class="sr-only"> (opens in a new tab)</span></a>
        <a class="btn btn--ghost-light" href="contact.html">Project enquiry form</a>
      </div>
    </div>
  </div>
</section>`;
}

function breadcrumbs(items) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>${items
    .map(([href, label], i) =>
      i === items.length - 1
        ? `<li><span aria-current="page">${esc(label)}</span></li>`
        : `<li><a href="${href}">${esc(label)}</a></li>`
    )
    .join("")}</ol></nav>`;
}

module.exports = {
  SITE_URL, PHONE, PHONE_DISPLAY, WA, IG, ADDRESS, MAPS, waLink,
  services, projects, processSteps, values, faqs, testimonials, stats,
  NAV, ICONS, esc, absUrl, head, header, footer, projectCard, ctaBand, breadcrumbs,
};
