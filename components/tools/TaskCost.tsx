"use client";

import { useState } from "react";
import { price, WEEKS, type Task } from "@/lib/tools/cost";

const FIELDS: [keyof Task, string, number, number][] = [
  ["people", "People who do it", 1, 1000], ["minutes", "Minutes each time", 1, 480], ["times", "Times a week, each", 1, 200],
  ["rate", "Cost of one hour", 0, 100000], ["share", "Share a system could do, %", 0, 100], ["build", "Cost to automate it", 0, 100000000],
];
const MONEY = ["USD", "GBP", "EUR", "AED", "SAR", "PKR"];
const YEAR = WEEKS * 5;

export function TaskCost() {
  const [t, setT] = useState<Task>({ people: 3, minutes: 20, times: 5, rate: 15, share: 80, build: 2000 });
  const [cur, setCur] = useState("USD");
  const r = price(t);
  const cash = (n: number) => new Intl.NumberFormat("en", { style: "currency", currency: cur, maximumFractionDigits: 0 }).format(n);
  const num = (n: number) => n.toLocaleString("en", { maximumFractionDigits: n < 10 ? 1 : 0 });
  const weeks = Math.ceil(r.paybackWeeks);
  const verdict = r.saved <= 0 ? "At these numbers there is nothing to save." : t.build === 0 ? `It would save about ${cash(r.saved)} a year.`
    : r.firstYear > 0 ? `It would pay for itself in about ${num(weeks)} working ${weeks === 1 ? "week" : "weeks"}.`
    : `It would take ${num(r.paybackWeeks / WEEKS)} years to pay back. Probably leave this one alone.`;

  return (
    <div className="tool two">
      <div className="fields">
        {FIELDS.map(([k, label, min, max]) => (
          <label key={k}>{label}
            <input type="number" inputMode="decimal" min={min} max={max} value={Number.isFinite(t[k]) ? t[k] : ""} onChange={(e) => setT({ ...t, [k]: e.target.value === "" ? NaN : Math.min(max, Math.max(0, +e.target.value)) })} onBlur={() => !Number.isFinite(t[k]) && setT({ ...t, [k]: min })} />
          </label>
        ))}
        <label>Currency<select value={cur} onChange={(e) => setCur(e.target.value)}>{MONEY.map((m) => <option key={m}>{m}</option>)}</select></label>
      </div>
      <div className="out" aria-live="polite">
        {Number.isFinite(r.cost + t.build) ? (
          <>
            <p className="d big">{cash(r.cost)}<small> a year</small></p>
            <p>{num(r.hours)} hours, or {num(r.days)} full working days. {verdict}</p>
            <div className="days" role="img" aria-label={`${num(r.days)} of the ${YEAR} days one person works in a year`}>
              {Array.from({ length: YEAR }, (_, i) => <i key={i} data-on={i < Math.round(r.days) || undefined} />)}
            </div>
            <p className="hush">{r.days > YEAR ? `That is ${num(r.days / YEAR)} full-time people. ` : ""}Each square is one person&rsquo;s working day.</p>
          </>
        ) : <p className="hush">Fill in every box to see the year.</p>}
      </div>
    </div>
  );
}
