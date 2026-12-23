"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ComponentProps, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type Api = { go: (href: string, label?: string) => void; scrollTo: (target: string | number) => void; lock: (on: boolean) => void };
const Ctx = createContext<Api | null>(null);
export const useShell = () => {
  const api = useContext(Ctx);
  if (!api) throw new Error("useShell must be used inside <Shell>");
  return api;
};

// The leading edge is stepped, like the routed wires in the hero.
const HID = "polygon(0% 100%, 34% 100%, 34% 100%, 68% 100%, 68% 100%, 100% 100%, 100% 100%, 0% 100%)";
const MID = "polygon(0% 46%, 34% 46%, 34% 24%, 68% 24%, 68% 62%, 100% 62%, 100% 100%, 0% 100%)";
const ALL = "polygon(0% 0%, 34% 0%, 34% 0%, 68% 0%, 68% 0%, 100% 0%, 100% 100%, 0% 100%)";
const OUTM = "polygon(0% 0%, 34% 0%, 34% 0%, 68% 0%, 68% 0%, 100% 0%, 100% 38%, 0% 62%)";
const OUT = "polygon(0% 0%, 34% 0%, 34% 0%, 68% 0%, 68% 0%, 100% 0%, 100% 0%, 0% 0%)";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Owns the only scroll controller (Lenis on GSAP's ticker) and all page transitions. */
export function Shell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const path = usePathname();
  const lenis = useRef<Lenis | null>(null);
  const wipe = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const pending = useRef<{ hash: string } | null>(null);

  useEffect(() => {
    if (reduced()) return;
    const l = new Lenis({ lerp: 0.11, autoRaf: false });
    lenis.current = l;
    l.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      lenis.current = null;
    };
  }, []);

  // Web fonts change line widths, so trigger positions are measured again once they land.
  useEffect(() => {
    let live = true;
    document.fonts.ready.then(() => {
      if (!live) return;
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });
    return () => {
      live = false;
    };
  }, [path]);

  const scrollTo = useCallback((target: string | number) => {
    if (lenis.current) lenis.current.scrollTo(target, { duration: 1.4 });
    else if (typeof target === "number") window.scrollTo(0, target);
    else document.querySelector(target)?.scrollIntoView();
  }, []);

  const lock = useCallback((on: boolean) => {
    if (on) lenis.current?.stop();
    else lenis.current?.start();
    document.documentElement.style.overflow = on ? "hidden" : "";
  }, []);

  const go = useCallback(
    (href: string, label = "") => {
      const url = new URL(href, location.href);
      if (url.pathname === location.pathname) {
        history.pushState(null, "", url.pathname + url.hash);
        scrollTo(url.hash || 0);
        return;
      }
      if (reduced()) {
        router.push(url.pathname + url.hash);
        return;
      }
      if (pending.current) return;
      pending.current = { hash: url.hash };
      if (word.current) word.current.textContent = label;
      gsap
        .timeline({ onComplete: () => router.push(url.pathname + url.hash, { scroll: false }) })
        .set(wipe.current, { visibility: "visible", clipPath: HID })
        .to(wipe.current, { clipPath: MID, duration: 0.34, ease: "power2.in" })
        .to(wipe.current, { clipPath: ALL, duration: 0.34, ease: "power3.out" })
        .fromTo(word.current, { yPercent: 105 }, { yPercent: 0, duration: 0.55 }, 0.24);
    },
    [router, scrollTo],
  );

  // The new route has committed: put it in place, then lift the cover.
  useEffect(() => {
    const p = pending.current;
    if (!p) return;
    pending.current = null;
    ScrollTrigger.refresh();
    const el = p.hash ? document.querySelector<HTMLElement>(p.hash) : null;
    const y = el ? el.getBoundingClientRect().top + window.scrollY : 0;
    if (lenis.current) {
      lenis.current.resize();
      lenis.current.scrollTo(y, { immediate: true, force: true });
    } else window.scrollTo(0, y);
    document.getElementById("main")?.focus({ preventScroll: true });
    gsap
      .timeline({ delay: 0.12 })
      .to(word.current, { yPercent: -105, duration: 0.4, ease: "power2.in" })
      .to(wipe.current, { clipPath: OUTM, duration: 0.34, ease: "power2.in" }, 0.16)
      .to(wipe.current, { clipPath: OUT, duration: 0.36, ease: "power3.out" })
      .set(wipe.current, { visibility: "hidden" });
  }, [path]);

  const api = useMemo(() => ({ go, scrollTo, lock }), [go, scrollTo, lock]);

  return (
    <Ctx.Provider value={api}>
      {children}
      <div className="wipe" ref={wipe} aria-hidden="true">
        <b><span className="d" ref={word} /></b>
      </div>
    </Ctx.Provider>
  );
}

/** A normal link (new tab, copy link and no-JS all work) that plays the transition on a plain click. */
export function TLink({ label, onClick, href, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { href: string; label?: string }) {
  const { go } = useShell();
  return (
    <Link
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        go(href, label);
      }}
      {...rest}
    />
  );
}
