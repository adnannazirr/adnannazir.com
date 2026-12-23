import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { Clip, Reveal } from "@/components/animations/Reveal";
import { DealerDiagram, IntakeDiagram } from "@/components/projects/Diagrams";
import { ImageXray } from "@/components/tools/ImageXray";
import { SheetDoctor } from "@/components/tools/SheetDoctor";
import { TaskCost } from "@/components/tools/TaskCost";
import { TLink } from "@/components/transitions/Shell";
import { Frame, FrameSet } from "@/components/projects/Frame";
import { dims } from "@/components/ui/Pic";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";

const TOOLS: Record<string, React.ComponentType> = { "image-xray": ImageXray, "sheet-doctor": SheetDoctor, "task-cost": TaskCost };

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  const url = `/work/${p.slug}/`;
  const title = p.status === "Concept" ? `${p.name} (concept)` : p.name;
  return { title, description: p.summary, alternates: { canonical: url }, openGraph: { type: "article", title: `${title} | ${site.name}`, description: p.summary, url, images: ["/og.png"] } };
}

export default async function Case({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const Tool = TOOLS[p.slug];
  const phones = p.shots.length > 0 && p.shots.every((s) => dims(s.img)[1] > dims(s.img)[0]);
  // Multi-line titles are capped so the summary still shows in the first view.
  const r = p.lines.length > 1 ? Math.max(p.r, p.lines.length * 2.05) : p.r;
  const ld = { "@context": "https://schema.org", "@type": "CreativeWork", name: p.name, description: p.summary, url: `${site.url}/work/${p.slug}/`, creator: { "@type": "Person", name: site.name, url: site.url }, creativeWorkStatus: p.status };
  return (
    <article className="case page">
      <div className="wrap">
        <h1 aria-label={p.name} className="d ph m62 nw" style={{ "--w": p.wdth, "--r": r, "--rm": p.r62 } as CSSProperties}>
          {p.lines.map((l, i) => <Reveal as="span" mode="chars" className="block" key={l} start={`top ${120 + i}%`}>{l}</Reveal>)}
        </h1>
        <div className="hd">
          <Reveal as="p" className="lead">{p.summary}</Reveal>
          <dl>
            <div><dt className="mute">Status</dt><dd className="tag" data-s={p.status}>{p.status}</dd></div>
            <div><dt className="mute">Type</dt><dd>{p.kind}</dd></div>
            {p.year && <div><dt className="mute">Year</dt><dd>{p.year}</dd></div>}
            {p.stack && <div><dt className="mute">Built with</dt><dd>{p.stack.join(", ")}</dd></div>}
            {p.link && <div><dt className="mute">Link</dt><dd><a className="ul" href={p.link.href} rel="noopener">{p.link.label}</a></dd></div>}
          </dl>
        </div>
      </div>
      {Tool && <section className="bed" aria-label={`Use ${p.name}`} style={{ "--tone": p.tone } as CSSProperties}><Tool /></section>}
      {!Tool && p.cover.length > 0 && <Clip className="cover" from="centre"><div className="bed" style={{ "--tone": p.tone } as CSSProperties}><FrameSet shots={p.cover} eager sizes="(max-width: 699px) 92vw, 72vw" /></div></Clip>}
      {p.visual === "dealer" && <div className="bg-paper text-ink px-[6vw] py-[7vw]"><DealerDiagram /></div>}
      {p.visual === "intake" && <div className="bg-ink-2 px-[var(--g)] py-[8vw]"><IntakeDiagram /></div>}
      {p.blocks.map((b, i) => (
        <div key={b.title}>
          <section className="blk wrap">
            <Reveal as="h2" mode={i % 2 ? "chars" : "lines"} className="d">{b.title}</Reveal>
            <div>{b.body.map((t) => <Reveal as="p" key={t}>{t}</Reveal>)}</div>
          </section>
          {phones && i === 0 && <div className="bed mb-[4vw]" style={{ "--tone": p.tone } as CSSProperties}><FrameSet shots={p.shots} /></div>}
          {!phones && p.shots.filter((_, k) => (i === p.blocks.length - 1 ? k >= i : k === i)).map((s) => {
            const n = p.shots.indexOf(s);
            return (
              <figure key={s.img} className={`f${n % 3} mb-[4vw]`}>
                <Clip from={(["bottom", "left", "right"] as const)[n % 3]}><Frame shot={s} sizes="(max-width: 1023px) 96vw, 80vw" /></Clip>
                {s.caption && <figcaption>{s.caption}</figcaption>}
              </figure>
            );
          })}
        </div>
      ))}
      <p className="wrap mute pb-[8vw] max-w-[44em]">{p.note}</p>
      <TLink className="next" href={`/work/${next.slug}/`} label={next.name} data-cursor="Next project">
        <span className="block mb-4">Next project</span>
        <Reveal as="span" mode="stretch" className="d ph m62 nw block" style={{ "--w": next.lines.length > 1 ? 62 : next.wdth, "--r": next.lines.length > 1 ? next.name.length * 0.47 : next.r, "--rm": next.name.length * 0.47 } as CSSProperties}>{next.name}</Reveal>
      </TLink>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </article>
  );
}
