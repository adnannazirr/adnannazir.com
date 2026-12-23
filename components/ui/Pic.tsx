import sizesOf from "@/data/images.json";

export const dims = (img: string) => (sizesOf as unknown as Record<string, [number, number]>)[img];

/** AVIF/WebP pair at two widths. Its real width and height come from data/images.json, so the box always fits the picture. */
export function Pic({ img, alt, sizes = "100vw", eager = false }: { img: string; alt: string; sizes?: string; eager?: boolean }) {
  const [w, h] = dims(img);
  const widths = w < 1000 ? [390, 780] : [720, 1440];
  const set = (ext: string) => widths.map((x) => `/img/${img}-${x}.${ext} ${x}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img src={`/img/${img}-${widths[1]}.webp`} srcSet={set("webp")} sizes={sizes} width={w} height={h} alt={alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding="async" />
    </picture>
  );
}
