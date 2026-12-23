import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { WorkIndex } from "@/components/projects/WorkIndex";

const description = "Software products, AI systems and platform concepts by Adnan Nazir, each labelled for what it is: live, in development or a concept.";
export const metadata: Metadata = { title: "Work", description, alternates: { canonical: "/work/" }, openGraph: { title: "Work | Adnan Nazir", description, url: "/work/", images: ["/og.png"] } };

export default function Work() {
  return (
    <div className="page">
      <div className="wrap mb-[5vw]">
        <Reveal as="h1" mode="stretch" className="d ph nw" style={{ "--w": 125, "--r": 3.95 } as CSSProperties}>Work</Reveal>
      </div>
      <WorkIndex />
    </div>
  );
}
