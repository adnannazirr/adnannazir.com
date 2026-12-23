import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";

const description = "Have something worth building? Send Adnan Nazir a message about an AI system, software product, website or automation.";
export const metadata: Metadata = { title: "Contact", description, alternates: { canonical: "/contact/" }, openGraph: { title: "Contact | Adnan Nazir", description, url: "/contact/", images: ["/og.png"] } };

export default function Page() {
  return <Contact page />;
}
