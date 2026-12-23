/** Career chapters carry no dates on purpose: only dated, verifiable builds appear in `log`. */
export const chapters = [
  { key: "WEB", wdth: 125, body: "It started with websites: layout, type, browsers, and the discipline of shipping something a client could run alone." },
  { key: "COMMERCE", wdth: 62, body: "Stores raised the stakes. Stock, checkout and customer data mean that a mistake costs somebody money." },
  { key: "SOFTWARE", wdth: 100, body: "Portals and dashboards came next, with roles, permissions and data models. The website became the front door of a system." },
  { key: "AUTOMATION", wdth: 62, body: "Then came the work between the tools: syncing, notifying, calculating. The best interface is often a task nobody has to do." },
  { key: "AI", wdth: 125, body: "Now the systems can read, listen and draft. The engineering is in deciding what they're allowed to do alone." },
] as const;

export const log = [
  { month: "MAY", name: "VisaOS", what: "Visa-readiness app prototype" },
  { month: "NOV", name: "Site platform", what: "Hosted website platform, planned contract-first" },
  { month: "DEC", name: "HiRes Finder Pro", what: "Local vision tooling for catalogues" },
  { month: "DEC", name: "Scale", what: "Property discovery interface" },
  { month: "DEC", name: "SpecLock", what: "Acceptance software, phase one" },
] as const;

export const services = [
  {
    n: "01",
    title: ["AI & INTELLIGENT", "SYSTEMS"],
    body: "Assistants, extraction, vision and speech, connected to real data and held to validated output. A person stays in charge of decisions that matter.",
    items: ["Agents and tool use", "Document and message extraction", "Local and hosted models", "Human review"],
  },
  {
    n: "02",
    title: ["SOFTWARE & PRODUCT", "ENGINEERING"],
    body: "Web applications from data model to interface: CRMs, portals, dashboards and internal tools that hold up when a whole team uses them daily.",
    items: ["React and TypeScript", "PHP, Python and Node", "MySQL and Postgres", "Roles and permissions"],
  },
  {
    n: "03",
    title: ["DIGITAL", "EXPERIENCES"],
    body: "Websites and stores with a point of view. Typography, motion and speed treated as one design problem. This site is an example.",
    items: ["Art direction", "GSAP and WebGL", "Wix Studio, WordPress, Shopify", "Performance and access"],
  },
  {
    n: "04",
    title: ["BUSINESS", "AUTOMATION"],
    body: "The steps between your tools, done by the tools. Leads routed, invoices raised, reports sent, and a clear record when something needs a person.",
    items: ["Workflow design", "API integrations", "Webhooks and queues", "Alerts and audit trails"],
  },
] as const;

export const lab: { name: string; state: string; what: string; img?: string; glyph: string }[] = [
  { name: "Scale", state: "Interface prototype", what: "Property discovery for Lahore: plain-language search, map exploration and loan affordability. All listings are sample data.", img: "scale-map", glyph: "S" },
  { name: "VisaOS", state: "App prototype", what: "A mobile app that scores visa readiness, suggests countries and turns requirements into a document checklist.", glyph: "V" },
  { name: "Spectral sharpness", state: "Technique", what: "Reading an image's frequency spectrum to tell real resolution from enlargement. Now part of HiRes Finder Pro.", img: "hires-inspect", glyph: "~" },
  { name: "Budget first", state: "Experiment", what: "What if a property search began with what you can afford, not what you want? A guided flow from cash and income to matching homes.", img: "scale-loan", glyph: "%" },
];
