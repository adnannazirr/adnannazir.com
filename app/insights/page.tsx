import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { TLink } from "@/components/transitions/Shell";
import { articles } from "@/data/insights";

const description = "Short notes by Adnan Nazir on building AI tools, software systems and websites that last.";
export const metadata: Metadata = { title: "Insights", description, alternates: { canonical: "/insights/" }, openGraph: { title: "Insights | Adnan Nazir", description, url: "/insights/", images: ["/og.png"] } };

export default function Insights() {
  return (
    <div className="page pb-[10vw]">
      <div className="wrap mb-[6vw]"><Reveal as="h1" mode="chars" className="d ph nw" style={{ "--w": 62, "--r": 3.16 } as CSSProperties}>Insights</Reveal></div>
      {articles.map((a) => (
        <TLink key={a.slug} href={`/insights/${a.slug}/`} label="Insights" className="art-row" data-cursor="Read">
          <h2 className="d">{a.title}</h2>
          <p className="mute">{a.summary}</p>
        </TLink>
      ))}
    </div>
  );
}
