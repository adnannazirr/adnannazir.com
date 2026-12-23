"use client";

import { useRef, type CSSProperties } from "react";
import { getProject, type Project } from "@/data/projects";
import { gsap } from "@/lib/gsap";
import { useMotion } from "@/lib/animations";
import { TLink } from "@/components/transitions/Shell";
import { Reveal } from "@/components/animations/Reveal";
import { DealerDiagram, IntakeDiagram } from "@/components/projects/Diagrams";
import { Pic } from "@/components/ui/Pic";
import { Magnetic } from "@/components/ui/Magnetic";

const v = (w: number, r?: number) => ({ "--w": w, ...(r ? { "--r": r } : {}) }) as CSSProperties;
const get = (s: string) => getProject(s) as Project;

function Meta({ p, cta = true }: { p: Project; cta?: boolean }) {
  return (
    <div className="meta">
      <span className="tag" data-s={p.status}>{p.status}</span>
      <span>{p.kind}</span>
      {cta && <span className="ul">Read the case study</span>}
    </div>
  );
}
const link = (p: Project) => ({ href: `/work/${p.slug}/`, label: p.name, "data-cursor": "Open case study" });

export function SelectedWork() {
  const ref = useRef<HTMLElement>(null);
  const [crm, dealer, intake, hires, spec] = ["scalien-crm", "vehicle-dealer-portal", "ai-client-intake", "hires-finder", "speclock"].map(get);

  useMotion(({ desktop }) => {
    const st = { trigger: ".workhead", start: "top bottom", end: "bottom top", scrub: 0.4 };
    gsap.fromTo(".x1", { xPercent: 12 }, { xPercent: -42, ease: "none", scrollTrigger: st });
    gsap.fromTo(".x2", { xPercent: 42 }, { xPercent: -6, ease: "none", scrollTrigger: st });

    // 1. The CRM opens from a window to the whole viewport, then the phone arrives.
    gsap
      .timeline({ scrollTrigger: { trigger: ".p1 .stage", start: "top 95%", end: "bottom 65%", scrub: 0.4 } })
      .fromTo(".p1 .big", { clipPath: desktop ? "inset(24% 30% 24% 30%)" : "inset(16% 14% 16% 14%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", duration: 1 }, 0)
      .fromTo(".p1 .big img", { scale: 1.3 }, { scale: 1, ease: "none", duration: 1 }, 0)
      .fromTo(".p1 .phone", { yPercent: 130 }, { yPercent: 0, ease: "power2.out", duration: 0.7 }, 0.45);

    // 2. Condensed title lines slide against each other.
    gsap.utils.toArray<HTMLElement>(".p2 h3 span").forEach((el, i) =>
      gsap.from(el, { yPercent: 60 + i * 55, ease: "none", scrollTrigger: { trigger: ".p2", start: "top bottom", end: "top 10%", scrub: 0.3 } }));

    // 4. The picture passes between the two words, which drift apart in depth.
    const s4 = { trigger: ".p4", start: "top bottom", end: "bottom top", scrub: 0.4 };
    gsap.fromTo(".p4 .w1", { xPercent: -14 }, { xPercent: 9, ease: "none", scrollTrigger: s4 });
    gsap.fromTo(".p4 .w2", { xPercent: 14 }, { xPercent: -7, ease: "none", scrollTrigger: s4 });
    gsap.fromTo(".p4 .shot img", { yPercent: -7, scale: 1.16 }, { yPercent: 7, ease: "none", scrollTrigger: s4 });

    // 5. Two screens of the same product swap by wipe.
    gsap.fromTo(".p5 .over", { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: ".p5 .shot", start: "top 45%", end: "top 5%", scrub: 0.4 } });
    gsap.from(".p5 .steps span", { fontStretch: "125%", opacity: 0.25, stagger: 0.3, ease: "none", scrollTrigger: { trigger: ".p5 .steps", start: "top 85%", end: "top 30%", scrub: 0.4 } });
  }, ref);

  return (
    <section ref={ref} id="work">
      <h2 className="workhead d">
        <span className="x1 block">Selected</span>
        <span className="x2 block">work</span>
      </h2>

      <TLink {...link(crm)} className="pj p1">
        <div className="stage">
          <div className="big shot"><Pic img="crm-dashboard" alt={crm.cover!.alt} /></div>
          <div className="phone"><Pic img="crm-mobile" alt="The same workspace on a phone, with attendance check-in" w={780} h={1688} sizes="(max-width: 700px) 40vw, 17vw" /></div>
        </div>
        <div className="wrap">
          <Reveal as="h3" mode="chars" className="d fit mt-[5vw]" style={v(125, 8.7)}>Scalien CRM</Reveal>
          <div className="cap"><Reveal as="p" className="lead">{crm.summary}</Reveal><Meta p={crm} /></div>
        </div>
      </TLink>

      <TLink {...link(dealer)} className="pj p2">
        <h3 className="d nw" style={v(62)}><span className="block">Vehicle</span><span className="block">Dealer</span><span className="block">Portal</span></h3>
        <div className="side">
          <DealerDiagram />
          <div className="grid gap-4"><p className="lead">{dealer.line}</p><Meta p={dealer} /></div>
        </div>
      </TLink>

      <TLink {...link(intake)} className="pj p3">
        <div className="top">
          <Reveal as="h3" mode="chars" className="d nw" start="top 80%"><span className="block">AI client</span><span className="block">intake</span></Reveal>
          <div className="grid gap-5"><p className="lead">{intake.line}</p><Meta p={intake} /></div>
        </div>
        <IntakeDiagram />
      </TLink>

      <TLink {...link(hires)} className="pj p4">
        <h3 className="sr-only">HiRes Finder Pro</h3>
        <div className="wrap d nw wd w1" aria-hidden="true">HiRes</div>
        <div className="shot crop"><Pic img="hires-library" alt={hires.cover!.alt} sizes="(max-width: 1023px) 90vw, 64vw" /></div>
        <div className="wrap d nw wd w2" aria-hidden="true">Finder</div>
        <div className="wrap foot"><p className="lead">{hires.line}</p><Meta p={hires} /></div>
      </TLink>

      <TLink {...link(spec)} className="pj p5" data-volt="">
        <div className="wrap">
          <Reveal as="h3" mode="stretch" className="d fit" style={v(125, 6.9)}>SpecLock</Reveal>
          <div className="in">
            <div className="grid gap-[3vw]">
              <p className="d steps"><span className="block">Requested.</span><span className="block">Delivered.</span><span className="block">Verified.</span></p>
              <p className="max-w-[30em]">{spec.summary}</p>
              <Meta p={spec} />
            </div>
            <div className="shot crop relative">
              <Pic img="spec-projects" alt={spec.cover!.alt} sizes="(max-width: 1023px) 100vw, 58vw" />
              <div className="over absolute inset-0"><Pic img="spec-project" alt={spec.shots[0].alt} sizes="(max-width: 1023px) 100vw, 58vw" /></div>
            </div>
          </div>
        </div>
      </TLink>

      <div className="wrap py-[7vw] max-sm:py-20 flex flex-wrap items-end justify-between gap-8">
        <Reveal as="p" className="lead max-w-[24em]">Every project here is labelled for what it is: live, in development, or a concept.</Reveal>
        <Magnetic><TLink href="/work/" label="Work" className="btn">All projects</TLink></Magnetic>
      </div>
    </section>
  );
}
