export const site = {
  name: "Adnan Nazir",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://adnannazir.com",
  title: "Adnan Nazir | AI, software and digital systems",
  description:
    "Adnan Nazir turns complex ideas into intelligent digital systems: AI engineering, software products, automation and digital experiences.",
  email: "hello@adnannazir.com",
  linkedin: "https://linkedin.com/in/adnannazirr",
  github: "https://github.com/adnannazir",
} as const;

export const nav = [
  { href: "/work/", label: "Work" },
  { href: "/about/", label: "About" },
  { href: "/insights/", label: "Insights" },
  { href: "/contact/", label: "Contact" },
] as const;
