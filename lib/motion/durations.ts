/* ==========================================================================
   Motion Durations — lib/motion/durations.ts
   All duration constants. Matches tokens.css §4.3.
   Tuning in week 6 = editing one file.
   ========================================================================== */

/** Milliseconds */
export const DUR = {
  pulse:       450,
  bootDraw:    1600,
  bootAbbrev:  400,
  seat:        320,
  microPeel:   500,
  route:       400,
  toggle:      400,
  idleHeart:   7000,
} as const

/** Seconds (for GSAP timelines which use seconds) */
export const DUR_S = {
  pulse:       0.45,
  bootDraw:    1.6,
  bootAbbrev:  0.4,
  seat:        0.32,
  microPeel:   0.5,
  route:       0.4,
  toggle:      0.4,
  idleHeart:   7,
} as const

/** Era timeline proportions (15/45/25/15 ±3) */
export const ERA_PROPORTIONS = {
  arrive: 0.15,
  grow:   0.45,
  mark:   0.25,
  depart: 0.15,
} as const
