"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useMotion } from "@/lib/animations";

const box = [
  { t: "Dealers", f: ["name", "location", "member"], x: 10, y: 24 },
  { t: "Vehicles", f: ["dealer", "make, model, year", "price", "status"], x: 330, y: 170 },
  { t: "Media", f: ["vehicle", "photo", "order"], x: 10, y: 400 },
  { t: "Enquiries", f: ["vehicle", "buyer", "message"], x: 650, y: 400 },
];

/** Dealer portal data model. A system drawing for a concept, drawn on scroll. */
export function DealerDiagram() {
  const ref = useRef<SVGSVGElement>(null);
  useMotion(() => {
    gsap
      .timeline({ scrollTrigger: { trigger: ref.current, start: "top 78%", end: "center 45%", scrub: 0.5 } })
      .from(".bx", { autoAlpha: 0, y: 30, stagger: 0.12, duration: 0.4 })
      .from(".ln", { strokeDashoffset: 1, stagger: 0.12, duration: 0.6, ease: "none" }, 0.2)
      .from(".st", { autoAlpha: 0, x: -14, stagger: 0.08, duration: 0.3 }, 0.6);
    gsap.fromTo(".st rect", { fillOpacity: 0 }, { keyframes: { fillOpacity: [0, 1, 1, 0] }, stagger: 0.8, duration: 1.1, repeat: -1, repeatDelay: 2.3, ease: "none", scrollTrigger: { trigger: ref.current, toggleActions: "play pause resume pause" } });
  }, ref as unknown as React.RefObject<HTMLElement>);
  return (
    <svg ref={ref} className="dia" viewBox="0 0 900 590" role="img" aria-label="Data model: each vehicle belongs to a dealer, has media, and receives enquiries. A vehicle moves from draft to listed, reserved and sold.">
      {["M250 80H400V170", "M250 456H290V330H330", "M570 290H770V400"].map((d) => <path key={d} className="ln" d={d} fill="none" stroke="#4a36ff" strokeWidth="3" pathLength={1} strokeDasharray="1" />)}
      {box.map((b) => (
        <g key={b.t} className="bx">
          <rect x={b.x} y={b.y} width="240" height={52 + b.f.length * 32} fill="#fff" stroke="#090a0d" strokeWidth="2" />
          <rect x={b.x} y={b.y} width="240" height="42" fill="#090a0d" />
          <text x={b.x + 14} y={b.y + 28} fill="#fff" fontSize="20" fontWeight="600">{b.t}</text>
          {b.f.map((f, i) => <text key={f} x={b.x + 14} y={b.y + 72 + i * 31} fontSize="19" fill="#090a0d">{f}</text>)}
        </g>
      ))}
      {["draft", "listed", "reserved", "sold"].map((s, i) => (
        <g key={s} className="st">
          <rect x={410 + i * 122} y="24" width="112" height="44" fill="#4a36ff" fillOpacity="0" />
          <rect x={410 + i * 122} y="24" width="112" height="44" fill="none" stroke="#090a0d" strokeWidth="2" style={{ fillOpacity: 0 }} />
          <text x={466 + i * 122} y="52" textAnchor="middle" fontSize="19" fill="#090a0d">{s}</text>
        </g>
      ))}
    </svg>
  );
}

/** AI intake: a free-form message becomes fields. The unmentioned one stays open. */
export function IntakeDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  useMotion(() => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 72%" } });
    gsap.utils.toArray<HTMLElement>("mark", ref.current!).forEach((m, i) => {
      const at = 0.3 + i * 0.55;
      tl.from(m, { backgroundSize: "0% 100%", duration: 0.5, ease: "snap" }, at)
        .from(`.w${i}`, { strokeDashoffset: 1, duration: 0.6, ease: "snap" }, at + 0.25)
        .from(`.r${i}`, { autoAlpha: 0, x: 40, duration: 0.7 }, at + 0.55);
    });
    tl.from(".open", { autoAlpha: 0, duration: 0.5 }, "-=0.1").fromTo(".open dd", { opacity: 0.2 }, { opacity: 1, repeat: 3, yoyo: true, duration: 0.35 });
  }, ref);
  return (
    <div className="intake" ref={ref}>
      <p className="msg">
        &ldquo;Hi, we run <mark>three clinics</mark> and booking is a mess. Patients call, someone writes it in a book. We want them to <mark>book online</mark> and get <mark>a reminder the day before</mark>. Hoping to have it <mark>before summer</mark>.&rdquo;
      </p>
      <svg viewBox="0 0 100 320" preserveAspectRatio="none" aria-hidden="true">
        {[[110, 32], [180, 90], [215, 148], [262, 206]].map(([a, b], i) => <path key={a} className={`w${i}`} d={`M0 ${a}H${56 - i * 10}V${b}H100`} fill="none" stroke="#4a36ff" strokeWidth="2" vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray="1" />)}
      </svg>
      <dl>
        <div className="r0"><dt>Organisation</dt><dd>Clinic group, 3 locations</dd></div>
        <div className="r1"><dt>Core need</dt><dd>Online appointment booking</dd></div>
        <div className="r2"><dt>Automation</dt><dd>Reminder, 24 hours before</dd></div>
        <div className="r3"><dt>Deadline</dt><dd>Before summer</dd></div>
        <div className="open"><dt>Calendar in use</dt><dd>Not mentioned. Ask the client.</dd></div>
      </dl>
    </div>
  );
}
