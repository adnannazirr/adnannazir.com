/* ==========================================================================
   Motion Eases — lib/motion/eases.ts
   All GSAP ease definitions live here and nowhere else.
   CSS token equivalents mirrored in styles/tokens.css §4.3.
   V1: ease-routed is a placeholder approximation; requires creative tuning.
   ========================================================================== */

import { gsap } from 'gsap'
import { CustomEase } from 'gsap/CustomEase'

let registered = false

export function registerEases(): void {
  if (registered || typeof window === 'undefined') return
  registered = true

  gsap.registerPlugin(CustomEase)

  /* ease-routed — the signature ease.
     Approximates linear motion with micro-holds at path bends.
     The velocity stays mostly constant but decelerates slightly at
     33% and 66% waypoints, simulating a trace following circuit junctions.
     V1 PLACEHOLDER: tune this curve in week-6 polish pass.                  */
  CustomEase.create(
    'ease-routed',
    'M0,0 C0.1,0.1 0.14,0.14 0.2,0.19 C0.23,0.21 0.23,0.26 0.25,0.28 C0.27,0.3 0.35,0.37 0.5,0.5 C0.65,0.63 0.73,0.7 0.75,0.72 C0.77,0.74 0.77,0.79 0.8,0.81 C0.86,0.86 0.9,0.9 1,1'
  )

  /* ease-seat — component settle (the 4px drop into position) */
  CustomEase.create('ease-seat', 'M0,0 C0.34,1.56 0.64,1 1,1')

  /* ease-illuminate — text reveal, fast-in slow-out */
  CustomEase.create('ease-illuminate', 'M0,0 C0.16,1 0.3,1 1,1')
}

/* GSAP ease name references — use these strings in timeline calls */
export const EASE = {
  routed: 'ease-routed',
  seat: 'ease-seat',
  illuminate: 'ease-illuminate',
  /** Standard GSAP ease for time-based transitions */
  out: 'power2.out',
  /** Boot draw — deliberate, unhurried */
  bootDraw: 'power1.inOut',
} as const
