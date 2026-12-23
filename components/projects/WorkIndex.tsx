"use client";

import { useRef, useState } from "react";
import { projects, type Project } from "@/data/projects";
import { Flip, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Tile } from "./Tile";

const filters = ["All", "Built", "Prototypes and concepts"] as const;
const show = (p: Project, f: string) => f === "All" || (f === "Built") !== (p.status === "Concept" || p.status === "Prototype");

/** One wide project, then pairs of changing proportion. An odd one out at the end goes wide again. */
const pairs = [[6, 6], [7, 5], [5, 7]];
const spans = (n: number) => Array.from({ length: n }, (_, i) => (i === 0 || (i === n - 1 && n % 2 === 0) ? 12 : pairs[Math.floor((i - 1) / 2) % 3][(i - 1) % 2]));

export function WorkIndex() {
  const ref = useRef<HTMLDivElement>(null);
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const state = useRef<Flip.FlipState | null>(null);

  const pick = (n: (typeof filters)[number]) => {
    if (n === f) return;
    state.current = Flip.getState(ref.current!.querySelectorAll(".tile"));
    setF(n);
  };

  useGSAP(() => {
    if (!state.current) return;
    const s = state.current;
    state.current = null;
    ScrollTrigger.refresh();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    Flip.from(s, {
      targets: ref.current!.querySelectorAll(".tile"), duration: 0.8, ease: "snap", absolute: true, nested: true,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.6 }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  }, { dependencies: [f], scope: ref });

  const list = projects.filter((p) => show(p, f));

  return (
    <>
      <div className="filters wrap" role="group" aria-label="Filter projects">
        {filters.map((n) => <button key={n} aria-pressed={f === n} onClick={() => pick(n)}>{n}</button>)}
      </div>
      <div className="wall wrap relative" ref={ref}>
        {list.map((p, i) => <Tile key={p.slug} p={p} as="h2" span={spans(list.length)[i]} />)}
      </div>
    </>
  );
}
