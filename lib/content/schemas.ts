/* ==========================================================================
   Content Schemas — lib/content/schemas.ts
   Zod-validated frontmatter contracts. Invalid frontmatter fails the build.
   The schema is the editorial contract. §8.2 of the production plan.
   ========================================================================== */

import { z } from 'zod'

/* -------------------------------------------------------------------------
   Trace (case study) schema
   ------------------------------------------------------------------------- */
export const TraceSchema = z.object({
  title:         z.string().min(1),
  client:        z.string().min(1),
  slug:          z.string().regex(/^[a-z0-9-]+$/),
  summary:       z.string().min(20).max(300),
  impossibleQuote: z.string().min(10),
  industry:      z.string().min(1),
  systems:       z.array(z.string()).min(1),
  metrics:       z.array(z.object({ label: z.string(), value: z.string() })),
  clearance:     z.object({ level: z.enum(['full', 'anonymized']) }),
  publishedAt:   z.string().date(),
  ogTitle:       z.string().min(1).max(70),
  bodyDraftStatus: z.enum(['v0.9', 'final']),
})
export type Trace = z.infer<typeof TraceSchema>

/* -------------------------------------------------------------------------
   Article schema
   ------------------------------------------------------------------------- */
export const ArticleSchema = z.object({
  title:       z.string().min(1),
  slug:        z.string().regex(/^[a-z0-9-]+$/),
  summary:     z.string().min(20).max(300),
  region:      z.enum(['platform', 'development', 'architecture', 'practice', 'tooling']),
  related:     z.array(z.string()).default([]),
  publishedAt: z.string().date(),
  updatedAt:   z.string().date(),
  canonical:   z.string().url().optional(),
  bodyDraftStatus: z.enum(['v0.9', 'final']),
})
export type Article = z.infer<typeof ArticleSchema>

/* -------------------------------------------------------------------------
   Era schema
   ------------------------------------------------------------------------- */
export const EraSchema = z.object({
  id:              z.string().regex(/^\d{4}$/),
  years:           z.string().min(4),
  headline:        z.string().min(5),
  bodyDraftStatus: z.enum(['v0.9', 'final']),
  artifactRef:     z.string().min(1),
})
export type Era = z.infer<typeof EraSchema>

/* -------------------------------------------------------------------------
   Junction schema (for junctions.json array items)
   ------------------------------------------------------------------------- */
export const JunctionSchema = z.object({
  id:       z.string(),
  order:    z.number().int().positive(),
  title:    z.string().min(5),
  year:     z.number().int().min(2000).max(2099),
  decision: z.string().min(20),
  outcome:  z.string().min(10),
})
export type Junction = z.infer<typeof JunctionSchema>

/* -------------------------------------------------------------------------
   Principle schema (for principles.json array items)
   ------------------------------------------------------------------------- */
export const PrincipleSchema = z.object({
  id:    z.string(),
  order: z.number().int().positive(),
  title: z.string().min(5),
  body:  z.string().min(20),
})
export type Principle = z.infer<typeof PrincipleSchema>
