import type { CSSProperties } from "react";
import type { Shot } from "@/data/projects";
import { dims, Pic } from "@/components/ui/Pic";

/** A browser window or a phone, chosen by the picture's shape and always showing the whole picture. */
export function Frame({ shot, sizes, eager }: { shot: Shot; sizes?: string; eager?: boolean }) {
  const [w, h] = dims(shot.img);
  return (
    <div className={h > w ? "fr phone" : "fr"} style={{ "--ar": w / h } as CSSProperties}>
      {h <= w && <div className="chrome" aria-hidden="true"><i /><i /><i /></div>}
      <Pic img={shot.img} alt={shot.alt} sizes={sizes} eager={eager} />
    </div>
  );
}

/** Frames side by side at one shared height: each takes width in proportion to its shape. */
export function FrameSet({ shots, sizes, eager }: { shots: Shot[]; sizes?: string; eager?: boolean }) {
  const wide = shots.some((s) => dims(s.img)[0] > dims(s.img)[1]);
  return (
    <div className="set" data-mix={wide && shots.length > 1 ? "" : undefined} data-phones={wide ? undefined : ""}>
      {shots.map((s) => <Frame key={s.img} shot={s} eager={eager} sizes={dims(s.img)[1] > dims(s.img)[0] ? "(max-width: 699px) 40vw, 18vw" : sizes} />)}
    </div>
  );
}
