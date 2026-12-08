// Site-wide constants and content for Farsam'hay Studios.
const SITE_URL = "https://farsamhay-studios.vercel.app";
const PHONE = "+2348132021102";
const PHONE_DISPLAY = "+234&nbsp;813&nbsp;202&nbsp;1102";
const WA = "https://wa.me/2348132021102";
const IG = "https://www.instagram.com/farsamhaystudio/";
const LAST_MOD = "2026-12-08";
const ADDRESS = "Lagos, Lagos State, Nigeria";
const MAPS = "https://www.google.com/maps/search/?api=1&query=Lagos+Lagos+State+Nigeria";

function waLink(message) {
  return WA + "?text=" + encodeURIComponent(message);
}

const shared = {
  SITE_URL,
  PHONE,
  PHONE_DISPLAY,
  WA,
  IG,
  LAST_MOD,
  ADDRESS,
  MAPS,
  waLink,
};

const services = [
  {
    slug: "architectural-design",
    num: "01",
    title: "Architectural Design",
    short: "Concept to construction drawings, shaped around how you actually want to live and work.",
    description:
      "We turn a site, a brief and a budget into architecture that is buildable. Every design moves from hand sketches and spatial studies to dimensioned drawings a contractor can price and build.",
    image: "assets/img/projects/bunga-high-estate-social.webp",
    imageAlt: "Contemporary duplex facade designed by Farsam'hay Studios",
    includes: [
      { title: "Site & brief study", text: "Orientation, access, setbacks and the way you want to use the space." },
      { title: "Concept design", text: "Plans, elevations and massing, with options to react to." },
      { title: "Development drawings", text: "Dimensioned floor plans, sections and elevations for approval." },
      { title: "Build documentation", text: "Details and schedules coordinated for construction pricing." },
      { title: "Planning support", text: "Drawings packaged for local authority submissions." },
      { title: "Build oversight", text: "Optional site visits and project management through to handover." },
    ],
    outcomes: ["A clear, costed design direction", "Drawings your builder can work from", "Fewer surprises on site"],
  },
  {
    slug: "3d-visualization",
    num: "02",
    title: "3D Visualization",
    short: "Photoreal renders that let you walk the space, test finishes and approve with confidence.",
    description:
      "A drawing can only tell you so much. Our visualisations show materials, light and scale before anything is built, so decisions happen on screen instead of on site.",
    image: "assets/img/projects/asia-africa-florence-city.webp",
    imageAlt: "Exterior visualisation of a bungalow apartment at Asia Africa Florence City",
    includes: [
      { title: "Exterior renders", text: "Facades, landscaping and street context at golden-hour light." },
      { title: "Interior renders", text: "Living, kitchen and bedroom views with real material references." },
      { title: "Aerial views", text: "Roofscape and site context to explain the whole scheme." },
      { title: "Material options", text: "Compare finishes and palettes in the same view." },
      { title: "Marketing sets", text: "Clean, high-resolution images for listings and social." },
      { title: "Revision rounds", text: "Structured feedback so the final image is the right one." },
    ],
    outcomes: ["Approve finishes before you buy them", "Sell or fund a project with clear visuals", "Align a whole team on one design"],
  },
  {
    slug: "interior-design",
    num: "03",
    title: "Interior Design",
    short: "Interiors with a clear point of view: warm, considered and genuinely livable.",
    description:
      "We design interiors from the inside out. Layout, joinery, lighting and finishes are resolved together so the result feels calm, cohesive and finished rather than decorated.",
    image: "assets/img/projects/modern-executive-office.webp",
    imageAlt: "Warm wood and ambient lighting in a modern executive office interior",
    includes: [
      { title: "Space planning", text: "Furniture layouts that make circulation and storage work." },
      { title: "Concept & moodboards", text: "A defined palette, texture and lighting direction." },
      { title: "Joinery & details", text: "Built-in units, ceilings and feature walls drawn properly." },
      { title: "Lighting design", text: "Layered ambient, task and accent lighting plans." },
      { title: "FF&E schedules", text: "Furniture, fixtures and equipment specified and listed." },
      { title: "Finish specifications", text: "Tiles, paints, timbers and fabrics with references." },
    ],
    outcomes: ["A home or office that feels intentional", "A shopping list you can actually follow", "Interiors that photograph beautifully"],
  },
  {
    slug: "architectural-animation",
    num: "04",
    title: "Architectural Animation",
    short: "Short architectural films that explain a project in motion, not just in plan.",
    description:
      "Animation brings a scheme to life: the approach, the entrance, the turn of a room. We produce short, focused films for presentations, launches and investor conversations.",
    image: "assets/img/projects/bunga-high-interiors.webp",
    imageAlt: "Interior scene prepared for architectural animation",
    includes: [
      { title: "Storyboard", text: "Camera path and key moments agreed before rendering." },
      { title: "Camera animation", text: "Smooth walkthroughs and exterior orbits." },
      { title: "Lighting & materials", text: "Scenes finished to match the still renders." },
      { title: "Editing & sound", text: "Pacing, titles and licensed music in the final cut." },
      { title: "Social cuts", text: "Vertical and square edits for Instagram and LinkedIn." },
      { title: "Presentation files", text: "High-resolution export for pitches and launches." },
    ],
    outcomes: ["A project people understand instantly", "Content for launches and social", "A stronger funding or sales pitch"],
  },
];

const projects = [
  {
    slug: "bunga-high-estate",
    title: "Bunga High Estate",
    tagline: "A contemporary three-bedroom duplex at Florence City.",
    location: "Florence Estate, Ogale, Eleme New City, Port Harcourt, Rivers State",
    categories: ["residential", "architecture"],
    year: "2025",
    scope: "Architectural design & visualization",
    size: "225 sqm plot",
    client: "Private residence",
    image: "assets/img/projects/bunga-high-estate-1.webp",
    imageAlt: "Front elevation of the Bunga High Estate duplex at dusk",
    gallery: [
      { src: "assets/img/projects/bunga-high-estate-1.webp", alt: "Front elevation of the Bunga High Estate duplex at dusk" },
      { src: "assets/img/projects/bunga-high-estate-2.webp", alt: "Bunga High Estate duplex seen from the side garden" },
      { src: "assets/img/projects/bunga-high-estate-3.webp", alt: "Close view of the duplex balcony and glazed openings" },
      { src: "assets/img/projects/bunga-high-estate-4.webp", alt: "Warm architectural lighting across the Bunga High Estate facade" },
      { src: "assets/img/projects/bunga-high-estate-5.webp", alt: "Bunga High Estate entrance and landscaped approach" },
    ],
    summary:
      "A three-bedroom duplex designed with clean lines, spacious outdoor balconies, large glazed openings, warm architectural lighting and landscaped surroundings. Every detail was drawn to give the home a distinctive, luxurious character while keeping family life practical.",
    challenge:
      "The plot is compact for a duplex with outdoor living. The design had to protect privacy from the street, keep the living spaces bright, and still leave room for a garden and a generous balcony.",
    response:
      "We pushed the main volume towards the rear of the plot, using deep reveals and a layered facade to screen the street while opening the living areas to the garden. The balcony sits over the entrance canopy, giving the first floor outdoor space without eating into the ground floor.",
    facts: [
      ["Location", "Port Harcourt, Rivers State"],
      ["Typology", "3-bedroom duplex"],
      ["Plot size", "225 sqm"],
      ["Scope", "Design &amp; visualization"],
      ["Status", "Design stage"],
    ],
    featured: true,
  },
  {
    slug: "bunga-high-interiors",
    title: "Bunga High Interiors",
    tagline: "Interior design, visualization and animation for Bunga High.",
    location: "Eleme New City, Port Harcourt",
    categories: ["interior", "visualization"],
    year: "2025",
    scope: "Interior design, 3D visualization & animation",
    size: "Full duplex interior",
    client: "Bunga High Estate",
    image: "assets/img/projects/bunga-high-interiors.webp",
    imageAlt: "Warm modern interior scene from the Bunga High project",
    gallery: [],
    summary:
      "The interiors were developed alongside the architecture using SketchUp, Lumion and CapCut. The palette favours warm timber, soft plaster and layered lighting, with animation used to walk clients through the sequence of spaces.",
    challenge:
      "The client needed to understand how the rooms would feel, not just how they would look in plan. Static images alone were not enough to explain the flow between living, dining and the balcony.",
    response:
      "We built a single coordinated 3D model for both stills and animation, then edited a short walkthrough. The same model produced the finish decisions, the lighting study and the final marketing images.",
    facts: [
      ["Location", "Port Harcourt, Rivers State"],
      ["Typology", "Duplex interior"],
      ["Tools", "SketchUp, Lumion, CapCut"],
      ["Scope", "Interiors, visualization, animation"],
      ["Status", "Design stage"],
    ],
  },
  {
    slug: "modern-executive-office",
    title: "Modern Executive Office",
    tagline: "A workspace that reads as class, creativity and professionalism.",
    location: "Nigeria",
    categories: ["commercial", "interior"],
    year: "2025",
    scope: "Interior design & visualization",
    size: "Executive workspace",
    client: "Private office",
    image: "assets/img/projects/modern-executive-office.webp",
    imageAlt: "Executive office with timber ceiling details and ambient lighting",
    gallery: [],
    summary:
      "An executive workspace built around wooden ceiling details, ambient lighting, premium furniture and sophisticated wall finishes. The room needed to feel calm and authoritative without becoming heavy or corporate.",
    challenge:
      "Executive interiors often trade warmth for formality. Here the brief asked for both: a space that receives clients confidently and still feels good to work in for eight hours a day.",
    response:
      "Timber slats and a coffered ceiling bring warmth to the upper volume, while a restrained wall palette and layered lighting keep the room quiet. Furniture is arranged around conversation first, desk work second.",
    facts: [
      ["Location", "Nigeria"],
      ["Typology", "Executive office"],
      ["Scope", "Interior design & visualization"],
      ["Status", "Design stage"],
    ],
  },
  {
    slug: "residential-lagos",
    title: "Proposed Residential Development, Lagos",
    tagline: "A family duplex with two one-bedroom self-contained apartments.",
    location: "Lagos, Nigeria",
    categories: ["residential", "architecture"],
    year: "2025",
    scope: "Architectural design & visualization",
    size: "3-bed duplex + 2 units",
    client: "Private developer",
    image: "assets/img/projects/residential-lagos.webp",
    imageAlt: "Proposed residential development in Lagos with duplex and apartment units",
    gallery: [],
    summary:
      "A contemporary three-bedroom duplex combined with two one-bedroom self-contained apartments. The brief was to combine comfortable family living with rental units that hold their own privacy and entrance.",
    challenge:
      "Two income-generating apartments and a family home on one site can easily feel like three buildings pushed together. The design had to keep the family house primary while giving each unit a dignified front door.",
    response:
      "The apartments are expressed as a lower wing, stepped back from the main duplex, with separate access and outdoor space. Shared landscaping ties the composition together without blurring the boundaries.",
    facts: [
      ["Location", "Lagos, Nigeria"],
      ["Typology", "3-bed duplex + 2 × 1-bed"],
      ["Scope", "Design &amp; visualization"],
      ["Status", "Proposed"],
    ],
  },
  {
    slug: "residential-edo",
    title: "Proposed Residential Development, Edo",
    tagline: "Two two-bedroom apartments on a compact 390 m² site.",
    location: "Edo State, Nigeria",
    categories: ["residential", "architecture"],
    year: "2025",
    scope: "Architectural design & visualization",
    size: "390 m² site",
    client: "Private developer",
    image: "assets/img/projects/residential-edo.webp",
    imageAlt: "Proposed two-unit residential development in Edo State",
    gallery: [],
    summary:
      "A modern residential concept comprising two units of two-bedroom apartments, each with a self-contained unit. The scheme was designed to maximise comfort, functionality and efficient use of a 30 m × 13 m site.",
    challenge:
      "The plot is long and narrow, which limits natural light and makes parking and privacy difficult. Both apartments needed an equal share of the frontage and outdoor space.",
    response:
      "We split the site along its length, giving each apartment a corner of the frontage and a private courtyard. A shared driveway runs between the units, keeping cars off the living-room windows.",
    facts: [
      ["Location", "Edo State, Nigeria"],
      ["Typology", "2 × 2-bed apartments"],
      ["Site", "30 m × 13 m (390 m²)"],
      ["Scope", "Design &amp; visualization"],
      ["Status", "Proposed"],
    ],
  },
  {
    slug: "asia-africa-florence-city",
    title: "Asia Africa Florence City",
    tagline: "Two-bedroom bungalow apartments designed for everyday ease.",
    location: "Eleme, Rivers State",
    categories: ["residential", "architecture"],
    year: "2025",
    scope: "Architectural design & visualization",
    size: "Two-bedroom bungalow",
    client: "Florence City",
    image: "assets/img/projects/asia-africa-florence-city.webp",
    imageAlt: "Two-bedroom bungalow apartment at Asia Africa Florence City, Eleme",
    gallery: [],
    summary:
      "Two-bedroom bungalow apartments designed with simplicity, comfort and timeless elegance. Every detail was crafted to blend beauty, functionality and everyday living — a modern home that does not need to shout.",
    challenge:
      "Bungalows can become wide, flat plans with dark centres. On this site the brief required a compact footprint with two proper bedrooms and a living space that still feels open.",
    response:
      "An L-shaped plan wraps a private courtyard, pulling light into the middle of the home. The roof line stays low and calm from the street, with a deeper overhang for shade.",
    facts: [
      ["Location", "Eleme, Rivers State"],
      ["Typology", "2-bedroom bungalow"],
      ["Scope", "Design &amp; visualization"],
      ["Status", "Design stage"],
    ],
  },
  {
    slug: "filling-station",
    title: "Filling Station",
    tagline: "Commercial architecture planned around traffic, safety and flow.",
    location: "Nigeria",
    categories: ["commercial", "architecture"],
    year: "2024",
    scope: "Commercial architecture & visualization",
    size: "Fuel station",
    client: "Commercial client",
    image: "assets/img/projects/filling-station.webp",
    imageAlt: "Modern filling station canopy designed by Farsam'hay Studios",
    gallery: [],
    summary:
      "A fuel station designed with careful planning to provide a modern look, smooth traffic flow and a great customer experience. Great design here is less about appearance and more about how quickly and safely people move through the site.",
    challenge:
      "Fuel retail is a choreography problem: vehicles, pedestrians, deliveries and staff all share a tight site. The canopy also needs to be visible from the road without dominating the neighbourhood.",
    response:
      "We separated entry and exit movements, pushed the shop and services to the quiet edge, and used a clean canopy profile with a strong lighting strategy so the station reads clearly at night.",
    facts: [
      ["Location", "Nigeria"],
      ["Typology", "Fuel station"],
      ["Scope", "Commercial design & visualization"],
      ["Status", "Design stage"],
    ],
  },
  {
    slug: "four-bedroom-bungalow",
    title: "Contemporary 4-Bedroom Bungalow",
    tagline: "A generous family home with a self-contained bedsitter.",
    location: "Nigeria",
    categories: ["residential", "architecture"],
    year: "2025",
    scope: "Architectural design & visualization",
    size: "4 bedrooms + bedsitter",
    client: "Private residence",
    image: "assets/img/projects/four-bedroom-bungalow.webp",
    imageAlt: "Contemporary four-bedroom bungalow exterior",
    gallery: [],
    summary:
      "A perfect blend of functionality, comfort and modern design: spacious living areas, a well-planned kitchen, a luxurious master suite and a self-contained bedsitter for added flexibility.",
    challenge:
      "A four-bedroom brief on a single level needs a long plan. The risk is a corridor of doors with one bright living room and darker bedrooms behind it.",
    response:
      "We broke the plan into two wings around a central living space, with clerestory light over the corridor. The bedsitter sits at the far end with its own entrance, so it can host guests or generate rent.",
    facts: [
      ["Location", "Nigeria"],
      ["Typology", "4-bedroom bungalow"],
      ["Extra", "Self-contained bedsitter"],
      ["Scope", "Design &amp; visualization"],
      ["Status", "Design stage"],
    ],
  },
  {
    slug: "furniture-boutique-showroom",
    title: "Furniture & Boutique Showroom",
    tagline: "A retail facade built to stop traffic and carry a brand.",
    location: "Osogbo, Osun State",
    categories: ["commercial", "interior"],
    year: "2025",
    scope: "Commercial architecture & visualization",
    size: "Retail showroom",
    client: "Retail client",
    image: "assets/img/projects/furniture-boutique-showroom.webp",
    imageAlt: "Furniture and boutique showroom facade in Osogbo, Osun State",
    gallery: [],
    summary:
      "A showroom for furniture and boutique retail in Osogbo, designed from concept to visualization to inspire, perform and leave a lasting impression. The facade had to work as signage, shop window and brand statement at once.",
    challenge:
      "The building sits in a busy commercial street with strong visual competition. The client needed a facade that reads from a moving car while still giving the interior display space.",
    response:
      "A deep portal frame creates a clear, lit threshold, with a tall glazed bay for the main display. The material palette is deliberately narrow so the brand, not the building, carries the colour.",
    facts: [
      ["Location", "Osogbo, Osun State"],
      ["Typology", "Retail showroom"],
      ["Scope", "Commercial design & visualization"],
      ["Status", "Design stage"],
    ],
  },
  {
    slug: "ellis-rose-apartment",
    title: "Ellis Rose Apartment",
    tagline: "A six-unit apartment building in Lekki.",
    location: "Lekki, Lagos",
    categories: ["residential", "architecture"],
    year: "2025",
    scope: "Architectural design & visualization",
    size: "6 apartments",
    client: "Private developer",
    image: "assets/img/projects/ellis-rose-apartment.webp",
    imageAlt: "Ellis Rose six-unit apartment building in Lekki, Lagos",
    gallery: [],
    summary:
      "A six-unit apartment building in Lekki, Lagos, designed and visualized by Farsam'hay Studios. The scheme balances repeatable unit planning with a facade that feels residential rather than institutional.",
    challenge:
      "Six units on a Lekki plot means stacking and repetition. The design had to avoid a flat, corridor-like elevation while keeping every apartment through-ventilated.",
    response:
      "The units are arranged around a central light well, allowing cross ventilation and a clear address for each home. Balconies and a staggered facade break up the mass from the street.",
    facts: [
      ["Location", "Lekki, Lagos"],
      ["Typology", "6-unit apartment"],
      ["Scope", "Design &amp; visualization"],
      ["Status", "Design stage"],
    ],
  },
];

const processSteps = [
  {
    num: "01",
    title: "Discover",
    text: "We start with the site, the brief and the budget. A conversation, a walk around the plot, and a clear list of what success looks like.",
  },
  {
    num: "02",
    title: "Envision",
    text: "Sketches, spatial studies and a first 3D direction. You see the idea early, while it is still cheap to change.",
  },
  {
    num: "03",
    title: "Design",
    text: "Plans, elevations, interiors and materials resolved together into a coordinated, buildable design.",
  },
  {
    num: "04",
    title: "Deliver",
    text: "Visuals, drawings and animation packaged for approval, pricing and construction — with support through to handover.",
  },
];

const values = [
  {
    icon: "compass",
    title: "Design with intent",
    text: "Every decision should have a reason: light, flow, cost, privacy or delight. Nothing is added just to fill a page.",
  },
  {
    icon: "layers",
    title: "See it first",
    text: "Visualisation is part of the design process, not decoration. You should understand the space before you build it.",
  },
  {
    icon: "shield",
    title: "Buildable honesty",
    text: "Beautiful drawings are useless if they cannot be built or afforded. We design for the site and the budget you have.",
  },
];

const faqs = [
  {
    q: "What areas do you work in?",
    a: "We are based in Lagos and work across Nigeria — recent projects span Lagos, Rivers, Edo and Osun State. Remote projects are handled with video calls, shared drawing reviews and site visits where needed.",
  },
  {
    q: "How does a project start?",
    a: "Send a short message on WhatsApp with your location, the type of project and what you are hoping to build. We will reply with the next step, usually a short call and a request for any survey or site information you already have.",
  },
  {
    q: "What do I receive at the end?",
    a: "Depending on the scope: concept sketches, dimensioned floor plans, elevations and sections, 3D stills, material references, and animation. Everything is issued digitally, with printed sets available on request.",
  },
  {
    q: "How long does a design take?",
    a: "A residential concept usually takes two to four weeks. Full architectural drawings and visualization take longer, typically six to twelve weeks depending on size, revisions and how quickly decisions are made.",
  },
  {
    q: "Can you work with my builder?",
    a: "Yes. We can issue drawings for your contractor to price and build, review site queries, and provide periodic site visits. Full project management is available as an additional scope.",
  },
  {
    q: "Do you handle approvals?",
    a: "We prepare drawing sets for planning and building approval and can support your submission. Statutory fees and the approval timeline sit with the relevant authority.",
  },
  {
    q: "How are fees calculated?",
    a: "Fees depend on the scope, floor area and level of visualization. After the first call we send a written proposal with a fixed scope and staged payments, so there are no surprise additions.",
  },
  {
    q: "Can I buy just a 3D render?",
    a: "Yes. Visualization-only commissions are welcome, including exterior renders, interior renders and short animations, provided we have drawings or a clear brief to work from.",
  },
];

const testimonials = [
  {
    quote:
      "They showed us the house before it existed. By the time we met the builder, every finish had already been decided.",
    name: "Residential client",
    detail: "Duplex, Port Harcourt",
  },
  {
    quote:
      "The renders did the selling for us. Investors understood the scheme in one meeting instead of three.",
    name: "Property developer",
    detail: "Residential development, Lagos",
  },
  {
    quote:
      "Warm, calm and practical. The office finally feels like a place we want to receive clients in.",
    name: "Business owner",
    detail: "Executive office, Port Harcourt",
  },
];

const stats = [
  { value: "10", label: "Projects published" },
  { value: "4", label: "Design disciplines" },
  { value: "4", label: "States represented" },
];

module.exports = {
  ...shared,
  services,
  projects,
  processSteps,
  values,
  faqs,
  testimonials,
  stats,
};
