/* ==========================================================================
   Content Collections — lib/content/collections.ts
   File-system loaders for all content types.
   Validates frontmatter with Zod — invalid content fails the build.
   MDX body rendering added in Week 3; Week 1 loads metadata only.
   ========================================================================== */

import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import {
  TraceSchema, type Trace,
  ArticleSchema, type Article,
  EraSchema, type Era,
  JunctionSchema, type Junction,
  PrincipleSchema, type Principle,
} from '@/lib/content/schemas'
import { z } from 'zod'

const CONTENT_ROOT = path.join(process.cwd(), 'content')

function readMdx(dir: string, slug: string): { data: Record<string, unknown>; content: string } {
  const filePath = path.join(CONTENT_ROOT, dir, `${slug}.mdx`)
  const raw = fs.readFileSync(filePath, 'utf8')
  const { data, content } = matter(raw)
  return { data, content }
}

function readAllMdx(dir: string): string[] {
  const dirPath = path.join(CONTENT_ROOT, dir)
  if (!fs.existsSync(dirPath)) return []
  return fs
    .readdirSync(dirPath)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace('.mdx', ''))
}

/* -------------------------------------------------------------------------
   Traces
   ------------------------------------------------------------------------- */
export function getTrace(slug: string): Trace & { content: string } {
  const { data, content } = readMdx('traces', slug)
  const parsed = TraceSchema.parse(data)
  return { ...parsed, content }
}

export function getAllTraceSlugs(): string[] {
  return readAllMdx('traces')
}

export function getAllTraces(): Array<Trace & { content: string }> {
  return getAllTraceSlugs().map(getTrace)
}

/* -------------------------------------------------------------------------
   Articles
   ------------------------------------------------------------------------- */
export function getArticle(slug: string): Article & { content: string } {
  const { data, content } = readMdx('articles', slug)
  const parsed = ArticleSchema.parse(data)
  return { ...parsed, content }
}

export function getAllArticleSlugs(): string[] {
  return readAllMdx('articles')
}

/* -------------------------------------------------------------------------
   Eras
   ------------------------------------------------------------------------- */
export function getEra(id: string): Era & { content: string } {
  const { data, content } = readMdx('eras', id)
  const parsed = EraSchema.parse(data)
  return { ...parsed, content }
}

export function getAllEras(): Array<Era & { content: string }> {
  return ['2016', '2018', '2020', '2022', '2026'].map(getEra)
}

/* -------------------------------------------------------------------------
   Junctions (JSON)
   ------------------------------------------------------------------------- */
export function getJunctions(): Junction[] {
  const filePath = path.join(CONTENT_ROOT, 'junctions', 'junctions.json')
  const raw = JSON.parse(fs.readFileSync(filePath, 'utf8'))
  return z.array(JunctionSchema).parse(raw)
}

/* -------------------------------------------------------------------------
   Principles (JSON)
   ------------------------------------------------------------------------- */
export function getPrinciples(): Principle[] {
  const filePath = path.join(CONTENT_ROOT, 'principles', 'principles.json')
  const raw = JSON.parse(fs.readFileSync(filePath, 'utf8'))
  return z.array(PrincipleSchema).parse(raw)
}
