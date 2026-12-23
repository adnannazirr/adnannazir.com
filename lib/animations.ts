"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "./gsap";

type Ctx = { desktop: boolean; fine: boolean };

/**
 * The single entry point for component motion.
 * - Never runs when the visitor prefers reduced motion (markup is the end state).
 * - Re-runs across the desktop breakpoint, so each layout gets its own motion.
 * - Everything created inside is reverted on unmount, ScrollTriggers included.
 */
export function useMotion(run: (c: Ctx) => void | (() => void), scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          ok: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 1024px)",
          fine: "(hover: hover) and (pointer: fine)",
        },
        (ctx) => {
          const c = ctx.conditions as { ok: boolean; desktop: boolean; fine: boolean };
          if (!c.ok) return;
          return run({ desktop: c.desktop, fine: c.fine }) || undefined;
        },
      );
    },
    { scope, dependencies: deps },
  );
}

/** Resolved once the loading scene has handed over to the page. */
let release: () => void = () => {};
let done = false;
const ready = new Promise<void>((r) => (release = r));
export const intro = {
  ready,
  get done() {
    return done;
  },
  finish() {
    done = true;
    release();
  },
};
