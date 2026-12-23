export type Article = { slug: string; title: string; date: string; summary: string; body: { h?: string; p: string[] }[] };

export const articles: Article[] = [
  {
    slug: "the-model-drafts-a-person-decides",
    title: "The model drafts, a person decides",
    date: "2026-12-23",
    summary: "Three rules for putting a vision model inside a real tool, learned while building HiRes Finder Pro.",
    body: [
      { p: ["HiRes Finder Pro looks at product photos and searches for better versions of the poor ones. A vision model tells it what each product is. The model is useful and it's often right, and neither of those makes it safe to trust by default."] },
      { h: "Make it answer in a shape", p: ["The model can't reply in prose. It returns JSON against a schema, and the answer is validated. If it fails, the model gets one correction prompt that says what was wrong. Free text is where uncertainty hides; a schema gives it a field."] },
      { h: "Ask what it can see", p: ["A model shown a black camera will happily name a brand. So a brand or model name only survives if there is visible evidence for it in the image. Otherwise it's removed, and the item continues as a generic description or goes to a person."] },
      { h: "Score identity before beauty", p: ["The goal is a sharper photo, so it's tempting to rank by sharpness. But a perfect photo of the wrong product is worse than a blurry photo of the right one. Candidates that look different are labelled as the wrong product, whatever their resolution.", "Nothing is approved automatically. The tool does the looking, sorting and measuring, and a person makes one quick decision at the end. That division of labour is the product."] },
    ],
  },
  {
    slug: "put-the-rules-in-the-database",
    title: "Put the rules in the database",
    date: "2026-12-23",
    summary: "Hiding a button is not security. Why SpecLock treats the interface as a courtesy and the database as the boundary.",
    body: [
      { p: ["Most permission bugs have the same cause. The interface hides something, everyone sees that it's hidden, and nobody checks whether the server would still hand it over."] },
      { h: "Two layers with two jobs", p: ["In SpecLock, the interface has a permission table. It decides which buttons appear, so a freelancer isn't shown actions they can't take. That's a courtesy.", "The boundary is Postgres row-level security. Every tenant table carries an organisation ID, and the policies decide which rows exist for you. A request that skips the interface meets the same rules."] },
      { h: "History you can't edit", p: ["The audit log is written by the database itself, and a trigger rejects any attempt to update or delete an entry. An audit trail that an administrator can tidy up is only a diary."] },
      { h: "The cost", p: ["Policies are harder to read than an if statement, and they need their own tests. I think it's worth it. Interfaces get rewritten, and the data outlives all of them."] },
    ],
  },
  {
    slug: "structure-before-canvas",
    title: "Structure before canvas",
    date: "2026-12-23",
    summary: "A site that looks perfect on day one can be unmanageable by month three. The difference is usually the data model.",
    body: [
      { p: ["The design is the part everyone can see, so it's where most projects start. I prefer to start with a duller question: what are the things in this business, and how do they relate?"] },
      { h: "The content model is the project", p: ["A dealer has vehicles. A vehicle has photos and enquiries. Once that's right, most pages design themselves, because each one is a view of something real. When it's wrong, every new page is a workaround."] },
      { h: "Use real content early", p: ["Placeholder text always fits. Real headlines run long, real product names break the grid, and real edge cases only appear when real data does."] },
      { h: "Leave the blueprints", p: ["Anything the client can't maintain is a debt they didn't agree to. So the structure, the custom logic and the rules for changing them get written down and handed over with the site. Documentation is part of the delivery."] },
    ],
  },
];
