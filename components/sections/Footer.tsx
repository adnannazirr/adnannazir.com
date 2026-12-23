"use client";

import { useRef } from "react";
import { nav, site } from "@/data/site";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useMotion } from "@/lib/animations";
import { TLink, useShell } from "@/components/transitions/Shell";

/** The name breathes: letters near the pointer widen and their neighbours give up the room. */
export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollTo } = useShell();

  useMotion(() => {
    const name = ref.current!.querySelector<HTMLElement>(".name")!;
    const ls = gsap.utils.toArray<HTMLElement>("i:not(.sp)", name);
    const base = parseFloat(getComputedStyle(ls[0]).fontStretch) || 100;
    const w = ls.map(() => base);
    const goal = ls.map(() => base);
    let live = false, busy = false;
    gsap.from(ls, { yPercent: 105, stagger: 0.045, duration: 1.1, scrollTrigger: { trigger: name, start: "top 98%", toggleActions: "play none none reverse" } });

    const aim = (cx: number | null) => {
      const n = ls.length;
      if (cx === null) goal.fill(base);
      else {
        const box = name.getBoundingClientRect();
        const at = ((cx - box.left) / box.width) * n;
        const g = ls.map((_, i) => Math.exp(-(((i + 0.5 - at) / 1.7) ** 2)));
        const avg = g.reduce((a, b) => a + b, 0) / n;
        // Zero-sum around the resting width, so the line never outgrows the canvas.
        const amp = Math.min((125 - base) / (1 - avg), (base - 62) / avg);
        g.forEach((k, i) => (goal[i] = base + (k - avg) * amp));
      }
      busy = true;
    };
    const tick = () => {
      if (!live || !busy) return;
      let d = 0;
      ls.forEach((l, i) => {
        w[i] += (goal[i] - w[i]) * 0.12;
        d = Math.max(d, Math.abs(goal[i] - w[i]));
        l.style.fontStretch = w[i].toFixed(1) + "%";
      });
      busy = d > 0.15;
    };
    const move = (e: PointerEvent) => aim(e.clientX);
    const leave = () => aim(null);
    const el = ref.current!;
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    gsap.ticker.add(tick);
    ScrollTrigger.create({ trigger: name, start: "top bottom", end: "bottom top", onToggle: (s) => (live = s.isActive) });
    return () => {
      gsap.ticker.remove(tick);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      ls.forEach((l) => (l.style.fontStretch = ""));
    };
  }, ref);

  return (
    <footer className="ft" ref={ref} data-volt="">
      <div className="top">
        <nav aria-label="Footer">
          <ul>{nav.map((n) => <li key={n.href}><TLink className="ul" href={n.href} label={n.label}>{n.label}</TLink></li>)}</ul>
        </nav>
        <a className="ul self-start" href={`mailto:${site.email}`}>{site.email}</a>
        <p>&copy; {new Date().getFullYear()} {site.name}</p>
        <button className="ul self-start" onClick={() => scrollTo(0)}>Back to top</button>
      </div>
      <div className="name d" aria-hidden="true">
        {[..."ADNAN NAZIR"].map((c, i) => <i key={i} className={c === " " ? "sp" : undefined}>{c}</i>)}
      </div>
    </footer>
  );
}
