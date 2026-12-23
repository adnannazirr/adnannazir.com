"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useMotion } from "@/lib/animations";

/** Scroll progress, plus the cursor label that names what a click will do. */
export function Chrome() {
  const root = useRef<HTMLDivElement>(null);

  useMotion(({ fine }) => {
    gsap.to(".bar", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3, invalidateOnRefresh: true } });
    if (!fine) return;
    const cur = root.current!.querySelector<HTMLElement>(".cur")!;
    const label = cur.firstElementChild as HTMLElement;
    const x = gsap.quickTo(cur, "x", { duration: 0.45, ease: "power3" });
    const y = gsap.quickTo(cur, "y", { duration: 0.45, ease: "power3" });
    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      const t = (e.target as Element).closest?.<HTMLElement>("[data-cursor]");
      if (t) label.textContent = t.dataset.cursor!;
      cur.dataset.on = String(!!t);
    };
    const out = () => (cur.dataset.on = "false");
    addEventListener("pointermove", move, { passive: true });
    addEventListener("scroll", out, { passive: true });
    document.documentElement.addEventListener("pointerleave", out);
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("scroll", out);
      document.documentElement.removeEventListener("pointerleave", out);
    };
  }, root);

  return (
    <div ref={root} aria-hidden="true">
      <div className="bar" />
      <div className="cur"><span /></div>
    </div>
  );
}
