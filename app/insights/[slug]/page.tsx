import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/animations/Reveal";
import { TLink } from "@/components/transitions/Shell";
import { articles } from "@/data/insights";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));
const get = async (p: Props["params"]) => { const { slug } = await p; return articles.find((a) => a.slug === slug); };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await get(params);
  if (!a) return {};
  const url = `/insights/${a.slug}/`;
  return { title: a.title, description: a.summary, alternates: { canonical: url }, openGraph: { type: "article", publishedTime: a.date, title: a.title, description: a.summary, url, images: ["/og.png"] } };
}

export default async function Post({ params }: Props) {
  const a = await get(params);
  if (!a) notFound();
  const person = { "@type": "Person", name: site.name, url: site.url };
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.summary, datePublished: a.date, author: person, publisher: person, image: `${site.url}/og.png`, mainEntityOfPage: `${site.url}/insights/${a.slug}/` };
  return (
    <article className="page pb-[10vw]">
      <div className="wrap mb-[7vw]"><Reveal as="h1" className="d atitle">{a.title}</Reveal></div>
      <div className="prose">
        <p className="mute"><time dateTime={a.date}>{new Date(a.date + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time></p>
        {a.body.map((s, i) => [s.h && <h2 key={`h${i}`}>{s.h}</h2>, ...s.p.map((t) => <p key={t.slice(0, 30)}>{t}</p>)])}
        <p className="mt-10"><TLink className="btn" href="/insights/" label="Insights">All insights</TLink></p>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </article>
  );
}
