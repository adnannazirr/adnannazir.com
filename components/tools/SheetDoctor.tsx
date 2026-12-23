"use client";

import { useMemo, useState } from "react";
import { clean, parseCsv, toCsv, type Options, type Sheet } from "@/lib/tools/csv";
import { Drop } from "./Drop";

const SAMPLE = `Name,Email,City,Joined
Ayesha Malik,AYESHA@example.com,Lahore,2026-01-14
  Bilal Hussain ,bilal@example.com,lahore,2026-01-20
Bilal Hussain,bilal@example.com,Lahore,2026-01-20
Sara Khan,sara@example,Karachi,03/02/2026
Omar Farooq,omar@example.com,karachi ,2026-02-11
Hina  Raza,hina@example.com,Karachi,2026-02-19
Daniel Reed,,Lahore,2026-03-02
Ayesha M.,ayesha@example.com,LAHORE,2026-03-08
`;
const FIXES: [keyof Options, string][] = [["spaces", "Extra spaces"], ["emails", "Capitals in emails"], ["spelling", "Mixed spelling"], ["duplicates", "Copied rows"]];

export function SheetDoctor() {
  const [sheet, setSheet] = useState<Sheet>(() => parseCsv(SAMPLE));
  const [name, setName] = useState("sample.csv");
  const [err, setErr] = useState("");
  const [on, setOn] = useState<Options>({ spaces: true, emails: true, spelling: true, duplicates: true });
  const rep = useMemo(() => clean(sheet, on), [sheet, on]);

  async function open(f: File) {
    if (f.size > 20e6) return setErr("That file is over 20 MB. Split it and try again.");
    if (/\.(xlsx?|ods|numbers)$/i.test(f.name)) return setErr("That's a workbook. In your spreadsheet app, save it as CSV first.");
    const s = parseCsv(await f.text());
    if (!s.rows.length) return setErr("There are no rows to read in that file.");
    setErr(""); setName(f.name); setSheet(s);
  }
  function save() {
    const url = URL.createObjectURL(new Blob(["\uFEFF" + toCsv(sheet.head, rep.rows, sheet.sep)], { type: "text/csv;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: name.replace(/(\.\w+)?$/, "-clean.csv") });
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="tool">
      <div className="two">
        <div className="grid gap-4 content-start">
          <Drop accept=".csv,.tsv,.txt,text/csv" onFile={open} label="Drop a CSV here, or choose one" />
          {err && <p className="font-semibold" role="alert">{err}</p>}
          <p className="hush">Showing <b>{name}</b>: {sheet.rows.length.toLocaleString("en")} rows in, {rep.rows.length.toLocaleString("en")} out.</p>
          <button className="tb solid justify-self-start" onClick={save}>Download the clean file</button>
        </div>
        <div className="out">
          <fieldset className="fixes">
            <legend className="hush">Fixed for you</legend>
            {FIXES.map(([k, t]) => (
              <label key={k}><input type="checkbox" checked={on[k]} onChange={() => setOn({ ...on, [k]: !on[k] })} /><span>{t}</span><b>{rep.counts[k].toLocaleString("en")}</b></label>
            ))}
          </fieldset>
          <div>
            <p className="hush">Needs a person</p>
            {rep.notes.length ? <ul className="notes">{rep.notes.map((n) => <li key={n}>{n}</li>)}</ul> : <p>Nothing. This list is ready.</p>}
          </div>
        </div>
      </div>
      <div className="sheet" tabIndex={0} role="region" aria-label="Preview of the cleaned list">
        <table>
          <thead><tr>{sheet.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
          <tbody>{rep.rows.slice(0, 8).map((r, y) => <tr key={y}>{r.map((c, x) => <td key={x} data-fixed={rep.changed.has(`${y}:${x}`) || undefined}>{c || <span className="gap">empty</span>}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}
