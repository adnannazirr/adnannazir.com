"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { TLink, useShell } from "@/components/transitions/Shell";

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const { lock } = useShell();
  const menu = useRef<HTMLElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useGSAP(() => {
    const fast = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    tl.current = gsap
      .timeline({ paused: true })
      .set(menu.current, { visibility: "visible" })
      .fromTo(
        menu.current,
        { clipPath: "polygon(0% 0%, 52% 0%, 52% 0%, 100% 0%, 100% 0%, 0% 0%)" },
        { clipPath: "polygon(0% 100%, 52% 100%, 52% 100%, 100% 100%, 100% 0%, 0% 0%)", duration: 0.75, ease: "snap" },
      )
      .fromTo("li a", { yPercent: 105 }, { yPercent: 0, stagger: 0.07, duration: 0.8 }, 0.32)
      .fromTo(".foot > *", { autoAlpha: 0 }, { autoAlpha: 1, stagger: 0.05, duration: 0.4 }, 0.72);
    if (fast) tl.current.timeScale(100);
  }, { scope: menu });

  // "difference" keeps the header readable everywhere except on indigo, where it turns yellow.
  useEffect(() => {
    const items = [...document.querySelectorAll<HTMLElement>(".hdr > *")];
    let queued = 0;
    const check = () => {
      queued = 0;
      for (const el of items) {
        const b = el.getBoundingClientRect();
        const under = document.elementsFromPoint(b.left + b.width / 2, b.top + b.height / 2).find((n) => !n.closest(".hdr, .cur, .bar"));
        el.dataset.solid = String(!!under?.closest("[data-volt], .menu") && !under.closest(".shot"));
      }
    };
    let settle = 0;
    let last = scrollY;
    const bar = document.querySelector<HTMLElement>(".hdr")!;
    const ask = () => {
      // Out of the way while reading down, back as soon as the visitor turns around.
      const d = scrollY - last;
      if (open || scrollY < 120) bar.dataset.away = "false";
      else if (Math.abs(d) > 4) bar.dataset.away = String(d > 0);
      last = scrollY;
      queued ||= window.setTimeout(check, 90);
      clearTimeout(settle); // scrubbed sections keep moving after the scroll stops
      settle = window.setTimeout(check, 750);
    };
    const later = setTimeout(check, 1300);
    ask();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    return () => {
      clearTimeout(queued);
      clearTimeout(settle);
      clearTimeout(later);
      removeEventListener("scroll", ask);
      removeEventListener("resize", ask);
    };
  }, [path, open]);

  useEffect(() => {
    const t = tl.current;
    if (!t) return;
    const main = document.getElementById("page");
    if (open) {
      t.timeScale(t.timeScale() > 50 ? 100 : 1).play();
      lock(true);
      main?.setAttribute("inert", "");
    } else {
      t.timeScale(t.timeScale() > 50 ? 100 : 1.7).reverse();
      lock(false);
      main?.removeAttribute("inert");
    }
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !open) return;
      setOpen(false);
      btn.current?.focus();
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [open, lock]);

  return (
    <>
      <header className="hdr">
        <TLink href="/" className="brand" label="Home" onClick={() => setOpen(false)}>{site.name}</TLink>
        <button ref={btn} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
          <span className="ic" aria-hidden="true"><i /><i /></span>
        </button>
      </header>
      <nav className="menu" id="menu" ref={menu} aria-label="Main" inert={!open}>
        <ul>
          {nav.map((n) => (
            <li key={n.href}>
              <TLink className="d" href={n.href} label={n.label} aria-current={path.startsWith(n.href) ? "page" : undefined} onClick={() => setOpen(false)}>
                {n.label}
              </TLink>
            </li>
          ))}
        </ul>
        <div className="foot">
          <a className="ul" href={`mailto:${site.email}`}>{site.email}</a>
          <a className="ul" href={site.linkedin} rel="me noopener">LinkedIn</a>
          <a className="ul" href={site.github} rel="me noopener">GitHub</a>
        </div>
      </nav>
    </>
  );
}
