"use client";

import { useRef, type CSSProperties } from "react";
import { chapters, log } from "@/data/content";
import { gsap } from "@/lib/gsap";
import { useMotion } from "@/lib/animations";

/** Pinned sideways travel on desktop; a native swipe strip on touch and with reduced motion. */
export function Journey() {
  const ref = useRef<HTMLElement>(null);

  useMotion(({ desktop }) => {
    if (!desktop) return;
    const track = ref.current!.querySelector<HTMLElement>(".track")!;
    const dist = () => track.scrollWidth - document.documentElement.clientWidth;
    const travel = gsap.to(track, {
      x: () => -dist(),
      ease: "none",
      scrollTrigger: { trigger: ".pinme", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
    });
    gsap.utils.toArray<HTMLElement>(".ch").forEach((ch) => {
      const base = { trigger: ch, containerAnimation: travel } as const;
      const word = ch.querySelector<HTMLElement>(".wd");
      const wire = ch.querySelector(".wire");
      if (wire) gsap.fromTo(wire, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { ...base, start: "left 88%", end: "right 88%", scrub: true } });
      if (word) gsap.fromTo(word, { yPercent: 105 }, { yPercent: 0, duration: 0.9, scrollTrigger: { ...base, start: "left 72%", toggleActions: "play none none reverse" } });
      const p = ch.querySelector(".cp");
      if (p) gsap.from(p, { x: 130, ease: "none", scrollTrigger: { ...base, start: "left right", end: "left 20%", scrub: true } });
    });
    gsap.from(".log li", { y: 60, autoAlpha: 0, stagger: 0.09, duration: 0.8, scrollTrigger: { trigger: ".log", containerAnimation: travel, start: "left 45%", toggleActions: "play none none reverse" } });
  }, ref);

  return (
    <section className="jr" ref={ref} id="journey" aria-label="The journey">
      <div className="pinme">
        <div className="scroller" tabIndex={0} role="group" aria-label="Career chapters, scrolls sideways">
          <div className="track">
            <div className="ch open wide">
              <h2 className="d nw"><span className="block">The</span><span className="block">journey</span></h2>
              <p>From pages to systems that think. Five chapters, each one built on the last.</p>
            </div>
            {chapters.map((c) => (
              <div className="ch wide" key={c.key}>
                <h3 className="overflow-clip"><span className="d wd block" style={{ "--w": c.wdth } as CSSProperties}>{c.key}</span></h3>
                <i className="wire" aria-hidden="true" /><i className="port" aria-hidden="true" />
                <p className="cp">{c.body}</p>
              </div>
            ))}
            <div className="ch log wide" data-volt="">
              <h3 className="d y">2026</h3>
              <ol>
                {log.map((l) => <li key={l.name}><span>{l.month[0] + l.month.slice(1).toLowerCase()}</span><b>{l.name}</b><span>{l.what}</span></li>)}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
