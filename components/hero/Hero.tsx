"use client";

import { useRef } from "react";
import { gsap, SplitText } from "@/lib/gsap";
import { intro, useMotion } from "@/lib/animations";
import { TLink } from "@/components/transitions/Shell";
import { Magnetic } from "@/components/ui/Magnetic";
import { SystemField } from "./SystemField";

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useMotion(({ desktop }) => {
    let live = true;
    const splits: SplitText[] = [];
    const first = !document.documentElement.classList.contains("seen");
    const viaLink = intro.done;
    // A repeat full page load shows the hero at rest: no flash, no waiting.
    if (first || viaLink) {
      const split = SplitText.create(".last", { type: "chars", mask: "chars", aria: "none" });
      const say = SplitText.create(".say p:first-child", { type: "lines", mask: "lines", aria: "none" });
      splits.push(split, say);
      const tl = gsap
        .timeline({ paused: true, onComplete: () => split.revert() })
        .from(split.chars, { yPercent: 104, stagger: { each: 0.07, from: "end" }, duration: 1.15 }, 0.1)
        .from(say.lines, { yPercent: 105, stagger: 0.08, duration: 1 }, 0.4)
        .from(".say .sup", { autoAlpha: 0, x: -24, duration: 0.8 }, 0.75)
        .from(".acts > *", { clipPath: "inset(0% 100% 0% 0%)", stagger: 0.12, duration: 0.8, ease: "snap", clearProps: "clipPath" }, 0.7)
        .from(".field .n", { autoAlpha: 0, stagger: { each: 0.05, from: "random" }, duration: 0.5 }, 0.7)
        .from(".field .wire", { strokeOpacity: 0, stagger: 0.05, duration: 0.6 }, 0.95)
        .from(".field .core", { clipPath: "inset(50% 50% 50% 50%)", duration: 0.7, ease: "snap", clearProps: "clipPath" }, 0.8);
      intro.ready.then(() => { if (live) tl.delay(viaLink ? 0.35 : 0).play(0); });
    }
    // Leaving the hero: the two words slide apart like doors.
    const st = { trigger: ref.current, start: "top top", end: "bottom 20%", scrub: true } as const;
    gsap.to(".first", { xPercent: desktop ? -14 : -8, ease: "none", scrollTrigger: st });
    gsap.to(".last", { xPercent: desktop ? 20 : 12, ease: "none", scrollTrigger: st });
    // The portrait stays behind a little longer than the words, which gives the scene depth.
    gsap.to(".ghost-me img", { yPercent: 14, ease: "none", scrollTrigger: st });
    return () => { live = false; splits.forEach((x) => x.revert()); };
  }, ref);

  return (
    <section className="hero" ref={ref} aria-label="Introduction">
      <div className="ghost-me" aria-hidden="true"><picture>
        <source type="image/avif" srcSet="/img/hero-portrait.avif" />
        <img src="/img/hero-portrait.webp" alt="" width={1376} height={768} />
      </picture></div>
      <h1 className="contents">
        <span className="d fit first">ADNAN</span>
        <span className="sr-only"> Nazir</span>
      </h1>
      <div className="row">
        <span className="d last" aria-hidden="true">NAZIR</span>
        <div className="say">
          <p>I turn complex ideas into intelligent digital systems.</p>
          <p className="sup mute">Technology. Engineering. AI. Digital Products.</p>
          <div className="acts">
            <Magnetic><TLink href="/work/" label="Work" className="btn">See the work</TLink></Magnetic>
            <Magnetic><TLink href="/contact/" label="Contact" className="btn ghost">Start a project</TLink></Magnetic>
          </div>
        </div>
      </div>
      <SystemField />
    </section>
  );
}
