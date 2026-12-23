export type Sheet = { head: string[]; rows: string[][]; sep: string };
export type Options = { spaces: boolean; emails: boolean; spelling: boolean; duplicates: boolean };
export type Report = {
  rows: string[][];
  /** "row:column" of every cell that changed, in the cleaned rows. */
  changed: Set<string>;
  counts: { spaces: number; emails: number; spelling: number; duplicates: number };
  /** Things a person has to decide. Never changed automatically. */
  notes: string[];
};

export function parseCsv(text: string): Sheet {
  const src = text.replace(/^\uFEFF/, "");
  const first = src.slice(0, src.search(/\r?\n|$/));
  const sep = [",", ";", "\t", "|"].map((c) => [c, first.split(c).length] as const).sort((a, b) => b[1] - a[1])[0][0];
  const all: string[][] = [];
  let row: string[] = [], cell = "", quoted = false;
  const endRow = () => { row.push(cell); cell = ""; if (row.some((c) => c.trim() !== "")) all.push(row); row = []; };
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"' && src[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"' && cell.trim() === "") { cell = ""; quoted = true; }
    else if (c === sep) { row.push(cell); cell = ""; }
    else if (c === "\n") endRow();
    else if (c !== "\r" || src[i + 1] !== "\n") cell += c;
  }
  if (cell !== "" || row.length) endRow();
  const width = Math.max(0, ...all.map((r) => r.length));
  const fill = (r: string[]) => [...r, ...Array<string>(width - r.length).fill("")];
  return { head: all.length ? fill(all[0]).map((h, i) => h.trim() || `Column ${i + 1}`) : [], rows: all.slice(1).map(fill), sep };
}

export function toCsv(head: string[], rows: string[][], sep = ",") {
  const q = (c: string) => (c.includes(sep) || /["\r\n]|^\s|\s$/.test(c) ? `"${c.replace(/"/g, '""')}"` : c);
  return [head, ...rows].map((r) => r.map(q).join(sep)).join("\r\n") + "\r\n";
}

const EMAIL = /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]{2,}$/;
const DATES: [string, RegExp][] = [
  ["2026-01-31", /^\d{4}-\d{1,2}-\d{1,2}$/], ["31/01/2026", /^\d{1,2}\/\d{1,2}\/\d{2,4}$/],
  ["31-01-2026", /^\d{1,2}-\d{1,2}-\d{2,4}$/], ["31 Jan 2026", /^\d{1,2} [A-Za-z]{3,9},? \d{2,4}$/], ["Jan 31, 2026", /^[A-Za-z]{3,9} \d{1,2},? \d{2,4}$/],
];
const plural = (n: number, one: string, many = `${one}s`) => `${n.toLocaleString("en")} ${n === 1 ? one : many}`;

export function clean({ head, rows }: Sheet, on: Options): Report {
  const counts = { spaces: 0, emails: 0, spelling: 0, duplicates: 0 }, notes: string[] = [];
  let work = rows.map((r) => r.map((v) => ({ v, was: v })));
  const col = (i: number) => work.map((r) => r[i]);
  const tidy = (s: string) => s.replace(/[\s\u00A0]+/g, " ").trim();

  for (const r of work) for (const c of r) { const t = tidy(c.v); if (t !== c.v) { counts.spaces++; if (on.spaces) c.v = t; } }

  const column = (i: number) => {
    const cells = col(i), full = cells.filter((c) => tidy(c.v) !== "");
    return { cells, full, isEmail: full.filter((c) => c.v.includes("@")).length > full.length / 2 };
  };

  head.forEach((_, i) => {
    const { full, isEmail } = column(i);
    if (!full.length) return;
    if (isEmail) {
      for (const c of full) if (c.v !== c.v.toLowerCase()) { counts.emails++; if (on.emails) c.v = c.v.toLowerCase(); }
    } else {
      // Same word typed two ways ("lahore", "Lahore"): follow the spelling used most.
      const groups = new Map<string, Map<string, number>>();
      full.forEach((c) => { const t = tidy(c.v), k = t.toLowerCase(); if (!groups.has(k)) groups.set(k, new Map()); const g = groups.get(k)!; g.set(t, (g.get(t) ?? 0) + 1); });
      if (groups.size <= full.length * 0.6) full.forEach((c) => {
        const t = tidy(c.v), g = [...groups.get(t.toLowerCase())!].sort((a, b) => b[1] - a[1] || +/^[A-Z][a-z]/.test(b[0]) - +/^[A-Z][a-z]/.test(a[0]));
        if (g.length > 1 && g[0][0] !== t) { counts.spelling++; if (on.spelling) c.v = g[0][0]; }
      });
    }
  });

  const seen = new Set<string>();
  work = work.filter((r) => {
    const k = JSON.stringify(r.map((c) => c.v));
    if (!seen.has(k)) { seen.add(k); return true; }
    counts.duplicates++;
    return !on.duplicates;
  });
  // Counted last, so a row already removed as a duplicate isn't reported again.
  head.forEach((h, i) => {
    const { cells, full, isEmail } = column(i);
    if (!full.length) return;
    if (isEmail) {
      const bad = full.filter((c) => !EMAIL.test(tidy(c.v))).length;
      if (bad) notes.push(`${plural(bad, "email address", "email addresses")} in "${h}" can't be right.`);
      const seen = new Map<string, number>();
      full.forEach((c) => { const k = tidy(c.v).toLowerCase(); seen.set(k, (seen.get(k) ?? 0) + 1); });
      const twice = [...seen.values()].filter((n) => n > 1).length;
      if (twice) notes.push(`${plural(twice, "email address appears", "email addresses appear")} on more than one row in "${h}".`);
    } else {
      const forms = DATES.filter(([, re]) => full.some((c) => re.test(tidy(c.v))));
      const dated = full.filter((c) => DATES.some(([, re]) => re.test(tidy(c.v)))).length;
      if (dated / full.length > 0.6 && forms.length > 1) notes.push(`"${h}" mixes ${forms.length} date styles (${forms.map((f) => f[0]).join(", ")}).`);
    }
    const empty = cells.length - full.length;
    if (empty && empty / cells.length <= 0.4) notes.push(`${plural(empty, "row has", "rows have")} no "${h}".`);
  });

  const changed = new Set<string>();
  work.forEach((r, y) => r.forEach((c, x) => c.v !== c.was && changed.add(`${y}:${x}`)));
  return { rows: work.map((r) => r.map((c) => c.v)), changed, counts, notes };
}
