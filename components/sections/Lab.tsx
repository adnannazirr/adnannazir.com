"use client";

import { useRef } from "react";
import { lab } from "@/data/content";
import { gsap } from "@/lib/gsap";
import { useMotion } from "@/lib/animations";
import { Reveal } from "@/components/animations/Reveal";
import { Pic } from "@/components/ui/Pic";

export function Lab() {
  const ref = useRef<HTMLElement>(null);

  useMotion(({ desktop, fine }) => {
    gsap.utils.toArray<HTMLElement>(".row h3").forEach((h, i) =>
      gsap.from(h, { xPercent: i % 2 ? 22 : -16, ease: "none", scrollTrigger: { trigger: h, start: "top bottom", end: "top 55%", scrub: 0.4 } }));
    if (!desktop || !fine) return;

    // Each preview wipes in over the last one, from the side the pointer came from.
    const peek = ref.current!.querySelector<HTMLElement>(".peek")!;
    const items = gsap.utils.toArray<HTMLElement>(".peek > *");
    const rows = gsap.utils.toArray<HTMLElement>(".row");
    const x = gsap.quickTo(peek, "x", { duration: 0.7, ease: "power3" });
    const y = gsap.quickTo(peek, "y", { duration: 0.7, ease: "power3" });
    const rot = gsap.quickTo(peek, "rotation", { duration: 0.9, ease: "power3" });
    let last = -1, z = 1, px = 0;
    const move = (e: PointerEvent) => {
      x(Math.min(e.clientX + 30, innerWidth - peek.offsetWidth - 20));
      y(e.clientY - peek.offsetHeight * 0.75);
      rot(gsap.utils.clamp(-7, 7, (e.clientX - px) * 0.35));
      px = e.clientX;
    };
    const enters = rows.map((_, i) => () => {
      const down = i > last;
      gsap.set(items[i], { zIndex: ++z });
      gsap.fromTo(items[i], { clipPath: down ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.65, ease: "snap", overwrite: true });
      last = i;
    });
    const list = ref.current!.querySelector(".rows")!;
    const show = () => gsap.to(peek, { autoAlpha: 1, scale: 1, duration: 0.35, overwrite: "auto" });
    const hide = () => { last = -1; gsap.to(peek, { autoAlpha: 0, scale: 0.85, duration: 0.3, overwrite: "auto" }); };
    rows.forEach((r, i) => r.addEventListener("pointerenter", enters[i]));
    list.addEventListener("pointermove", move as EventListener);
    list.addEventListener("pointerenter", show);
    list.addEventListener("pointerleave", hide);
    return () => {
      rows.forEach((r, i) => r.removeEventListener("pointerenter", enters[i]));
      list.removeEventListener("pointermove", move as EventListener);
      list.removeEventListener("pointerenter", show);
      list.removeEventListener("pointerleave", hide);
    };
  }, ref);

  return (
    <section className="lab" ref={ref} id="lab">
      <div className="top wrap">
        <Reveal as="h2" mode="stretch" className="d nw">The lab</Reveal>
        <Reveal as="p">Prototypes, techniques and half-answers. Nothing here is a finished product, and that&rsquo;s the point of the room.</Reveal>
      </div>
      <div className="rows">
        {lab.map((l) => (
          <article className="row" key={l.name}>
            <h3 className="d">{l.name}</h3>
            <div>
              <p className="tag mb-2">{l.state}</p>
              <p className="mute">{l.what}</p>
              {l.img && <div className="inl shot"><Pic img={l.img} alt={`${l.name} screen`} sizes="100vw" /></div>}
            </div>
          </article>
        ))}
      </div>
      <div className="peek" aria-hidden="true">
        {lab.map((l) => l.img ? <div className="shot" key={l.name}><Pic img={l.img} alt="" sizes="27vw" /></div> : <div className="gl d" key={l.name}>{l.glyph}</div>)}
      </div>
    </section>
  );
}
