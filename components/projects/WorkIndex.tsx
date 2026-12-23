"use client";

import { useRef, useState, type CSSProperties } from "react";
import { projects, type Project } from "@/data/projects";
import { Flip, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { TLink } from "@/components/transitions/Shell";
import { DealerDiagram } from "./Diagrams";
import { Pic } from "@/components/ui/Pic";

const filters = ["All", "Built", "Concepts"] as const;
const show = (p: Project, f: string) => f === "All" || (f === "Concepts") === (p.status === "Concept");

export function WorkIndex() {
  const ref = useRef<HTMLDivElement>(null);
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const state = useRef<Flip.FlipState | null>(null);

  const pick = (n: (typeof filters)[number]) => {
    if (n === f) return;
    state.current = Flip.getState(ref.current!.querySelectorAll(".cell"));
    setF(n);
  };

  useGSAP(() => {
    if (!state.current) return;
    const s = state.current;
    state.current = null;
    ScrollTrigger.refresh();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    Flip.from(s, {
      targets: ref.current!.querySelectorAll(".cell"), duration: 0.8, ease: "snap", absolute: true, nested: true,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.6 }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  }, { dependencies: [f], scope: ref });

  return (
    <>
      <div className="filters wrap" role="group" aria-label="Filter projects">
        {filters.map((n) => <button key={n} aria-pressed={f === n} onClick={() => pick(n)}>{n}</button>)}
      </div>
      <div className="idx wrap relative" ref={ref} data-f={f === "All" ? undefined : f}>
        {projects.filter((p) => show(p, f)).map((p) => (
          <TLink key={p.slug} data-flip-id={p.slug} className="cell" href={`/work/${p.slug}/`} label={p.name} data-cursor="Open case study">
            <div className={`art ${p.cover ? "" : `ty ${p.visual === "intake" ? "v" : ""}`}`}>
              {p.cover ? <div className="shot"><Pic img={p.cover.img} alt={p.cover.alt} sizes="(max-width: 699px) 100vw, 66vw" /></div>
                : p.visual === "dealer" ? <DealerDiagram />
                : <span className="d" aria-hidden="true" style={{ "--w": 62 } as CSSProperties}>&ldquo;Booking is a mess.&rdquo;</span>}
            </div>
            <h2 className="d">{p.name}</h2>
            <p className="tag mt-3" data-s={p.status}>{p.status}</p>
            <p className="mute max-w-[30em]">{p.line}</p>
          </TLink>
        ))}
      </div>
    </>
  );
}
