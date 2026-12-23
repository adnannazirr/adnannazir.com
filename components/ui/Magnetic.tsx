"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { useMotion } from "@/lib/animations";

export function Magnetic({ children, pull = 0.32 }: { children: ReactNode; pull?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useMotion(({ fine }) => {
    if (!fine) return;
    const el = ref.current!;
    const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1,0.5)" });
    const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1,0.5)" });
    let box: DOMRect | null = null;
    const enter = () => (box = el.getBoundingClientRect());
    const move = (e: PointerEvent) => {
      if (!box) return;
      x((e.clientX - box.left - box.width / 2) * pull);
      y((e.clientY - box.top - box.height / 2) * pull);
    };
    const leave = () => { box = null; x(0); y(0); };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, ref);
  return <span ref={ref} className="inline-block">{children}</span>;
}
