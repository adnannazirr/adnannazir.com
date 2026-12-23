"use client";

import { useRef, type CSSProperties } from "react";
import { getProject, type Project } from "@/data/projects";
import { gsap } from "@/lib/gsap";
import { useMotion } from "@/lib/animations";
import { TLink } from "@/components/transitions/Shell";
import { Reveal } from "@/components/animations/Reveal";
import { FrameSet } from "@/components/projects/Frame";
import { Tile } from "@/components/projects/Tile";
import { Magnetic } from "@/components/ui/Magnetic";

const get = (s: string) => getProject(s) as Project;

/** Order and width (of 12 columns) on the home page. Each row adds up to 12. */
const wall: [string, number][] = [
  ["bad-temper", 12],
  ["voyogo", 6], ["scalien-crm", 6],
  ["truefamily", 7], ["car-software-solutions", 5],
  ["credit-zone", 5], ["hires-finder", 7],
  ["image-xray", 4], ["sheet-doctor", 4], ["task-cost", 4],
];

export function SelectedWork() {
  const ref = useRef<HTMLElement>(null);
  const lead = get("mandate");

  useMotion(() => {
    const st = { trigger: ".workhead", start: "top bottom", end: "bottom top", scrub: 0.4 };
    gsap.fromTo(".x1", { xPercent: 12 }, { xPercent: -42, ease: "none", scrollTrigger: st });
    gsap.fromTo(".x2", { xPercent: 42 }, { xPercent: -6, ease: "none", scrollTrigger: st });
    // The window settles first, then the two phones arrive: English, then Urdu.
    gsap.from(".lead-p .fr", { yPercent: (i) => [18, 70, 110][i], ease: "none", scrollTrigger: { trigger: ".lead-p .set", start: "top bottom", end: "top 25%", scrub: 0.5 } });
  }, ref);

  return (
    <section ref={ref} id="work">
      <h2 className="workhead d">
        <span className="x1 block">Selected</span>
        <span className="x2 block">work</span>
      </h2>

      <TLink href="/work/mandate/" label={lead.name} data-cursor="Open case study" className="lead-p" style={{ "--tone": lead.tone } as CSSProperties}>
        <div className="wrap">
          <p className="top"><span>Featured project</span><span className="tag" data-s={lead.status}>{lead.status}</span></p>
          <Reveal as="h3" mode="stretch" className="d fit m62" style={{ "--w": lead.wdth, "--r": lead.r, "--rm": lead.r62 } as CSSProperties}>Mandate</Reveal>
          <FrameSet shots={lead.cover} sizes="(max-width: 699px) 92vw, 62vw" />
          <div className="cap">
            <p className="lead">{lead.summary}</p>
            <span className="btn">Read the case study</span>
          </div>
        </div>
      </TLink>

      <div className="wall wrap">
        {wall.map(([slug, span]) => <Tile key={slug} p={get(slug)} span={span} />)}
      </div>

      <div className="wrap pb-[7vw] max-sm:pb-20 flex flex-wrap items-end justify-between gap-8">
        <Reveal as="p" className="lead max-w-[24em]">Every project here is labelled for what it is: live, private, in development, a prototype or a concept. The last three are free to use.</Reveal>
        <Magnetic><TLink href="/work/" label="Work" className="btn">All projects</TLink></Magnetic>
      </div>
    </section>
  );
}
