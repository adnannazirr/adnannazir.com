"use client";

import { useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { gsap, SplitText } from "@/lib/gsap";
import { useMotion } from "@/lib/animations";

type Mode = "lines" | "chars" | "stretch" | "scrub";

/**
 * Text entrances, one per kind of statement, so sections don't share a move:
 *  lines   - masked lines rise (prose, leads)
 *  chars   - letters drop in from alternating sides of the mask (titles)
 *  stretch - the variable font opens from condensed to its set width (big claims)
 *  scrub   - words light up with the scroll (reading passages)
 */
export function Reveal({ as, mode = "lines", className, style, children, start = "top 86%", id }: { as?: ElementType; mode?: Mode; className?: string; style?: CSSProperties; children: ReactNode; start?: string; id?: string }) {
  const Tag = as ?? "div";
  const ref = useRef<HTMLElement>(null);

  useMotion(() => {
    const el = ref.current!;
    const scrollTrigger = { trigger: el, start };
    if (mode === "stretch") {
      const to = getComputedStyle(el).fontStretch;
      gsap.fromTo(el, { fontStretch: "62%", clipPath: "inset(0% 100% 0% 0%)" }, { fontStretch: to, clipPath: "inset(-5% -5% -5% 0%)", duration: 1.5, clearProps: "fontStretch,clipPath", scrollTrigger });
      return;
    }
    const split = SplitText.create(el, {
      type: mode === "chars" ? "words,chars" : mode === "scrub" ? "words" : "lines",
      mask: mode === "lines" ? "lines" : mode === "chars" ? "words" : undefined,
      autoSplit: true,
      // Lines and words still read normally. Letters don't: headings may carry a label, spans may
      // not, so split spans are hidden and their parent heading is labelled in the markup.
      aria: mode !== "chars" ? "none" : /^H\d$/.test(el.tagName) ? "auto" : "hidden",
      onSplit: (s) =>
        mode === "scrub"
          ? gsap.from(s.words, { opacity: 0.4, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.4 } })
          : mode === "chars"
            ? gsap.from(s.chars, { yPercent: (i) => (i % 2 ? 110 : -110), stagger: 0.028, duration: 1.05, scrollTrigger })
            : gsap.from(s.lines, { yPercent: 105, stagger: 0.075, duration: 1.05, scrollTrigger }),
    });
    return () => split.revert();
  }, ref, [mode]);

  return <Tag ref={ref} className={className} style={style} id={id}>{children}</Tag>;
}

/** Clip reveal for media. `from` picks the edge the picture opens from. */
export function Clip({ children, className, from = "bottom", style }: { children: ReactNode; className?: string; from?: "bottom" | "left" | "right" | "centre"; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  useMotion(() => {
    const hid = { bottom: "inset(100% 0% 0% 0%)", left: "inset(0% 100% 0% 0%)", right: "inset(0% 0% 0% 100%)", centre: "inset(48% 0% 48% 0%)" }[from];
    const el = ref.current!;
    const img = el.querySelector("img");
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 82%" } });
    tl.fromTo(el.firstElementChild, { clipPath: hid }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "snap", clearProps: "clipPath" });
    if (img) tl.from(img, { scale: 1.22, duration: 1.7, clearProps: "transform" }, 0);
  }, ref, [from]);
  return <div ref={ref} className={className} style={style}>{children}</div>;
}
