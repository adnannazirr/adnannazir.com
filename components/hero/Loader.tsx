"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { intro } from "@/lib/animations";

/**
 * First visit of a session only. ADNAN is set exactly where the hero sets it, so when the
 * curtain leaves, the word stays. Progress follows fonts and page load, capped at 2.5s.
 */
export function Loader() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = ref.current!;
    const root = document.documentElement;
    if (intro.done || root.classList.contains("seen") || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.display = "none";
      intro.finish();
      return;
    }
    root.style.overflow = "hidden";
    el.style.animation = "none";
    const num = el.querySelector(".num")!;
    const state = { v: 0 };
    const draw = () => {
      num.textContent = String(Math.round(state.v));
      gsap.set(".fillname", { clipPath: `inset(0% ${100 - state.v}% 0% 0%)` });
    };
    const creep = gsap.to(state, { v: 72, duration: 1.1, ease: "power1.out", onUpdate: draw });
    const loaded = new Promise<void>((r) => (document.readyState === "complete" ? r() : addEventListener("load", () => r(), { once: true })));
    const cap = new Promise<void>((r) => setTimeout(r, 2500));
    let live = true;
    Promise.race([Promise.all([document.fonts.ready, loaded]), cap]).then(() => {
      if (!live) return;
      creep.kill();
      gsap
        .timeline()
        .to(state, { v: 100, duration: 0.6, ease: "power2.inOut", onUpdate: draw })
        .to(num, { yPercent: 110, duration: 0.5, ease: "power3.in" })
        .add(() => {
          root.style.overflow = "";
          root.classList.add("seen");
          try { sessionStorage.setItem("seen", "1"); } catch {}
          intro.finish();
        })
        .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.85, ease: "snap" }, "<")
        .set(el, { display: "none" });
    });
    return () => {
      live = false;
      root.style.overflow = "";
    };
  }, { scope: ref });

  return (
    <div className="load" ref={ref} aria-hidden="true">
      <div className="d fit first">ADNAN<span className="fillname">ADNAN</span></div>
      <div className="overflow-clip"><div className="d num">0</div></div>
    </div>
  );
}
