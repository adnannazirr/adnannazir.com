export type Status = "Live product" | "Concept" | "Working build" | "In development";
export type Shot = { img: string; alt: string; ratio?: string; caption?: string };
export type Block = { title: string; body: string[] };

export type Project = {
  slug: string;
  name: string;
  /** Title set on separate lines; r = measured em width of the longest line at `wdth`. */
  lines: string[];
  wdth: number;
  r: number;
  status: Status;
  kind: string;
  year: string;
  stack: string[];
  line: string;
  summary: string;
  link?: { href: string; label: string };
  visual: "screens" | "dealer" | "intake";
  cover?: Shot;
  shots: Shot[];
  blocks: Block[];
  note: string;
};

export const projects: Project[] = [
  {
    slug: "scalien-crm",
    name: "Scalien CRM",
    lines: ["SCALIEN CRM"],
    wdth: 125,
    r: 8.7,
    status: "Live product",
    kind: "Software product",
    year: "2026",
    stack: ["PHP", "MySQL", "JavaScript", "Web Push", "Speech to text"],
    line: "One workspace for a team, its clients and its partners.",
    summary:
      "An all-in-one workspace for agencies and service businesses. Leads, projects, attendance, payroll, invoicing, chat and calls share one set of data, and every client gets a portal in their own brand.",
    link: { href: "https://crm.scalien.co/", label: "Visit crm.scalien.co" },
    visual: "screens",
    cover: { img: "crm-dashboard", alt: "Scalien CRM dashboard showing leads, team availability, approvals and notices" },
    shots: [
      { img: "crm-leads", alt: "Lead pipeline board grouped by salesperson, with stages from New to Won", caption: "Every salesperson has a board. Managers see all of them." },
      { img: "crm-payslip", alt: "Payslip editor with form fields beside a live payslip preview", caption: "Pay is calculated automatically, then stays editable down to the line." },
      { img: "crm-portal", ratio: "1440/620", alt: "Client portal showing a project thread in the client's own branding", caption: "The client side: same project, a different and deliberately smaller view." },
      { img: "crm-transcript", alt: "Written transcript of a call shown over the messages screen", caption: "Calls end as text that a team can search and copy." },
    ],
    blocks: [
      {
        title: "The problem",
        body: [
          "A service business usually runs on five tools that never talk to each other: one for leads, one for projects, one for attendance, a spreadsheet for payroll and an inbox for clients.",
          "The gaps between them are where the work goes missing. A deal is won, but the commission is worked out by hand. A client asks for an update that already exists somewhere they can't see.",
        ],
      },
      {
        title: "The system",
        body: [
          "Scalien CRM puts sales, delivery, HR and finance on the same records. A lead becomes a project card. Its commission split flows into payroll. Its invoice appears in the client's portal.",
          "There are separate views for owners, managers, employees, clients and partners. Each one sees only what their role needs, and clients see role titles instead of staff emails.",
        ],
      },
      {
        title: "The hard parts",
        body: [
          "Visibility is the real product. The same card has an internal conversation and a client conversation, and they must never mix.",
          "Payroll has to be automatic and correctable at once: attendance rules, late penalties, overtime and commissions feed a payslip that an owner can still edit before it goes out.",
          "Voice, video and group calls are built in, with speech-to-text producing a transcript for each call.",
        ],
      },
    ],
    note: "Screens show the product's public demo workspace. The names and figures are sample data.",
  },
  {
    slug: "vehicle-dealer-portal",
    name: "Wix Vehicle Dealer Portal",
    lines: ["VEHICLE", "DEALER", "PORTAL"],
    wdth: 62,
    r: 2.9,
    status: "Concept",
    kind: "Platform concept",
    year: "Concept",
    stack: ["Wix Studio", "Velo", "Wix CMS", "Members"],
    line: "Dealer stock, public listings and buyer enquiries on one data model.",
    summary:
      "A system design for running a multi-dealer vehicle marketplace on Wix. Dealers manage their own stock behind a login, buyers browse public listings, and every enquiry lands with the right dealer.",
    visual: "dealer",
    shots: [],
    blocks: [
      {
        title: "The question",
        body: [
          "How far can a website platform go before it needs replacing? A dealer portal is a good test, because it needs accounts, private data, shared data and a public site that stays fast.",
        ],
      },
      {
        title: "The design",
        body: [
          "Structure comes before the canvas. Four collections carry the system: Dealers, Vehicles, Media and Enquiries. Every page is a view of those four.",
          "A vehicle belongs to one dealer and moves through draft, listed, reserved and sold. Public pages only ever query listed vehicles.",
          "Ownership is checked on the server. The dealer's identity comes from the session, never from the browser, so changing an ID in a request reveals nothing.",
        ],
      },
      {
        title: "What it would need next",
        body: [
          "Real dealer data, a bulk import path for existing stock and a round of testing with people who sell cars for a living. Until then it stays a concept.",
        ],
      },
    ],
    note: "This is a concept. The diagram is a system drawing, not a screenshot of a launched product.",
  },
  {
    slug: "ai-client-intake",
    name: "AI Client Intake System",
    lines: ["AI CLIENT", "INTAKE", "SYSTEM"],
    wdth: 75,
    r: 3.75,
    status: "Concept",
    kind: "AI system concept",
    year: "Concept",
    stack: ["Language model", "Schema validation", "Human review"],
    line: "A messy first message goes in. A brief you can build from comes out.",
    summary:
      "A system design for the first hour of a project. A client writes the way people write; the system extracts what they said into a structured brief, marks what is missing and asks only for that.",
    visual: "intake",
    shots: [],
    blocks: [
      {
        title: "The problem",
        body: [
          "Projects go wrong early, when an assumption is quietly written down as a fact. Forms prevent that by asking forty questions, and most people abandon a form with forty questions.",
        ],
      },
      {
        title: "The design",
        body: [
          "The client sends one free-form message. A model maps it onto a fixed schema covering content, data structure, custom logic and deadlines.",
          "The output is validated. A field the client didn't mention stays empty and is marked as open, because a confident guess is worse than a blank.",
          "The system then asks a short follow-up about the open fields only, and hands the result to a person.",
        ],
      },
      {
        title: "The rule",
        body: ["The model drafts and a person decides. Nothing becomes scope until somebody has read it and agreed."],
      },
    ],
    note: "This is a concept. The message and brief are illustrative, not client data.",
  },
  {
    slug: "hires-finder",
    name: "HiRes Finder Pro",
    lines: ["HIRES", "FINDER"],
    wdth: 125,
    r: 4.75,
    status: "Working build",
    kind: "Ecommerce tooling",
    year: "2026",
    stack: ["Python", "FastAPI", "SQLite", "Ollama", "OpenCLIP", "React", "TypeScript"],
    line: "Finds the bad images in a product catalogue, then finds better ones.",
    summary:
      "Local-first image intelligence for product catalogues. It inspects every image in a folder, identifies the product with a vision model running on the same machine, and ranks sharper replacements for a person to approve.",
    visual: "screens",
    cover: { img: "hires-library", alt: "HiRes Finder Pro image library with a quality rating on each catalogue image" },
    shots: [{ img: "hires-inspect", alt: "Inspection screen for a single image with its measured quality scores", caption: "This file claims 1800 × 1350 pixels. The tool measures real detail worth about 567 on the short side, so it has been enlarged." }],
    blocks: [
      {
        title: "The problem",
        body: [
          "Old product catalogues are full of images that are small, soft or enlarged from something smaller. File dimensions don't reveal it: a blurry 600-pixel photo saved at 3,000 pixels still claims to be large.",
        ],
      },
      {
        title: "The system",
        body: [
          "The quality engine reads the frequency spectrum of each image to estimate its effective resolution, so an upscaled file can't pass as a sharp one.",
          "A local vision model identifies the product and must answer in a validated format. Brand claims with no visible evidence are removed, and low confidence goes to manual review instead of a search.",
          "Candidates are scored on identity first. A beautiful photo of the wrong product is labelled as the wrong product, whatever its resolution.",
        ],
      },
      {
        title: "The hard parts",
        body: [
          "Work has to survive interruption. Every step is a persistent job, so closing the app loses nothing and queued work resumes on the next start.",
          "Downloading from the open web needs care: every redirect is checked again, private addresses are refused, and files are verified before use. Originals are never modified.",
        ],
      },
    ],
    note: "Screens show the real application running on a test set of 27 images.",
  },
  {
    slug: "speclock",
    name: "SpecLock",
    lines: ["SPECLOCK"],
    wdth: 125,
    r: 6.9,
    status: "In development",
    kind: "Custom software",
    year: "2026",
    stack: ["React", "TypeScript", "Supabase", "Postgres RLS", "Vite"],
    line: "Requested. Delivered. Verified.",
    summary:
      "Acceptance software for work delivered by employees, freelancers, agencies and AI agents. The aim is one agreed specification that every delivery is checked against. Phase one, the project workspace, is built.",
    visual: "screens",
    cover: { img: "spec-projects", alt: "SpecLock project list with status, assignee and due date for each project" },
    shots: [
      { img: "spec-project", alt: "SpecLock project page with brief, progress steps, people and activity", caption: "One brief, four steps, and a record of who did what. An AI agent can be the assignee." },
      { img: "spec-new", alt: "Short new project form", caption: "Creating a project takes one short form." },
    ],
    blocks: [
      {
        title: "The problem",
        body: [
          "\"Is it done?\" has no good answer when nobody agreed what done means. That was already true of people. It matters more now that agents deliver work too, faster than anyone can review it.",
        ],
      },
      {
        title: "The system",
        body: [
          "The locked specification is the source of truth, and everything else will refer to a version of it. Phase one covers sign-in, organisations, projects, roles and a history that can only be added to.",
          "Security lives in the database. The interface shapes what each role sees, but Postgres row-level security is the boundary that enforces it.",
        ],
      },
      {
        title: "Where it stands",
        body: [
          "Specifications, submissions and automated checks belong to later phases and aren't built yet. The interface says so, instead of showing estimated numbers.",
        ],
      },
    ],
    note: "Screens show the working phase-one build in demo mode with sample data.",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
