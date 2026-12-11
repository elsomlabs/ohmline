// All copy for the Ohmline concept site. Ohmline and every company named here are fictional.

const IMG = "/sites/ohmline/img";
const VID = "/sites/ohmline/video";

export const NAV = {
  links: [
    { label: "Suppliers", href: "#suppliers" },
    { label: "Buyers", href: "#buyers" },
    { label: "Process", href: "#process" },
    { label: "Network", href: "#network" },
  ],
  contact: { label: "Contact", href: "#contact" },
  shop: { label: "Buy modules", href: "#categories" },
};

export const PRELOADER_FRAMES = [
  `${IMG}/pre-module.webp`,
  `${IMG}/pre-forklift.webp`,
  `${IMG}/pre-cabinet.webp`,
  `${IMG}/pre-pallet.webp`,
];

export const HERO = [
  {
    id: "suppliers",
    title: "Suppliers",
    subtitle: "Battery retirement and recovery specialists",
    tags: ["Collection", "Fleet retirement"],
    tone: "dark" as const,
    surface: `${IMG}/hero-truck.webp`,
    xray: `${IMG}/hero-truck-xray.webp`,
    label: "For suppliers",
  },
  {
    id: "buyers",
    title: "Buyers",
    subtitle: "Graded second-life batteries by the pallet",
    tags: ["Storage builds", "Motive power"],
    tone: "light" as const,
    surface: `${IMG}/hero-lineup.webp`,
    xray: `${IMG}/hero-lineup-xray.webp`,
    label: "For buyers",
  },
];

export const STATEMENT = {
  before: "We partner with",
  words: ["fleets", "automakers", "utilities", "data centers"],
  after: "to take control of battery end-of-life and turn it into a second revenue stream.",
};

export const PROCESS = {
  label: "How it works",
  video: `${VID}/pallet-scrub.mp4`,
  poster: `${IMG}/pallet-a.webp`,
  dock: { src: `${VID}/how-it-works.mp4`, poster: `${IMG}/modules-bench.webp`, label: "Inside the grading line" },
  steps: [
    {
      title: "Intake / Control",
      words: ["Packs", "pile", "up"],
      body: "We take control of retired packs at the source: de-energised, packaged to hazmat rules and tracked from your dock to ours, with a chain-of-custody record for every unit.",
    },
    {
      title: "Test / Grade",
      words: ["Every", "cell", "scored"],
      body: "Each pack is discharged, cycled and scanned for health in our lab. Every module leaves with a grade and a data sheet before it moves anywhere.",
    },
    {
      title: "Outcome / Value",
      words: ["Second", "life", "sold"],
      body: "Grade A modules go back to work in stationary storage. The rest go to certified recyclers. A disposal cost becomes working capital.",
    },
  ],
};

export const TABS = [
  {
    title: "Fleet Retirements",
    body: "Ohmline manages the removal of batteries from vehicles leaving service. Programs are structured for speed: site surveys, de-energising, removal and transport, all on your schedule.",
    image: { src: `${IMG}/warehouse.webp`, alt: "A forklift moves a crated battery pack through a warehouse" },
  },
  {
    title: "Testing & Grading",
    body: "Our lab cycle-tests every module and issues a health report buyers can rely on. A grade means the same thing across chemistries and manufacturers.",
    image: { src: `${IMG}/lab.webp`, alt: "Rows of battery cycler cabinets in a test lab" },
  },
  {
    title: "Second-Life Supply",
    body: "Integrators buy graded modules and packs by the pallet, matched for capacity and shipped with full test data, for storage builds that cost less than new.",
    image: { src: `${IMG}/storage-yard.webp`, alt: "Battery storage enclosures in a fenced yard at dusk" },
  },
];

export type BrandStyle = "wide" | "round" | "serif" | "stencil" | "italic" | "mono";

export const MARQUEE: { title: string; top: { name: string; style: BrandStyle }[]; bottom: { name: string; style: BrandStyle }[] } = {
  title: "Leading fleets recovering with Ohmline",
  top: [
    { name: "VOLTRANS", style: "wide" },
    { name: "northfleet", style: "round" },
    { name: "Kestrel Grid", style: "serif" },
    { name: "AMPWAY", style: "stencil" },
    { name: "PARCELINE", style: "italic" },
    { name: "meridian", style: "mono" },
  ],
  bottom: [
    { name: "TERRAVOLT", style: "wide" },
    { name: "Coldspring", style: "serif" },
    { name: "QUAYSIDE", style: "stencil" },
    { name: "brightrail", style: "round" },
    { name: "HELIX", style: "italic" },
    { name: "LUMEN & CO", style: "mono" },
  ],
};

export const TESTIMONIALS = [
  {
    quote:
      "“We look for partners who move as fast as our fleet does. Ohmline had 400 vans de-batteried in six weeks, with paperwork for every pack.”",
    name: "Head of Fleet Operations",
    org: "National parcel carrier",
    image: { src: `${IMG}/warehouse.webp`, alt: "Crated battery packs on racking in a warehouse" },
  },
  {
    quote:
      "“Their grading is the first we have trusted without retesting. That alone took three weeks off every storage build we shipped.”",
    name: "Director of Engineering",
    org: "Grid storage integrator",
    image: { src: `${IMG}/lab.webp`, alt: "Battery cyclers running in the grading lab" },
  },
  {
    quote:
      "“Ohmline turned a disposal line item into revenue. End-of-life is now a sales conversation for us, not a compliance one.”",
    name: "VP, Sustainability",
    org: "Commercial vehicle manufacturer",
    image: { src: `${IMG}/technician.webp`, alt: "A technician testing an EV battery pack" },
  },
];

export const CATEGORIES = {
  label: "Core categories we move",
  items: [
    {
      title: "EV Packs",
      body: "Complete traction packs from passenger and light commercial vehicles: end of lease, warranty or crash damaged.",
      list: ["Passenger EV packs", "Light commercial", "Hybrid packs", "Warranty returns", "Crash damaged"],
      image: `${IMG}/cat-ev-pack.webp`,
    },
    {
      title: "Modules & Cells",
      body: "Loose modules and cells pulled from packs or production overruns, sorted by chemistry and format.",
      list: ["NMC modules", "LFP modules", "Prismatic cells", "Cylindrical cells", "Production scrap"],
      image: `${IMG}/cat-module.webp`,
    },
    {
      title: "Stationary Storage",
      body: "Commercial and grid cabinets being upgraded or decommissioned, collected whole.",
      list: ["Commercial cabinets", "Containerised BESS", "Solar storage", "Microgrids"],
      image: `${IMG}/cat-cabinet.webp`,
    },
    {
      title: "Motive Power",
      body: "Traction batteries from forklifts, tuggers and floor machines, lead-acid and lithium.",
      list: ["Forklift batteries", "Pallet jacks", "Floor scrubbers", "AGVs"],
      image: `${IMG}/cat-forklift.webp`,
    },
    {
      title: "Data Center UPS",
      body: "Battery strings from UPS refreshes, swapped during your maintenance window.",
      list: ["VRLA strings", "Lithium UPS", "Telecom backup", "Rack batteries"],
      image: `${IMG}/cat-ups.webp`,
    },
    {
      title: "Micromobility",
      body: "E-bike, scooter and tool packs, collected in bulk from retailers and rental fleets.",
      list: ["E-bike packs", "Scooter packs", "Power tool packs", "Retail returns"],
      image: `${IMG}/cat-ebike.webp`,
    },
  ],
};

export type Story =
  | { kind: "image"; image: { src: string; alt: string }; drop: boolean }
  | { kind: "text"; label: string; title: string; link: string; drop: boolean }
  | { kind: "brand"; drop: boolean };

export const STORIES: { title: string; items: Story[] } = {
  title: "Moving the industry forward",
  items: [
    { kind: "image", image: { src: `${IMG}/technician.webp`, alt: "A technician testing an EV pack" }, drop: false },
    { kind: "text", label: "Field note", title: "A van battery usually outlives the van.", link: "View on LinkedIn", drop: false },
    { kind: "text", label: "Project", title: "12 MWh of second life, now online in Nevada.", link: "Discover on LinkedIn", drop: true },
    { kind: "brand", drop: false },
    { kind: "image", image: { src: `${IMG}/storage-yard.webp`, alt: "Second-life storage enclosures at dusk" }, drop: true },
    { kind: "text", label: "Guide", title: "Battery passports: what fleet managers need ready.", link: "Read the guide", drop: false },
    { kind: "image", image: { src: `${IMG}/modules-bench.webp`, alt: "Hands checking a battery module on a bench" }, drop: true },
  ],
};

export const PARTNERS = {
  title: "Our network",
  body: "Three facilities, one standard. Reno, Columbus and Savannah handle intake, grading and storage for the whole country.",
  link: "Explore the network",
  slides: [
    { caption: "Reno, NV · Grading lab", image: { src: `${IMG}/lab.webp`, alt: "The Reno grading lab" } },
    { caption: "Columbus, OH · Intake", image: { src: `${IMG}/warehouse.webp`, alt: "The Columbus intake warehouse" } },
    { caption: "Savannah, GA · Port depot", image: { src: `${IMG}/hall-night.webp`, alt: "The Savannah depot at night" } },
    { caption: "Reno, NV · Pack teardown", image: { src: `${IMG}/modules-bench.webp`, alt: "A technician in the teardown bay" } },
    { caption: "Fernley, NV · Storage yard", image: { src: `${IMG}/storage-yard.webp`, alt: "The Fernley storage yard" } },
  ],
};

export const CTA = {
  title: "Let’s put your batteries back to work",
  button: "Join the network",
  image: `${IMG}/hall-night.webp`,
};

export const FOOTER = {
  legal: ["©2026 Ohmline", "The nation’s second-life battery network"],
  findUs: ["1150 Logistics Way,", "Suite 200, Reno,", "NV 89502"],
  connect: ["Instagram", "LinkedIn", "YouTube"],
  work: ["For Suppliers", "For Buyers", "Our Network", "How it Works", "Battery Grades"],
  company: ["About", "Newsroom", "Careers", "Contact"],
  note: "A design concept. Ohmline is a fictional company.",
};

