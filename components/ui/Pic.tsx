/** AVIF/WebP pair generated at two widths; see README for the image script. */
export function Pic({ img, alt, w = 1440, h = 900, sizes = "100vw", eager = false }: { img: string; alt: string; w?: number; h?: number; sizes?: string; eager?: boolean }) {
  const widths = w < 1000 ? [390, 780] : [720, 1440];
  const set = (ext: string) => widths.map((x) => `/img/${img}-${x}.${ext} ${x}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img src={`/img/${img}-${widths[1]}.webp`} srcSet={set("webp")} sizes={sizes} width={w} height={h} alt={alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding="async" />
    </picture>
  );
}
