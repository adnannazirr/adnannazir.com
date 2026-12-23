import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { Portrait } from "@/components/ui/Portrait";
import { TLink } from "@/components/transitions/Shell";
import { Magnetic } from "@/components/ui/Magnetic";
import { chapters } from "@/data/content";

const description = "Adnan Nazir went from websites and ecommerce to software systems, automation and AI engineering. How he works, and what he believes about building.";
export const metadata: Metadata = { title: "About", description, alternates: { canonical: "/about/" }, openGraph: { type: "profile", title: "About | Adnan Nazir", description, url: "/about/", images: ["/og.png"] } };

const beliefs = [
  ["Structure first", "Before the canvas, the model. What are the things, and how do they relate? Most design problems are answered there."],
  ["The simplest thing that fully works", "Complexity a client can't maintain is a liability. I would rather remove a feature than leave a trap."],
  ["Speed is part of the product", "A slow screen is an engineering failure, however good it looks. Performance is designed in, not added."],
  ["A person stays in charge", "Machines can draft, sort and suggest. People approve. I build that line into the system instead of hoping for it."],
];

export default function About() {
  return (
    <div className="page">
      <div className="wrap">
        <Reveal as="h1" mode="stretch" className="d ph nw" style={{ "--w": 125, "--r": 4.53 } as CSSProperties}>About</Reveal>
        <div className="story pb-[12vw]">
          <Portrait className="me" />
          <Reveal as="p" mode="scrub" className="a">I&rsquo;m Adnan Nazir. I take ideas that are still tangled and turn them into systems people can use: software, automation, AI products, and the interfaces in front of them.</Reveal>
          <Reveal as="p" className="b">My first work was websites, then online stores. Both teach the same lesson quickly: what matters is what happens after launch, when somebody has to run the thing.</Reveal>
          <Reveal as="p" className="c">That led me to portals, CRMs and internal tools, then to the automation between them. AI is the newest layer, and I treat it like the others, as engineering with rules, tests and a person at the end.</Reveal>
        </div>
      </div>
      <section data-volt="" className="bg-volt py-[9vw] max-sm:py-24">
        <div className="wrap">
          <Reveal as="h2" mode="chars" className="d nw text-[14vw]" style={{ "--w": 62 } as CSSProperties}>What I believe</Reveal>
          <div className="grid md:grid-cols-2 gap-x-[var(--g)] gap-y-14 mt-[6vw]">
            {beliefs.map(([t, b], i) => (
              <div key={t} className={i % 2 ? "md:mt-[7vw]" : ""}>
                <Reveal as="h3" className="text-[clamp(30px,3.2vw,60px)] leading-[1.02] tracking-[-0.04em] font-semibold mb-4">{t}</Reveal>
                <p className="max-w-[27em]">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap py-[10vw]">
        <h2 className="sr-only">Path so far</h2>
        {chapters.map((c, i) => (
          <div key={c.key} className="grid md:grid-cols-[7fr_5fr] gap-x-[3vw] gap-y-4 items-end border-t border-white/12 py-[2.4vw] max-md:py-8">
            <Reveal as="h3" mode={i % 2 ? "chars" : "stretch"} className="d nw text-[clamp(52px,8.4vw,165px)]" style={{ "--w": 62 } as CSSProperties}>{c.key}</Reveal>
            <p className="max-w-[28em]">{c.body}</p>
          </div>
        ))}
        <div className="mt-[7vw] flex flex-wrap gap-3">
          <Magnetic><TLink className="btn" href="/contact/" label="Contact">Start a project</TLink></Magnetic>
          <Magnetic><TLink className="btn ghost" href="/work/" label="Work">See the work</TLink></Magnetic>
        </div>
      </section>
    </div>
  );
}
