const {
  PHONE, PHONE_DISPLAY, WA, IG, ADDRESS, MAPS, waLink,
  services, projects, processSteps, values, faqs, testimonials, stats,
  ICONS, esc, head, header, footer, projectCard, ctaBand, breadcrumbs,
} = require("./components");
const { write, statusLine } = require("./build-home");

function faqList() {
  return `<div class="faq-list">
    ${faqs
      .map(
        (f, i) => `<details class="faq-item" data-reveal data-reveal-delay="${i % 3}"${i === 0 ? " open" : ""}>
      <summary><span>${esc(f.q)}</span><span class="faq-icon" aria-hidden="true"></span></summary>
      <div class="faq-answer"><p>${esc(f.a)}</p></div>
    </details>`
      )
      .join("")}
  </div>`;
}

/* =====================================================================
   WORK
   ===================================================================== */
function workPage() {
  const filters = [
    ["all", "All work"],
    ["residential", "Residential"],
    ["commercial", "Commercial"],
    ["interior", "Interior"],
    ["visualization", "Visualization"],
  ];
  return (
    head({
      title: "Project Portfolio — Farsam'hay Studios, Nigeria",
      description:
        "Selected architectural design, interior and 3D visualization projects across Port Harcourt, Lagos, Edo and Osun State.",
      slug: "work.html",
    }) +
    header("work.html") +
    `<main id="main" tabindex="-1">
  <section class="page-hero">
    <div class="page-hero-inner">
      ${breadcrumbs([["index.html", "Home"], ["work.html", "Work"]])}
      <p class="kicker">Portfolio</p>
      <h1>Work that <em>holds up.</em></h1>
      <p class="lede">Ten published projects across residential, commercial and interior design — each one designed, visualized and documented by the studio.</p>
      <div class="page-hero-meta">
        <span>Residential</span><span>Commercial</span><span>Interiors</span><span>Visualization</span>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="all-work">
    <div class="container container--wide">
      <h2 class="sr-only" id="all-work">All projects</h2>
      <div class="filter-bar" role="group" aria-label="Filter projects by type">
        ${filters
          .map(
            ([value, label]) =>
              `<button class="filter-btn" type="button" data-filter="${value}" aria-pressed="${value === "all"}">${label}</button>`
          )
          .join("")}
      </div>
      ${statusLine()}
      <div class="work-grid">
        ${projects.map((p, i) => projectCard(p, i === 0)).join("")}
      </div>
    </div>
  </section>

  ${ctaBand({
    kicker: "Your project next",
    title: "Have a site, a brief<br />or just an <em>idea?</em>",
    text: "We work across Nigeria on homes, workplaces, retail and commercial projects. Send us what you have and we will take it from there.",
  })}
</main>` +
    footer()
  );
}

/* =====================================================================
   STUDIO
   ===================================================================== */
function studioPage() {
  return (
    head({
      title: "The Studio — Farsam'hay Studios, Lagos",
      description:
        "An architecture and visualization practice in Lagos, Nigeria. We Envision. We Design. We Build. Learn how Farsam'hay Studios works.",
      slug: "studio.html",
    }) +
    header("studio.html") +
    `<main id="main" tabindex="-1">
  <section class="page-hero">
    <div class="page-hero-inner">
      ${breadcrumbs([["index.html", "Home"], ["studio.html", "Studio"]])}
      <p class="kicker">The studio</p>
      <h1>A practice built on <em>clarity.</em></h1>
      <p class="lede">Architecture, interiors and visualization under one roof — so the idea you approve is the building you get.</p>
      <div class="page-hero-meta">
        <span>Lagos</span><span>Working nationwide</span><span>Design &amp; visualization</span>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="about-title">
    <div class="container">
      <div class="studio-grid">
        <div class="studio-media" data-reveal>
          <img src="assets/img/projects/modern-executive-office.webp" alt="Warm timber and ambient lighting in an executive office designed by Farsam'hay Studios" width="640" height="640" loading="lazy" decoding="async" />
          <div class="studio-note">
            <div><span>Discipline</span><strong>Design &amp; visualization</strong></div>
            <span>In-house</span>
          </div>
        </div>
        <div class="studio-copy" data-reveal data-reveal-delay="1">
          <p class="kicker">Who we are</p>
          <h2 class="h-display" id="about-title">We Envision.<br />We Design.<br /><em>We Build.</em></h2>
          <p>Farsam'hay Studios is an architectural design and visualization studio based in Lagos, Lagos State. We work with homeowners, developers and businesses who want to understand a project before committing to it.</p>
          <p>Our process joins architectural drawings, interior design and 3D imagery into a single thread. Nothing is designed in isolation and nothing is rendered to hide a weak plan. The result is architecture that is legible, buildable and worth the investment.</p>
          <p>We take on projects across Nigeria, from a single apartment interior to multi-unit residential developments and commercial buildings.</p>
          <ul class="studio-values">
            ${values
              .map(
                (v) => `<li>${ICONS[v.icon] || ""}<div><strong>${v.title}</strong><span>${v.text}</span></div></li>`
              )
              .join("")}
          </ul>
          <a class="btn btn--dark" href="contact.html">Work with us ${ICONS.arrow}</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--tight section--ink on-dark" aria-labelledby="numbers-title">
    <div class="container">
      <div class="stat-band">
        <div class="stat-band__intro">
          <p class="kicker">By the numbers</p>
          <h2 class="h-display" id="numbers-title">Small studio.<br /><em>Wide range.</em></h2>
        </div>
        <dl class="stat-band__grid">
          ${stats
            .map(
              (s) => `<div><dt>${s.label}</dt><dd>${s.value}</dd></div>`
            )
            .join("")}
          <div><dt>Based in</dt><dd>PH</dd></div>
        </dl>
      </div>
    </div>
  </section>

  <section class="section section--paper" aria-labelledby="process-title">
    <div class="container">
      <div class="section-head">
        <div data-reveal>
          <p class="kicker">How we work</p>
          <h2 class="h-display" id="process-title">Four stages.<br /><em>No guesswork.</em></h2>
        </div>
        <div data-reveal data-reveal-delay="1">
          <p class="lede">Each stage ends with something you can see, read and approve before the next one begins.</p>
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

  <section class="section" aria-labelledby="values-title">
    <div class="container">
      <div class="section-head">
        <div data-reveal>
          <p class="kicker">What we stand for</p>
          <h2 class="h-display" id="values-title">Principles before<br /><em>pixels.</em></h2>
        </div>
        <div data-reveal data-reveal-delay="1">
          <p class="lede">Good renders cannot rescue a bad plan. These are the checks we run before any image is made.</p>
        </div>
      </div>
      <div class="values-grid">
        ${values
          .map(
            (v, i) => `<article class="value-card" data-reveal data-reveal-delay="${i}">
          <span class="value-icon">${ICONS[v.icon] || ""}</span>
          <h3>${v.title}</h3>
          <p>${v.text}</p>
        </article>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <section class="section section--paper" aria-labelledby="studio-voices">
    <div class="container">
      <div class="section-head">
        <div data-reveal>
          <p class="kicker">Client voices</p>
          <h2 class="h-display" id="studio-voices">The work, in<br /><em>their words.</em></h2>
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

  ${ctaBand({
    kicker: "Say hello",
    title: "Come with a site<br />or just a <em>thought.</em>",
    text: "We will tell you honestly what the project needs, what it will take and whether we are the right studio for it.",
  })}
</main>` +
    footer()
  );
}

/* =====================================================================
   SERVICES OVERVIEW
   ===================================================================== */
function servicesPage() {
  return (
    head({
      title: "Architecture, 3D Visualization & Interior Services — Farsam'hay",
      description:
        "Architectural design, 3D visualization, interior design and architectural animation for clients across Nigeria. Explore each service and what is included.",
      slug: "services.html",
    }) +
    header("services.html") +
    `<main id="main" tabindex="-1">
  <section class="page-hero">
    <div class="page-hero-inner">
      ${breadcrumbs([["index.html", "Home"], ["services.html", "Services"]])}
      <p class="kicker">Services</p>
      <h1>Four disciplines.<br /><em>One process.</em></h1>
      <p class="lede">Commission the full journey from concept to construction, or just the piece your project is missing.</p>
      <div class="page-hero-meta">
        <span>Architectural design</span><span>3D visualization</span><span>Interiors</span><span>Animation</span>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="service-list">
    <div class="container">
      <h2 class="sr-only" id="service-list">Our services</h2>
      <div class="service-rows">
        ${services
          .map(
            (s, i) => `<article class="service-row" data-reveal>
          <div class="service-row__num">${s.num}</div>
          <div class="service-row__media">
            <img src="${s.image}" alt="${esc(s.imageAlt)}" width="640" height="640" loading="lazy" decoding="async" />
          </div>
          <div class="service-row__body">
            <h3>${s.title}</h3>
            <p>${s.short}</p>
            <ul class="service-row__list">
              ${s.includes
                .slice(0, 3)
                .map((item) => `<li>${ICONS.check}${esc(item.title)}</li>`)
                .join("")}
            </ul>
            <a class="link-arrow" href="service-${s.slug}.html">Explore ${s.title} ${ICONS.arrow}</a>
          </div>
        </article>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <section class="section section--paper" aria-labelledby="faq-title">
    <div class="container">
      <div class="faq-grid">
        <div class="faq-aside">
          <div class="section-head">
            <div data-reveal>
              <p class="kicker">Questions</p>
              <h2 class="h-display" id="faq-title">Before we<br /><em>begin.</em></h2>
            </div>
            <p class="lede" data-reveal data-reveal-delay="1">Practical answers about scope, timing and fees. If yours is not here, ask us directly.</p>
            <p data-reveal data-reveal-delay="2"><a class="link-arrow" href="${waLink("Hello Farsam'hay Studios, I have a question about a project.")}" target="_blank" rel="noopener">Ask on WhatsApp ${ICONS.arrow}<span class="sr-only"> (opens in a new tab)</span></a></p>
          </div>
        </div>
        ${faqList()}
      </div>
    </div>
  </section>

  ${ctaBand({
    kicker: "Next step",
    title: "Not sure which<br />service you <em>need?</em>",
    text: "Describe the project and we will recommend the right scope — even if that means telling you to start smaller.",
  })}
</main>` +
    footer()
  );
}

/* =====================================================================
   CONTACT
   ===================================================================== */
function contactPage() {
  return (
    head({
      title: "Contact — Start a Project with Farsam'hay Studios",
      description:
        "Start an architectural design, interior or visualization project with Farsam'hay Studios in Lagos. WhatsApp +234 813 202 1102.",
      slug: "contact.html",
    }) +
    header("contact.html") +
    `<main id="main" tabindex="-1">
  <section class="page-hero">
    <div class="page-hero-inner">
      ${breadcrumbs([["index.html", "Home"], ["contact.html", "Contact"]])}
      <p class="kicker">Start a project</p>
      <h1>Let's build something<br /><em>worth seeing.</em></h1>
      <p class="lede">Tell us about the site, the brief and the timeline. We reply to every serious enquiry.</p>
    </div>
  </section>

  <section class="contact section" aria-labelledby="contact-title">
    <div class="container">
      <div class="contact-grid">
        <div class="contact-copy" data-reveal>
          <h2 class="h-display" id="contact-title">Talk to the<br /><em>studio.</em></h2>
          <p>WhatsApp is the fastest route — send a photo of the site or any drawings you already have. Phone calls are welcome during working hours.</p>
          <div class="contact-details">
            <div class="contact-detail">
              <span class="contact-label">${ICONS.whatsapp} WhatsApp</span>
              <a href="${waLink("Hello Farsam'hay Studios, I would like to discuss a project.")}" target="_blank" rel="noopener">${PHONE_DISPLAY}<span class="sr-only"> (opens in a new tab)</span></a>
            </div>
            <div class="contact-detail">
              <span class="contact-label">${ICONS.phone} Phone</span>
              <a href="tel:${PHONE}">${PHONE_DISPLAY}</a>
            </div>
            <div class="contact-detail">
              <span class="contact-label">${ICONS.pin} Studio</span>
              <a href="${MAPS}" target="_blank" rel="noopener">${ADDRESS}<span class="sr-only"> (opens in a new tab)</span></a>
            </div>
            <div class="contact-detail">
              <span class="contact-label">${ICONS.instagram} Instagram</span>
              <a href="${IG}" target="_blank" rel="noopener">@farsamhaystudio<span class="sr-only"> (opens in a new tab)</span></a>
            </div>
          </div>
          <div class="contact-actions">
            <a class="btn btn--primary" href="${waLink("Hello Farsam'hay Studios, I would like to start a project.")}" target="_blank" rel="noopener">Message on WhatsApp ${ICONS.arrow}<span class="sr-only"> (opens in a new tab)</span></a>
            <a class="btn btn--ghost-light" href="${IG}" target="_blank" rel="noopener">See recent work<span class="sr-only"> (opens in a new tab)</span></a>
          </div>
        </div>

        <div class="contact-card" data-reveal data-reveal-delay="1">
          <h2>Project enquiry</h2>
          <p>This form opens WhatsApp with your message ready to send. Nothing is stored on this website.</p>
          <form class="enquiry-form" data-enquiry-form novalidate>
            <noscript><p class="form-note">This form needs JavaScript. Please message the studio on WhatsApp at ${PHONE_DISPLAY} instead.</p></noscript>
            <div class="form-row">
              <div class="field">
                <label for="name">Your name</label>
                <input id="name" name="name" type="text" autocomplete="name" placeholder="e.g. Ada Okafor" required />
              </div>
              <div class="field">
                <label for="project_type">Project type</label>
                <select id="project_type" name="project_type">
                  <option value="">Select one</option>
                  <option>Residential — new build</option>
                  <option>Residential — renovation</option>
                  <option>Interior design</option>
                  <option>3D visualization only</option>
                  <option>Commercial or retail</option>
                  <option>Something else</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label for="location">Project location</label>
              <input id="location" name="location" type="text" autocomplete="address-level2" placeholder="City and state" />
            </div>
            <div class="field">
              <label for="message">What are you planning?</label>
              <textarea id="message" name="message" rows="5" placeholder="Site size, number of bedrooms, timeline, budget range — whatever you have." required></textarea>
            </div>
            <button class="btn btn--primary" type="submit">Send via WhatsApp ${ICONS.arrow}</button>
            <p class="form-note">By sending, you agree to be contacted about your enquiry. We do not share your details. Read our <a href="privacy.html">privacy note</a>.</p>
            <p class="form-status" role="status" aria-live="polite" data-form-status></p>
          </form>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--paper" aria-labelledby="contact-faq">
    <div class="container">
      <div class="faq-grid">
        <div class="faq-aside">
          <div class="section-head">
            <div data-reveal>
              <p class="kicker">Good to know</p>
              <h2 class="h-display" id="contact-faq">Before you<br /><em>message.</em></h2>
            </div>
            <p class="lede" data-reveal data-reveal-delay="1">A few things that help us respond quickly and accurately.</p>
          </div>
        </div>
        ${faqList()}
      </div>
    </div>
  </section>
</main>` +
    footer()
  );
}

/* =====================================================================
   PRIVACY
   ===================================================================== */
function privacyPage() {
  return (
    head({
      title: "Privacy Note — Farsam'hay Studios",
      description:
        "How Farsam'hay Studios handles information sent through this website, WhatsApp and Instagram.",
      slug: "privacy.html",
    }) +
    header("") +
    `<main id="main" tabindex="-1">
  <section class="page-hero">
    <div class="page-hero-inner">
      ${breadcrumbs([["index.html", "Home"], ["privacy.html", "Privacy"]])}
      <p class="kicker">Legal</p>
      <h1>Privacy <em>note.</em></h1>
      <p class="lede">Short, plain and current as of 8 December 2026.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="prose">
        <h2>What this site collects</h2>
        <p>This is a static website. It does not set cookies, run analytics or store form submissions. The enquiry form composes a message and opens WhatsApp on your device — the message is sent only when you press send inside WhatsApp.</p>

        <h2>Information you choose to send</h2>
        <p>When you contact the studio by WhatsApp, phone or Instagram, you may share your name, contact details, site information, drawings or photographs. We use that information only to respond to your enquiry and to deliver a project you commission.</p>

        <h2>Third-party services</h2>
        <p>This site links to WhatsApp, Instagram and Google Maps. Those services have their own privacy policies and may process data when you open them. Fonts are self-hosted, so no font provider is contacted when you load a page.</p>

        <h2>Retention</h2>
        <p>Enquiry messages are kept only as long as needed to respond and, where a project proceeds, for the duration of the working relationship and any legal record-keeping requirement.</p>

        <h2>Your choices</h2>
        <p>You can ask us to correct or delete the information you have sent, subject to any records we are required to keep. Contact the studio on <a href="tel:${PHONE}">${PHONE_DISPLAY}</a> or WhatsApp to make a request.</p>

        <h2>Changes</h2>
        <p>If this note changes, the updated version will appear on this page with a new date.</p>

        <h2>Contact</h2>
        <p>Farsam'hay Studios, ${ADDRESS}. WhatsApp or call <a href="tel:${PHONE}">${PHONE_DISPLAY}</a>.</p>
      </div>
    </div>
  </section>
</main>` +
    footer()
  );
}

/* =====================================================================
   404
   ===================================================================== */
function notFoundPage() {
  return (
    head({
      title: "Page not found — Farsam'hay Studios",
      description: "This page could not be found. Return to Farsam'hay Studios to explore the work or start a project.",
      slug: "404.html",
      noindex: true,
    }) +
    header("") +
    `<main id="main" tabindex="-1">
  <section class="not-found">
    <div class="container not-found-inner">
      <p class="code">Error 404</p>
      <h1>This plan<br />doesn't exist.</h1>
      <p>The page you were looking for has moved or never existed. The rest of the studio is still here.</p>
      <div class="not-found-actions">
        <a class="btn btn--primary" href="index.html">Back to home ${ICONS.arrow}</a>
        <a class="btn btn--ghost-light" href="work.html">See the work</a>
      </div>
    </div>
  </section>
</main>` +
    footer()
  );
}

module.exports = {
  workPage, studioPage, servicesPage, contactPage, privacyPage, notFoundPage, faqList,
};
