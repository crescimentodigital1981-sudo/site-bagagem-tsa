"use client";

import { useState } from "react";
import Link from "next/link";
import type { TsaStatus } from "@/lib/items";

export interface ChartRow {
  slug: string;
  name: string;
  carryOn: TsaStatus;
  checked: TsaStatus;
  note: string;
}
export interface ChartGroup {
  id: string;
  title: string;
  intro: string;
  rows: ChartRow[];
}

const LABEL: Record<TsaStatus, string> = { YES: "Yes", LIMITED: "Limits", NO: "No" };
const STYLE: Record<TsaStatus, string> = {
  YES: "bg-emerald-100 text-emerald-900",
  LIMITED: "bg-amber-100 text-amber-900",
  NO: "bg-rose-100 text-rose-900",
};

function Pill({ status }: { status: TsaStatus }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${STYLE[status]}`}>
      {LABEL[status]}
    </span>
  );
}

export default function ToiletryChart({ groups }: { groups: ChartGroup[] }) {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = groups
    .map((g) => ({
      ...g,
      rows: g.rows.filter((r) => {
        const text = `${r.name} ${r.slug.replace(/-/g, " ")}`.toLowerCase();
        return words.every((w) => text.includes(w));
      }),
    }))
    .filter((g) => g.rows.length > 0);

  return (
    <div className="space-y-8">
      <div>
        <label htmlFor="toiletry-filter" className="font-semibold text-slate-900">
          Filter the chart
        </label>
        <input
          id="toiletry-filter"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="razor, sunscreen, lip"
          className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-900"
        />
      </div>

      {shown.length === 0 && (
        <p role="status" className="text-slate-700">
          Nothing in this chart matches &ldquo;{query}&rdquo;. Try a shorter word, or use the size checker above.
        </p>
      )}

      {shown.map((g) => (
        <section key={g.id} id={g.id} className="scroll-mt-6">
          <h3 className="text-lg font-bold text-slate-900">{g.title}</h3>
          <p className="mt-1 text-slate-700">{g.intro}</p>
          <table className="mt-3 w-full border-collapse bg-white text-left text-sm">
            <thead>
              <tr className="border-b border-slate-300 text-slate-700">
                <th scope="col" className="px-3 py-2 font-semibold">Item</th>
                <th scope="col" className="w-20 px-2 py-2 font-semibold">Carry-on</th>
                <th scope="col" className="w-20 px-2 py-2 font-semibold">Checked</th>
              </tr>
            </thead>
            <tbody>
              {g.rows.map((r) => (
                <tr key={r.slug} className="border-b border-slate-200 align-top">
                  <td className="px-3 py-3">
                    <Link
                      href={`/can-i-bring/${r.slug}`}
                      prefetch={false}
                      className="font-semibold text-blue-700 underline underline-offset-2"
                    >
                      {r.name}
                    </Link>
                    <p className="mt-1 text-slate-600">{r.note}</p>
                  </td>
                  <td className="px-2 py-3"><Pill status={r.carryOn} /></td>
                  <td className="px-2 py-3"><Pill status={r.checked} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </div>
  );
}
