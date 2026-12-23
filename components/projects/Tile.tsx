"use client";

import { useRef, type CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { gsap } from "@/lib/gsap";
import { useMotion } from "@/lib/animations";
import { TLink } from "@/components/transitions/Shell";
import { DealerDiagram } from "./Diagrams";
import { FrameSet } from "./Frame";

/** One project: whole screens on the project's own colour, then its name and what it is. */
export function Tile({ p, as: H = "h3", span, className = "" }: { p: Project; as?: "h2" | "h3"; span?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useMotion(() => {
    const frames = gsap.utils.toArray<HTMLElement>(".fr");
    if (!frames.length) return;
    gsap.from(frames, { y: (i) => 90 + i * 70, ease: "none", stagger: 0.04, scrollTrigger: { trigger: ref.current, start: "top bottom", end: "top 35%", scrub: 0.5 } });
  }, ref);
  return (
    <div ref={ref} className={`tile ${className}`} data-flip-id={p.slug} style={{ "--span": span ?? 6, "--tone": p.tone } as CSSProperties}>
      <TLink href={`/work/${p.slug}/`} label={p.name} data-cursor="Open case study">
        <div className="bed">
          {p.cover.length > 0 ? <FrameSet shots={p.cover} sizes={(span ?? 6) > 8 ? "(max-width: 699px) 90vw, 76vw" : "(max-width: 699px) 90vw, 50vw"} />
            : p.visual === "dealer" ? <DealerDiagram />
            : <span className="d quote" aria-hidden="true">&ldquo;Booking is a mess.&rdquo;</span>}
        </div>
        <div className="txt">
          <H className="d">{p.name}</H>
          <div>
            <p className="tag" data-s={p.status}>{p.status}<span className="mute">{p.kind}</span></p>
            <p className="mute">{p.line}</p>
          </div>
        </div>
      </TLink>
    </div>
  );
}
