"use client";

import { useRef, type CSSProperties } from "react";
import { services } from "@/data/content";
import { gsap } from "@/lib/gsap";
import { useMotion } from "@/lib/animations";

const W = [125, 62, 125, 100];

/** 01: scattered signals are resolved by one core into a single line of output. */
function Signals() {
  const rows = Array.from({ length: 11 }, (_, i) => i);
  return (
    <svg viewBox="0 0 700 440" className="art" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
      {rows.map((i) => {
        const y = 20 + i * 40;
        const c = 220 + (i - 5) * 6;
        const x = 330 - Math.abs(i - 5) * 22;
        return <path key={i} className="sig" d={i === 5 ? `M0 ${y}H380` : `M0 ${y}H${x - 12}L${x} ${y + (i < 5 ? 12 : -12)}V${c + (i < 5 ? -12 : 12)}L${x + 12} ${c}H380`} fill="none" stroke="#5a5e6d" strokeWidth="2" pathLength={1} strokeDasharray="1" />;
      })}
      <rect className="core2" x="380" y="160" width="120" height="120" fill="#4a36ff" />
      <path className="res" d="M500 220H700" stroke="#9a8fff" strokeWidth="14" pathLength={1} strokeDasharray="1" />
    </svg>
  );
}
/** 02: the layers of an application, pulled apart. */
function Layers() {
  return (
    <svg viewBox="0 0 440 400" className="art" aria-hidden="true">
      {["Data", "Rules", "API", "Interface"].map((t, i) => (
        <g key={t} className="lay">
          <path d="M220 190L430 290L220 390L10 290Z" fill={i === 3 ? "#4a36ff" : "#dcdde3"} stroke="#090a0d" strokeWidth="2.5" />
          <text transform="translate(246 366) rotate(-25.46)" fontSize="24" fontWeight="600" fill={i === 3 ? "#fff" : "#090a0d"}>{t}</text>
        </g>
      ))}
    </svg>
  );
}
/** 04: parcels ride a belt; one in four is lifted out for a person. */
function Belt() {
  return (
    <svg viewBox="0 0 640 300" className="art" aria-hidden="true">
      <path d="M0 210H640" stroke="#3a3d49" strokeWidth="2" />
      <path d="M320 150V60H446" stroke="#3a3d49" strokeWidth="2" fill="none" strokeDasharray="5 6" />
      <text x="460" y="67" fill="#f5f5f5" fontSize="20" fontFamily="var(--font-sans)">A person decides</text>
      <rect x="286" y="150" width="68" height="120" fill="none" stroke="#9a8fff" strokeWidth="2" />
      {[0, 1, 2, 3].map((i) => <rect key={i} className="par" x="-50" y="186" width="48" height="48" fill={i === 3 ? "#4a36ff" : "#f5f5f5"} />)}
    </svg>
  );
}

export function Services() {
  const ref = useRef<HTMLElement>(null);
  useMotion(({ desktop }) => {
    const cards = gsap.utils.toArray<HTMLElement>(".svc");
    cards.forEach((c, i) => {
      if (i < cards.length - 1)
        gsap.fromTo(c, { scale: 1, filter: "brightness(1)" }, { scale: 0.93, filter: "brightness(0.4)", ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top top", scrub: true } });
      gsap.from(c.querySelectorAll("h3 > span"), { xPercent: (j) => (j ? 1 : -1) * (desktop ? 9 : 14), ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "top top", scrub: 0.4 } });
    });
    const at = (n: number, start = "top 45%") => ({ trigger: cards[n], start, toggleActions: "play none none reverse" });
    gsap.timeline({ scrollTrigger: at(0) })
      .from(".sig", { strokeDashoffset: 1, stagger: { each: 0.05, from: "edges" }, duration: 0.9, ease: "snap" })
      .from(".core2", { scale: 0, transformOrigin: "0% 50%", duration: 0.5 }, 0.7)
      .from(".res", { strokeDashoffset: 1, duration: 0.6, ease: "snap" }, 1.05);
    gsap.fromTo(".lay", { y: 0 }, { y: (i) => -i * 60, ease: "none", scrollTrigger: { trigger: cards[1], start: "top 60%", end: "top -5%", scrub: 0.5 } });
    gsap.fromTo(".ax", { fontStretch: "62%", fontWeight: 300 }, { fontStretch: "125%", fontWeight: 900, stagger: { each: 0.35, repeat: -1, yoyo: true }, duration: 1.4, ease: "sine.inOut", scrollTrigger: { trigger: cards[2], start: "top bottom", endTrigger: ref.current, end: "bottom bottom", toggleActions: "play pause resume pause" } });
    const belt = gsap.timeline({ repeat: -1, scrollTrigger: { trigger: cards[3], start: "top bottom", end: "bottom top", toggleActions: "play pause resume pause" } });
    gsap.utils.toArray<SVGRectElement>(".par").forEach((r, i) => {
      const t = i * 1.15;
      if (i < 3) belt.fromTo(r, { x: 0 }, { x: 700, duration: 4, ease: "none" }, t);
      else belt.fromTo(r, { x: 0, y: 0 }, { x: 346, duration: 1.98, ease: "none" }, t).to(r, { y: -150, duration: 0.7, ease: "snap" }).to(r, { x: 440, duration: 0.6 }).to(r, { opacity: 0, duration: 0.3 }).set(r, { x: 0, y: 0, opacity: 1 });
    });
  }, ref);

  return (
    <section ref={ref} id="services" aria-label="What I do">
      {services.map((s, i) => (
        <article key={s.n} className={`svc s${i + 1}`} data-volt={i === 2 ? "" : undefined}>
          <p className="num">{s.n}</p>
          {i === 0 && <Signals />}
          {i === 1 && <Layers />}
          {i === 2 && <div className="art d" aria-hidden="true"><span className="ax">a</span><span className="ax">g</span></div>}
          {i === 3 && <Belt />}
          <h3 className="d nw relative" style={{ "--w": W[i] } as CSSProperties}>{s.title.map((t) => <span className="block" key={t}>{t}</span>)}</h3>
          <div className="info relative">
            <p>{s.body}</p>
            <ul>{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </article>
      ))}
    </section>
  );
}
