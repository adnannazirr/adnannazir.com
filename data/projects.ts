export type Status = "Live product" | "Live website" | "Private system" | "Working build" | "In development" | "Prototype" | "Concept";
/** Every picture is shown whole: its real size is read from data/images.json, never set by hand. */
export type Shot = { img: string; alt: string; caption?: string };
export type Block = { title: string; body: string[] };

export type Project = {
  slug: string;
  name: string;
  /** Title set on separate lines; r and r62 = measured em width of the longest line at `wdth` and at 62%. */
  lines: string[];
  wdth: number;
  r: number;
  r62: number;
  status: Status;
  kind: string;
  year?: string;
  stack?: string[];
  line: string;
  summary: string;
  link?: { href: string; label: string };
  /** Backdrop behind the device frames, taken from the project's own brand. */
  tone: string;
  visual: "screens" | "dealer" | "intake";
  /** Shown together, side by side, in the project's tile and at the top of its case study. */
  cover: Shot[];
  shots: Shot[];
  blocks: Block[];
  note: string;
};

export const projects: Project[] = [
  {
    slug: "mandate",
    name: "Mandate",
    lines: ["MANDATE"],
    wdth: 125,
    r: 6.42,
    r62: 3.42,
    tone: "#0f4a4d",
    status: "Live product",
    kind: "Test preparation platform",
    year: "2026",
    stack: ["PHP 8", "MySQL", "JavaScript", "Urdu and English"],
    line: "Practice that looks like test day, in the language a worker reads best.",
    summary:
      "HunarTest by Mandate prepares skilled workers in Pakistan for the Saudi skill verification test. Agencies and institutes send a link, candidates take a timed mock test in Urdu or English, and everyone can see who is ready.",
    link: { href: "https://mandate.pk/demo/", label: "Try the live demo" },
    visual: "screens",
    cover: [
      { img: "mandate-dash", alt: "HunarTest institute dashboard with candidates, tests this month, pass rate and certificates" },
      { img: "mandate-en", alt: "Candidate home screen in English on a phone" },
      { img: "mandate-ur", alt: "The same candidate home screen in Urdu, mirrored right to left" },
    ],
    shots: [
      { img: "mandate-exam", alt: "A HunarTest mock test question with timer, question numbers and answer boxes", caption: "The test screen: timer, question numbers and answers sit where a candidate will look for them on test day." },
      { img: "mandate-links", alt: "Company dashboard with a test link for each skill", caption: "One link per skill. Copy it, send it on WhatsApp, and the test starts after a name is typed." },
      { img: "mandate-skills", alt: "Skills workspace with questions, categories, exams and videos for each trade", caption: "Each trade keeps its own questions, categories, exams and video lessons." },
      { img: "mandate-certificate", alt: "Mandate certificate of completion with roll number and certificate number", caption: "Finished training earns a certificate with a number that can be checked online." },
    ],
    blocks: [
      {
        title: "The problem",
        body: [
          "A skilled electrician can fail a computer test because of the computer. The screen is new, the mouse is new, and the questions may not be in the language they work in.",
          "The agencies who send workers abroad have the opposite problem: they can't see who is ready until the real result arrives.",
        ],
      },
      {
        title: "The system",
        body: [
          "Candidates practise on a screen laid out like the test centre, with 20 questions in 30 minutes, picture questions and a new paper on every attempt. A short mouse drill helps people who have never used one.",
          "Urdu is a first language here. It is set in Nastaliq, and the whole page mirrors to read right to left.",
          "Agencies and institutes get their own dashboard, test links, candidate records and results. Mandate runs every client from one place.",
        ],
      },
      {
        title: "The hard parts",
        body: [
          "One platform serves very different customers: an agency that only wants a link to share, and an institute that manages its own students, skills and staff. The same engine sits under both.",
          "It had to run on ordinary shared hosting, so it is plain PHP and MySQL with no build step, and updates ship as a small set of changed files.",
          "Certificates are issued by rule: three passed mock tests, one passed practice test and every training video watched.",
        ],
      },
    ],
    note: "Screens show Mandate's public demo, which uses sample people and results. Mandate is an independent service and isn't affiliated with NAVTTC or Takamol, who run the official test.",
  },
  {
    slug: "bad-temper",
    name: "Bad Temper",
    lines: ["BAD TEMPER"],
    wdth: 100,
    r: 6.7,
    r62: 4.42,
    tone: "#c92a12",
    status: "Live website",
    kind: "Studio website",
    year: "2026",
    line: "A hot mat Pilates studio with a website that turns up the heat.",
    summary:
      "A website for a hot mat Pilates studio in Staten Island. Black, white and one angry red, with type that shouts and a script that flirts. Under the attitude it does a simple job: show the classes, explain the prices and take a booking request.",
    link: { href: "https://tan-alpaca-324020.hostingersite.com/", label: "Open the website" },
    visual: "screens",
    cover: [{ img: "temper-hero", alt: "Bad Temper homepage with the studio's name over a black and white training photograph" }],
    shots: [
      { img: "temper-formats", alt: "Five class formats listed in large condensed type beside a photograph", caption: "Five formats, one studio. Hovering over a name changes the photograph." },
      { img: "temper-pricing", alt: "Membership prices with the founders membership highlighted", caption: "Memberships, class packs and drop-ins are one tap apart, with the commitment stated beside every price." },
      { img: "temper-booking", alt: "Booking request form with class, date, time and pass type", caption: "The form asks for a class, a time and a pass. The studio confirms by email." },
    ],
    blocks: [
      { title: "The idea", body: ["Most Pilates websites whisper. This studio is called Bad Temper and its classes are named Temper Tantrum, Crashout and Silent Treatment, so the design commits to the joke and keeps a straight face."] },
      { title: "The design", body: ["Photography stays black and white. Red is saved for the things you can do: book, choose, send. Condensed capitals carry the volume, and an italic serif interrupts them.", "The signature classes move sideways as you scroll, one card at a time, each with its intensity, focus and level."] },
      { title: "The job", body: ["Everything leads to a mat. First-timers see their offer early, prices are open, and the booking form is short enough to finish on a phone outside the studio."] },
    ],
    note: "Screens were captured from the website in December 2026. Prices and offers belong to the studio and may change.",
  },
  {
    slug: "voyogo",
    name: "VoyoGo",
    lines: ["VOYOGO"],
    wdth: 125,
    r: 5.72,
    r62: 2.97,
    tone: "#0f3d2e",
    status: "Prototype",
    kind: "Travel app",
    line: "Don't book strangers. Go together.",
    summary:
      "A shared-journey app built around trust. Instead of matching you with whoever is driving, VoyoGo grows a circle of people you have already travelled with. The interactive prototype covers 23 screens, from the first welcome to an emergency.",
    link: { href: "https://sandybrown-crow-193379.hostingersite.com/", label: "Use the prototype" },
    visual: "screens",
    cover: [
      { img: "voyo-home", alt: "VoyoGo home screen with a journey leaving soon and a travel circle" },
      { img: "voyo-results", alt: "Search results from Lahore to Islamabad with a trust score on every host" },
      { img: "voyo-trust", alt: "Trust score screen broken into identity, punctuality, community and repeat journeys" },
    ],
    shots: [
      { img: "voyo-welcome", alt: "VoyoGo welcome screen reading: Don't book strangers. Go together." },
      { img: "voyo-journey", alt: "Journey details with route, price per seat and the reasons the journey feels safe" },
      { img: "voyo-track", alt: "Live journey tracking with arrival time and contacts who are watching the trip" },
    ],
    blocks: [
      { title: "The question", body: ["Sharing a car between cities saves everyone money. The hard part is getting in. A star rating from people you'll never meet doesn't answer what a passenger wants to know: is this person safe?"] },
      { title: "The design", body: ["Trust is shown as evidence. A score opens into identity checks, punctuality, shared communities and repeat journeys, so nobody has to take a number on faith.", "The home screen starts with people, not a search box. If somebody you know is leaving soon, joining them takes one tap."] },
      { title: "The care", body: ["Safety has its own place in the app: live tracking, family who can follow the trip, a safety centre and an emergency screen. Empty, error and offline states are designed too, because roads have dead zones."] },
    ],
    note: "This is an interactive prototype. The people, prices and scores on screen are sample data.",
  },
  {
    slug: "scalien-crm",
    name: "Scalien CRM",
    lines: ["SCALIEN CRM"],
    wdth: 125,
    r: 8.7,
    r62: 4.54,
    tone: "#2a1a5e",
    status: "Live product",
    kind: "Software product",
    year: "2026",
    stack: ["PHP", "MySQL", "JavaScript", "Web Push", "Speech to text"],
    line: "One workspace for a team, its clients and its partners.",
    summary:
      "An all-in-one workspace for agencies and service businesses. Leads, projects, attendance, payroll, invoicing, chat and calls share one set of data, and every client gets a portal in their own brand.",
    link: { href: "https://crm.scalien.co/", label: "Visit crm.scalien.co" },
    visual: "screens",
    cover: [{ img: "crm-dashboard", alt: "Scalien CRM dashboard showing leads, team availability, approvals and notices" }, { img: "crm-mobile", alt: "The same workspace on a phone, with attendance check-in" }],
    shots: [
      { img: "crm-leads", alt: "Lead pipeline board grouped by salesperson, with stages from New to Won", caption: "Every salesperson has a board. Managers see all of them." },
      { img: "crm-payslip", alt: "Payslip editor with form fields beside a live payslip preview", caption: "Pay is calculated automatically, then stays editable down to the line." },
      { img: "crm-portal", alt: "Client portal showing a project thread in the client's own branding", caption: "The client side: same project, a different and deliberately smaller view." },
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
    slug: "truefamily",
    name: "TrueFamily",
    lines: ["TRUEFAMILY"],
    wdth: 100,
    r: 6.54,
    r62: 4.28,
    tone: "#3a49d6",
    status: "Live product",
    kind: "Family finance app",
    line: "One household, two guardians, every rupee in the open.",
    summary:
      "A shared money app for two guardians and their children. Both see the same accounts, budgets and history, and everything the family owns can be pointed at a goal.",
    link: { href: "https://truefamily.online/", label: "Visit truefamily.online" },
    visual: "screens",
    cover: [{ img: "tf-goals", alt: "TrueFamily goals view showing how savings, gold and a car count toward a house" }],
    shots: [
      { img: "tf-shared", alt: "TrueFamily shared budget with the amount left to spend and category budgets", caption: "Two guardians, one set of numbers. Each signs in with their own PIN." },
      { img: "tf-children", alt: "Children's pocket money with a balance and history for each child", caption: "Pocket money has its own balance, kept out of the household total." },
      { img: "tf-home", alt: "TrueFamily homepage", caption: "The public site says what the app is for before it says what it does." },
    ],
    blocks: [
      { title: "The problem", body: ["Families rarely argue about arithmetic. They argue about surprises. One person paid, the other didn't know, and the spreadsheet is a month behind."] },
      { title: "The system", body: ["Every account, budget and transaction belongs to the household, and both guardians see it as it happens. One private locker each leaves room for a birthday present.", "Moving money isn't spending it. Taking cash from the bank changes where the money sits, and the total stays the same."] },
      { title: "The details", body: ["It is built for how families here save: gold is valued by karat and weight, committees sit beside bank accounts, and an expected loan is shown apart from money you already have.", "Tick what counts toward a goal, and the app works out the shortfall and what to put aside each month."] },
    ],
    note: "Screens come from the public website. The names and figures are sample data.",
  },
  {
    slug: "car-software-solutions",
    name: "Car Software Solutions",
    lines: ["CAR SOFTWARE", "SOLUTIONS"],
    wdth: 62,
    r: 5.38,
    r62: 5.38,
    tone: "#b3122b",
    status: "In development",
    kind: "Workshop portal",
    year: "2026",
    stack: ["React", "Vite", "PHP", "MySQL"],
    line: "A workshop sends a vehicle file. The portal handles everything around it.",
    summary:
      "A customer portal for vehicle workshops that need software work done remotely. A technician describes the vehicle, uploads the file and chooses a service, then follows the request from the same place.",
    visual: "screens",
    cover: [{ img: "car-vehicle", alt: "New request form, step one, with vehicle type and vehicle details" }],
    shots: [{ img: "car-upload", alt: "New request form, step two, with file upload and control unit details", caption: "Step two: the file, the control unit and how it was read." }],
    blocks: [
      { title: "The problem", body: ["Workshops often send vehicle files over chat. The file arrives, the engine code doesn't, and an hour goes on questions while a car sits on the lift."] },
      { title: "The system", body: ["One guided request in four steps: vehicle, files, service, review. Each step asks only for what the next person needs, for cars, motorcycles, trucks and heavy equipment.", "Payment runs on credits, and the portal shows whether an operator is online, because that decides how long the work takes."] },
      { title: "Where it stands", body: ["The dashboard and the first three steps are built, and the database is designed in full. The server side comes next.", "A draft survives a page refresh, so a technician who reloads halfway through doesn't type it all again."] },
    ],
    note: "Screens show the development build with sample data.",
  },
  {
    slug: "credit-zone",
    name: "Credit Zone",
    lines: ["CREDIT ZONE"],
    wdth: 100,
    r: 6.93,
    r62: 4.5,
    tone: "#1c49c8",
    status: "Private system",
    kind: "Customer credit ledger",
    line: "Everything about a customer, in one place.",
    summary:
      "An internal system for a business that sells on credit. Customers, transactions, invoices, payments and due dates replace the spreadsheets and handwritten receipts.",
    visual: "screens",
    cover: [{ img: "credit-signin", alt: "Credit Zone staff sign-in screen" }],
    shots: [],
    blocks: [
      { title: "The problem", body: ["When credit lives in a notebook, the balance depends on who you ask. A payment gets written down twice, or not at all, and a due date passes quietly."] },
      { title: "The system", body: ["Each customer has one record that holds what they bought, what they paid and what is due.", "Access is for staff only. An administrator creates each account, and every action is recorded in an activity log."] },
    ],
    note: "This system holds real business records, so only the sign-in screen is shown.",
  },
  {
    slug: "hires-finder",
    name: "HiRes Finder Pro",
    lines: ["HIRES", "FINDER"],
    wdth: 125,
    r: 4.75,
    r62: 2.5,
    tone: "#20242e",
    status: "Working build",
    kind: "Ecommerce tooling",
    year: "2026",
    stack: ["Python", "FastAPI", "SQLite", "Ollama", "OpenCLIP", "React", "TypeScript"],
    line: "Finds the bad images in a product catalogue, then finds better ones.",
    summary:
      "Local-first image intelligence for product catalogues. It inspects every image in a folder, identifies the product with a vision model running on the same machine, and ranks sharper replacements for a person to approve.",
    visual: "screens",
    cover: [{ img: "hires-library", alt: "HiRes Finder Pro image library with a quality rating on each catalogue image" }],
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
    r62: 3.57,
    tone: "#4a36ff",
    status: "In development",
    kind: "Custom software",
    year: "2026",
    stack: ["React", "TypeScript", "Supabase", "Postgres RLS", "Vite"],
    line: "Requested. Delivered. Verified.",
    summary:
      "Acceptance software for work delivered by employees, freelancers, agencies and AI agents. The aim is one agreed specification that every delivery is checked against. Phase one, the project workspace, is built.",
    visual: "screens",
    cover: [{ img: "spec-projects", alt: "SpecLock project list with status, assignee and due date for each project" }],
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
  {
    slug: "vehicle-dealer-portal",
    name: "Wix Vehicle Dealer Portal",
    lines: ["VEHICLE", "DEALER", "PORTAL"],
    wdth: 62,
    r: 2.9,
    r62: 2.9,
    tone: "#f5f5f5",
    status: "Concept",
    kind: "Platform concept",
    stack: ["Wix Studio", "Velo", "Wix CMS", "Members"],
    line: "Dealer stock, public listings and buyer enquiries on one data model.",
    summary:
      "A system design for running a multi-dealer vehicle marketplace on Wix. Dealers manage their own stock behind a login, buyers browse public listings, and every enquiry lands with the right dealer.",
    visual: "dealer",
    cover: [],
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
    r62: 3.17,
    tone: "#4a36ff",
    status: "Concept",
    kind: "AI system concept",
    stack: ["Language model", "Schema validation", "Human review"],
    line: "A messy first message goes in. A brief you can build from comes out.",
    summary:
      "A system design for the first hour of a project. A client writes the way people write; the system extracts what they said into a structured brief, marks what is missing and asks only for that.",
    visual: "intake",
    cover: [],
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
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
