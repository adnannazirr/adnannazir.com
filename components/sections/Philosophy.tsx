"use client";

import { useRef, type CSSProperties } from "react";
import { gsap, SplitText } from "@/lib/gsap";
import { useMotion } from "@/lib/animations";

const v = (w: number, r: number) => ({ "--w": w, "--r": r }) as CSSProperties;

/** Pinned: each line lands differently, then the last one brings the colour up with it. */
export function Philosophy() {
  const ref = useRef<HTMLElement>(null);
  useMotion(() => {
    const a = SplitText.create(".q1", { type: "words,chars", aria: "none" });
    const c = SplitText.create(".q3", { type: "words,chars", mask: "chars", aria: "none" });
    gsap
      .timeline({ scrollTrigger: { trigger: ".pin", start: "top top", end: "+=190%", pin: true, scrub: 0.5, anticipatePin: 1 } })
      // understand: letters gather out of disorder
      .from(a.chars, { opacity: 0.22, x: () => gsap.utils.random(-260, 260), y: () => gsap.utils.random(-200, 200), rotation: () => gsap.utils.random(-50, 50), stagger: { each: 0.02, from: "random" }, duration: 1, ease: "power2.out" })
      // design: the line is drawn open, left to right
      .fromTo(".q2", { clipPath: "inset(-10% 100% -10% 0%)" }, { clipPath: "inset(-10% 0% -10% 0%)", duration: 0.9, ease: "power1.inOut" }, 1.1)
      // build: letters stack up from the ground, and the ground comes too
      .from(c.chars, { yPercent: 110, stagger: 0.035, duration: 0.5, ease: "power3.out" }, 2)
      .fromTo(".fill", { scaleY: 0 }, { scaleY: 1, duration: 1.1, ease: "power2.inOut" }, 2.1)
      .to({}, { duration: 0.35 });
    return () => { a.revert(); c.revert(); };
  }, ref);
  return (
    <section className="phil" ref={ref} aria-label="Philosophy">
      <p className="sr-only">Understand the problem. Design the system. Build the solution.</p>
      <div className="pin wrap" aria-hidden="true">
        <div className="fill" aria-hidden="true" data-volt="" />
        <p className="d pl q1 fit" style={v(75, 11.31)}><span>Understand</span> <span>the problem.</span></p>
        <p className="d pl q2 fit" style={v(125, 13.59)}><span>Design</span> <span>the system.</span></p>
        <p className="d pl q3 fit" style={v(62, 7.05)}><span>Build</span> <span>the solution.</span></p>
      </div>
    </section>
  );
}
