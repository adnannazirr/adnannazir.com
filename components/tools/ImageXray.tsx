"use client";

import { useRef, useState } from "react";
import { readDetail } from "@/lib/tools/spectrum";
import { Drop } from "./Drop";

type Result = { w: number; h: number; ratio: number; curve: number[] };
const SAMPLE = "/img/temper-hero-1440.webp";

export function ImageXray() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [res, setRes] = useState<Result | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function read(src: Blob, shrink = 1) {
    setBusy(true); setMsg(""); setRes(null);
    try {
      const bmp = await createImageBitmap(src);
      const { width: w, height: h } = bmp;
      if (w * h > 60e6) throw new Error("big");
      const c = canvas.current!, x = c.getContext("2d", { willReadFrequently: true })!;
      c.width = w; c.height = h; x.imageSmoothingQuality = "high";
      if (shrink > 1) {
        // The "stretched" sample: made small, then enlarged back to its first size.
        const s = document.createElement("canvas"); s.width = w / shrink; s.height = h / shrink;
        const sx = s.getContext("2d")!; sx.imageSmoothingQuality = "high"; sx.drawImage(bmp, 0, 0, s.width, s.height);
        x.drawImage(s, 0, 0, w, h);
      } else x.drawImage(bmp, 0, 0);
      bmp.close();
      await new Promise((r) => setTimeout(r, 30));
      const d = x.getImageData(0, 0, w, h).data, g = new Float32Array(w * h);
      for (let i = 0; i < g.length; i++) g[i] = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2];
      const r = readDetail(g, w, h);
      if (r) setRes({ w, h, ...r });
      else setMsg(w < 256 || h < 256 ? "That image is under 256 pixels on one side. It's too small to measure." : "This image is too plain to judge. Try one with more texture.");
    } catch (e) {
      setMsg(e instanceof Error && e.message === "big" ? "That image is over 60 megapixels. Try a smaller one." : "Your browser couldn't open that file. JPG, PNG and WebP work best.");
    }
    setBusy(false);
  }
  const sample = async (k: number) => { try { await read(await (await fetch(SAMPLE)).blob(), k); } catch { setMsg("The sample didn't load. Try your own image."); } };

  const near = (n: number) => Math.round(n / 10) * 10;
  const verdict = !res ? "" : res.ratio >= 0.72 ? "The detail is real" : res.ratio >= 0.5 ? "Softer than it claims" : "Probably stretched";
  return (
    <div className="tool two">
      <div className="grid gap-4 content-start">
        <Drop accept="image/*" onFile={read} label="Drop an image here, or choose one" busy={busy} />
        <div className="flex flex-wrap gap-2">
          <button className="tb" onClick={() => sample(1)}>Try a sharp one</button>
          <button className="tb" onClick={() => sample(3)}>Try a stretched one</button>
        </div>
        <canvas ref={canvas} hidden={!res} className="w-full h-auto" role="img" aria-label="The image being checked" />
      </div>
      <div className="out" aria-live="polite">
        {msg && <p className="font-semibold">{msg}</p>}
        {!res && !msg && <p className="hush">{busy ? "Measuring…" : "The result appears here: the size the file claims, and the size its detail supports."}</p>}
        {res && (
          <>
            <p className="d big">{verdict}</p>
            <dl className="nums">
              <div><dt>File says</dt><dd>{res.w} × {res.h}</dd></div>
              <div><dt>Detail supports about</dt><dd>{res.ratio >= 0.95 ? `${res.w} × ${res.h}` : `${near(res.w * res.ratio)} × ${near(res.h * res.ratio)}`}</dd></div>
            </dl>
            <div className="meter" role="img" aria-label={`About ${Math.round(res.ratio * 100)} percent of the claimed width`}><i style={{ width: `${res.ratio * 100}%` }} /></div>
            <figure>
              <svg viewBox="0 0 300 110" className="w-full" aria-hidden="true">
                <path d={`M0 110 ${res.curve.map((v, i) => `L${(i / (res.curve.length - 1)) * 300} ${106 - v * 100}`).join(" ")} L300 110Z`} fill="#4a36ff" />
              </svg>
              <figcaption className="hush flex justify-between"><span>Coarse detail</span><span>Fine detail</span></figcaption>
            </figure>
            <p className="hush">An estimate. Blur from focus or movement reads the same as stretching.</p>
          </>
        )}
      </div>
    </div>
  );
}
