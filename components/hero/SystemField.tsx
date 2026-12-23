"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useMotion } from "@/lib/animations";

type N = { t: string; x: number; y: number; m?: boolean };
/** Loose ideas on the left, one core, an ordered system on the right. Coordinates are fractions. */
const IN: N[] = [
  { t: "A spreadsheet", x: 0.13, y: 0.2, m: true },
  { t: "A hunch", x: 0.27, y: 0.36 },
  { t: "Five tools", x: 0.1, y: 0.56 },
  { t: "A sketch", x: 0.31, y: 0.68, m: true },
  { t: "A deadline", x: 0.17, y: 0.86, m: true },
];
const OUT: N[] = [
  { t: "Interfaces", x: 0.8, y: 0.16 },
  { t: "Data", x: 0.8, y: 0.33, m: true },
  { t: "Automation", x: 0.8, y: 0.5 },
  { t: "AI", x: 0.8, y: 0.67, m: true },
  { t: "Products", x: 0.8, y: 0.84, m: true },
];
const all = [...IN, ...OUT];

/** An orthogonal route with chamfered corners, the way a circuit board is drawn. */
function route(x1: number, y1: number, x2: number, y2: number, lane: number) {
  const dy = y2 - y1;
  const c = Math.min(14, Math.abs(dy) / 2);
  const s = Math.sign(dy);
  const l = Math.min(Math.max(lane, Math.min(x1, x2) + c), Math.max(x1, x2) - c);
  if (Math.abs(dy) < 1) return `M${x1} ${y1}H${x2}`;
  return `M${x1} ${y1}H${l - c}L${l} ${y1 + s * c}V${y2 - s * c}L${l + c} ${y2}H${x2}`;
}

export function SystemField() {
  const ref = useRef<HTMLDivElement>(null);

  useMotion(({ fine }) => {
    const el = ref.current!;
    const nodes = gsap.utils.toArray<HTMLElement>(".n", el);
    const core = el.querySelector<HTMLElement>(".core")!;
    const wires = gsap.utils.toArray<SVGPathElement>(".wire", el);
    const pulses = gsap.utils.toArray<SVGPathElement>(".pulse", el);
    const p = [...nodes, core].map(() => ({ bx: 0, by: 0, dx: 0, dy: 0, x: 0, y: 0 }));
    const C = p.length - 1;
    const mouse = { x: 0, y: 0 };
    let W = 0, half = 38, awake = 2, drag = -1, visible = true;

    const layout = () => {
      W = el.clientWidth;
      const H = el.clientHeight;
      half = core.offsetWidth / 2;
      const narrow = W < 700;
      all.forEach((n, i) => {
        const inn = i < IN.length;
        p[i].bx = narrow ? (inn ? W * (0.28 + (i % 2) * 0.05) : W * 0.7) : inn && W < 1024 ? W * (0.13 + n.x * 0.55) : n.x * W;
        p[i].by = n.y * H;
      });
      p[C].bx = W * (narrow ? 0.5 : 0.545);
      p[C].by = H * 0.5;
      awake = 2;
    };

    const tick = () => {
      if (!visible || awake <= 0) return;
      let moving = 0;
      p.forEach((n, i) => {
        // Loose ideas drift with the pointer; the ordered side barely moves.
        const k = i === C ? 8 : i < IN.length ? 16 + i * 7 : 3;
        const tx = n.bx + n.dx + mouse.x * k;
        const ty = n.by + n.dy + mouse.y * k * 0.5;
        const e = n.x === 0 && n.y === 0 ? 1 : drag === i ? 0.6 : 0.09;
        n.x += (tx - n.x) * e;
        n.y += (ty - n.y) * e;
        moving = Math.max(moving, Math.abs(tx - n.x), Math.abs(ty - n.y));
      });
      const c = p[C];
      nodes.forEach((d, i) => {
        d.style.transform = `translate(${p[i].x}px, ${p[i].y}px) translate(${i < IN.length ? "calc(-100% + 5px)" : "-5px"}, -50%)`;
        const inn = i < IN.length;
        const j = inn ? i : i - IN.length;
        const off = (j - 2) * (half / 3.4);
        const path = inn
          ? route(p[i].x + 7, p[i].y, c.x - half, c.y + off, c.x - half - 26 - Math.abs(j - 2) * 15)
          : route(c.x + half, c.y + off, p[i].x - 7, p[i].y, c.x + half + 58 - Math.abs(j - 2) * 15);
        wires[i].setAttribute("d", path);
        pulses[i].setAttribute("d", path);
      });
      core.style.transform = `translate(${c.x - half}px, ${c.y - half}px)`;
      awake = moving > 0.08 || drag >= 0 ? 2 : awake - 1;
    };

    layout();
    tick();
    gsap.ticker.add(tick);
    const ro = new ResizeObserver(layout);
    ro.observe(el);

    const flow = gsap.timeline({ repeat: -1, paused: true });
    pulses.slice(0, IN.length).forEach((q, i) => flow.fromTo(q, { strokeDashoffset: 0.09 }, { strokeDashoffset: -1, duration: 1.5, ease: "power1.in" }, i * 0.33));
    pulses.slice(IN.length).forEach((q, i) => flow.fromTo(q, { strokeDashoffset: 0.09 }, { strokeDashoffset: -1, duration: 1.2, ease: "power2.out" }, 1.75 + i * 0.12));
    flow.fromTo(core.firstElementChild, { scale: 1 }, { scale: 1.22, duration: 0.2, yoyo: true, repeat: 1 }, 1.55);

    const st = ScrollTrigger.create({
      trigger: el, start: "top bottom", end: "bottom top",
      onToggle: (s) => { visible = s.isActive; if (visible) { awake = 2; flow.play(); } else flow.pause(); },
    });
    if (st.isActive) flow.play();

    const off: (() => void)[] = [];
    if (fine) {
      const move = (e: PointerEvent) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; awake = 2; };
      addEventListener("pointermove", move, { passive: true });
      off.push(() => removeEventListener("pointermove", move));
    }
    [...nodes, core].forEach((d, i) => {
      let sx = 0, sy = 0, ox = 0, oy = 0;
      const down = (e: PointerEvent) => { drag = i; sx = e.clientX; sy = e.clientY; ox = p[i].dx; oy = p[i].dy; d.setPointerCapture(e.pointerId); awake = 2; };
      const mv = (e: PointerEvent) => { if (drag !== i) return; p[i].dx = ox + e.clientX - sx; p[i].dy = oy + e.clientY - sy; awake = 2; };
      const up = () => { if (drag !== i) return; drag = -1; gsap.to(p[i], { dx: p[i].dx * 0.35, dy: p[i].dy * 0.35, duration: 1.2, ease: "elastic.out(1,0.45)", onUpdate: () => { awake = 2; } }); };
      d.addEventListener("pointerdown", down); d.addEventListener("pointermove", mv); d.addEventListener("pointerup", up); d.addEventListener("pointercancel", up);
      off.push(() => { d.removeEventListener("pointerdown", down); d.removeEventListener("pointermove", mv); d.removeEventListener("pointerup", up); d.removeEventListener("pointercancel", up); });
    });

    return () => { gsap.ticker.remove(tick); ro.disconnect(); off.forEach((f) => f()); };
  }, ref);

  return (
    <div className="field" ref={ref} aria-hidden="true">
      <svg>
        {all.map((n) => <path key={n.t} className={`wire ${n.m ? "max-sm:hidden" : ""}`} fill="none" stroke="#3a3d49" strokeWidth="1.5" />)}
        {all.map((n) => <path key={n.t} className={`pulse ${n.m ? "max-sm:hidden" : ""}`} fill="none" stroke="#9a8fff" strokeWidth="2.5" pathLength={1} strokeDasharray="0.08 2" strokeDashoffset="0.09" />)}
      </svg>
      {all.map((n, i) => <span key={n.t} data-cursor="Drag" className={`n ${i < IN.length ? "in" : "out"} ${n.m ? "max-sm:hidden" : ""}`} style={{ transform: `translate(${n.x * 100}vw, ${n.y * 200}px)` }}>{n.t}</span>)}
      <div className="core" data-cursor="Drag" style={{ transform: "translate(52vw, 70px)" }}><span className="d">AN</span></div>
    </div>
  );
}
