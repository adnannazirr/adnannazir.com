"use client";

import { useRef, type CSSProperties } from "react";
import { gsap } from "@/lib/gsap";
import { useMotion } from "@/lib/animations";
import { Portrait } from "@/components/ui/Portrait";
import { Reveal } from "@/components/animations/Reveal";

const v = (o: Record<string, number>) => o as CSSProperties;

export function Intro() {
  const ref = useRef<HTMLElement>(null);

  useMotion(() => {
    // The old claim is struck out and steps aside; the new one opens to full width.
    gsap
      .timeline({ scrollTrigger: { trigger: "h2", start: "top 78%", end: "top 12%", scrub: 0.5 } })
      .fromTo(".l1", { xPercent: 26 }, { xPercent: 0, ease: "none", duration: 1 }, 0)
      .fromTo(".l2", { xPercent: -20 }, { xPercent: 0, ease: "none", duration: 1 }, 0)
      .fromTo(".strike", { scaleX: 0 }, { scaleX: 1, stagger: 0.22, ease: "power2.inOut", duration: 0.5 }, 0.85);
    gsap.utils.toArray<HTMLElement>(".yes").forEach((el, i) =>
      gsap.fromTo(
        el,
        { fontStretch: "62%", xPercent: i ? 40 : 0 },
        { fontStretch: getComputedStyle(el).fontStretch, xPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top 96%", end: "top 48%", scrub: 0.4 } },
      ),
    );
  }, ref);

  return (
    <section className="intro wrap" ref={ref} id="intro">
      <h2 className="d">
        <span className="l no l1 fit" style={v({ "--w": 62, "--r": 6.45, "--rm": 6.45 })}>Not just building<i className="strike" aria-hidden="true" /></span>
        <span className="l no l2" style={{ ...v({ "--w": 62, "--rm": 3.64 }), fontSize: "14.6vw" }}>websites.<i className="strike" aria-hidden="true" /></span>
        <span className="l yes fit" style={v({ "--w": 125, "--r": 10.07, "--rm": 5.25 })}>Building what</span>
        <span className="l yes fit" style={v({ "--w": 125, "--r": 8.71, "--rm": 4.47 })}>comes next.</span>
      </h2>
      <div className="story">
        <Portrait className="me" />
        <Reveal as="p" mode="scrub" className="a">
          I started with websites and stores. Clients kept asking for the thing behind them: the portal, the workflow, the tool that didn&rsquo;t exist yet. So that became the work.
        </Reveal>
        <Reveal as="p" className="b">
          Today I build software systems, automation and AI products, and I still care how they look. Someone has to use them every morning.
        </Reveal>
        <Reveal as="p" className="c mute">
          I work across the whole line, from the data model to the last transition on the screen. That keeps the idea in one piece on its way to becoming a product.
        </Reveal>
      </div>
    </section>
  );
}
