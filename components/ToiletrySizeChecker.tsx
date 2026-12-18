"use client";

import { useState } from "react";

type Kind = "liquid" | "aerosol" | "solid" | "powder";
type Unit = "oz" | "floz" | "ml";

const TO_ML: Record<Unit, number> = { oz: 29.5735, floz: 29.5735, ml: 1 };

const KINDS: { id: Kind; label: string; hint: string }[] = [
  { id: "liquid", label: "Liquid, gel, cream or paste", hint: "shampoo, lotion, toothpaste" },
  { id: "aerosol", label: "Aerosol spray", hint: "hairspray, shaving cream" },
  { id: "solid", label: "Solid", hint: "bar soap, stick deodorant" },
  { id: "powder", label: "Powder", hint: "loose powder, dry shampoo powder" },
];

type Tone = "yes" | "limited" | "no";
interface Verdict {
  tone: Tone;
  title: string;
  text: string;
}

function carryOn(kind: Kind, size: number, unit: Unit): Verdict {
  if (kind === "solid") {
    return { tone: "yes", title: "Yes", text: "Solids have no 3.4 oz limit and stay out of the liquids bag." };
  }
  if (kind === "powder") {
    return size > (unit === "ml" ? 350 : 12)
      ? { tone: "limited", title: "Yes, in a separate bin", text: "Powder over 12 oz (350 ml) goes in a separate bin for X-ray screening. A checked bag is easier." }
      : { tone: "yes", title: "Yes", text: "Powder up to 12 oz (350 ml) can stay in your bag." };
  }
  return size <= (unit === "ml" ? 100 : 3.4)
    ? { tone: "limited", title: "Yes, in your quart bag", text: "The container is within the 3.4 oz (100 ml) limit. It has to fit in your one quart-sized bag." }
    : { tone: "no", title: "No", text: "The container is over 3.4 oz (100 ml). The limit is written for the container, so a half-empty bottle does not help." };
}

function checked(kind: Kind, size: number, unit: Unit): Verdict {
  if (kind === "aerosol") {
    return size <= (unit === "oz" ? 18 : unit === "floz" ? 17 : 500)
      ? { tone: "limited", title: "Yes, within the total", text: "Keep the cap on. All your aerosols, perfume, nail polish and similar restricted toiletries together can be up to 70 oz (2 kg) or 68 fl oz (2 L)." }
      : { tone: "no", title: "No", text: "Each toiletry aerosol can is capped at 18 oz (0.5 kg) or 17 fl oz (500 ml)." };
  }
  if (kind === "liquid") {
    return size * TO_ML[unit] > 503
      ? { tone: "limited", title: "Yes for most", text: "Shampoo, lotion and similar have no size cap on TSA's list. Perfume, nail polish, nail polish remover and makeup remover are capped at 17 fl oz (500 ml) per container." }
      : { tone: "yes", title: "Yes", text: "Perfume, nail polish and similar restricted toiletries also share a total of 68 fl oz (2 L) per person." };
  }
  return { tone: "yes", title: "Yes", text: "Solid and powder toiletries can go in a checked bag." };
}

const TONES: Record<Tone, string> = {
  yes: "border-emerald-300 bg-emerald-50",
  limited: "border-amber-300 bg-amber-50",
  no: "border-rose-300 bg-rose-50",
};

function Result({ label, verdict }: { label: string; verdict: Verdict }) {
  return (
    <div className={`rounded-xl border p-4 ${TONES[verdict.tone]}`}>
      <p className="text-sm font-medium text-slate-700">{label}</p>
      <p className="text-lg font-bold text-slate-900">{verdict.title}</p>
      <p className="mt-1 text-sm text-slate-700">{verdict.text}</p>
    </div>
  );
}

export default function ToiletrySizeChecker() {
  const [kind, setKind] = useState<Kind>("liquid");
  const [raw, setRaw] = useState("3.4");
  const [unit, setUnit] = useState<Unit>("floz");

  const size = Number(raw.replace(/,(?=\d{3}\b)/g, "").replace(",", "."));
  const needsSize = kind !== "solid";
  const valid = !needsSize || (raw.trim() !== "" && Number.isFinite(size) && size > 0);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-5">
      <fieldset>
        <legend className="font-semibold text-slate-900">What are you packing?</legend>
        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {KINDS.map((k) => (
            <label
              key={k.id}
              className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 ${
                kind === k.id ? "border-blue-600 bg-blue-50" : "border-slate-200"
              }`}
            >
              <input
                type="radio"
                name="toiletry-kind"
                className="mt-1"
                checked={kind === k.id}
                onChange={() => {
                  setKind(k.id);
                  setUnit(k.id === "liquid" ? "floz" : "oz");
                }}
              />
              <span>
                <span className="block text-slate-900">{k.label}</span>
                <span className="block text-sm text-slate-600">{k.hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {needsSize && (
        <div>
          <label htmlFor="toiletry-size" className="font-semibold text-slate-900">
            Size printed on the container
          </label>
          <div className="mt-2 flex gap-2">
            <input
              id="toiletry-size"
              inputMode="decimal"
              value={raw}
              onChange={(e) => setRaw(e.target.value.slice(0, 7))}
              className="w-28 rounded-lg border border-slate-300 px-3 py-2 text-base text-slate-900"
            />
            <select
              aria-label="Unit"
              value={unit}
              onChange={(e) => setUnit(e.target.value as Unit)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
            >
              {kind !== "liquid" && (
                <option value="oz">{kind === "aerosol" ? "oz (net weight)" : "oz"}</option>
              )}
              {kind !== "powder" && <option value="floz">fl oz</option>}
              <option value="ml">ml</option>
            </select>
          </div>
        </div>
      )}

      <div aria-live="polite">
        {valid ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Result label="Carry-on bag" verdict={carryOn(kind, size, unit)} />
            <Result label="Checked bag" verdict={checked(kind, size, unit)} />
          </div>
        ) : (
          <p className="text-sm text-slate-700">Type the size as a number, for example 3.4 or 100.</p>
        )}
      </div>
    </div>
  );
}
