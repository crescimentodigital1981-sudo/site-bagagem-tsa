import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/lib/config";

export const metadata: Metadata = {
  title: "Editorial Policy",
  description: `How ${SITE_NAME} researches, checks and updates its TSA carry-on and checked bag guides.`,
};

const SOURCES = [
  {
    label: "TSA - What Can I Bring? (complete list)",
    url: "https://www.tsa.gov/travel/security-screening/whatcanibring/all-list",
  },
  {
    label: "TSA - Liquids, Aerosols, and Gels Rule",
    url: "https://www.tsa.gov/travel/security-screening/liquids-aerosols-gels-rule",
  },
  {
    label: "TSA - Frequently Asked Questions",
    url: "https://www.tsa.gov/travel/frequently-asked-questions",
  },
  { label: "FAA - PackSafe", url: "https://www.faa.gov/hazmat/packsafe" },
  {
    label: "CBP - Bringing Agricultural Products Into the United States",
    url: "https://www.cbp.gov/travel/clearing-cbp/bringing-agricultural-products-united-states",
  },
];

export default function EditorialPolicyPage() {
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
      <h1 className="text-3xl font-extrabold text-slate-900">Editorial Policy</h1>
      <p className="text-slate-700 leading-relaxed">
        This page explains where the information on {SITE_NAME} comes from, how we
        check it and how we keep it up to date.
      </p>

      <h2 className="text-xl font-bold text-slate-900">1. Official sources only</h2>
      <p className="text-slate-700 leading-relaxed">
        Every rule on this site comes from an official US government source. We do not
        use forums, social media or other travel blogs as sources. Our main sources are:
      </p>
      <ul className="list-disc pl-5 space-y-1 text-sm">
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="text-slate-700 leading-relaxed">
        Each guide lists the official pages that apply to it, so you can check the rule
        yourself.
      </p>

      <h2 className="text-xl font-bold text-slate-900">2. No number without a source</h2>
      <p className="text-slate-700 leading-relaxed">
        Limits such as 3.4 oz (100 ml), 12 oz (350 ml) for powders, battery watt-hours
        or alcohol strength are only published when an official source states them. If
        we cannot confirm a detail, we leave it out instead of guessing.
      </p>

      <h2 className="text-xl font-bold text-slate-900">3. How a guide is made</h2>
      <p className="text-slate-700 leading-relaxed">
        We draft and organize guides with the help of software tools, including AI
        writing assistants. The rule, the carry-on and checked-bag status and every
        number are then reviewed against the official sources listed above. When a
        guide is updated, a separate check compares the new text with those sources
        before it goes live.
      </p>

      <h2 className="text-xl font-bold text-slate-900">4. What the status labels mean</h2>
      <ul className="list-disc pl-5 space-y-1 text-slate-700">
        <li><strong>YES</strong>: allowed in that bag without special TSA limits.</li>
        <li>
          <strong>LIMITED</strong>: allowed only with conditions, for example the 3.4 oz
          liquids limit, a safety cover or airline approval.
        </li>
        <li><strong>NO</strong>: not allowed in that bag.</li>
      </ul>

      <h2 className="text-xl font-bold text-slate-900">5. Updates and corrections</h2>
      <p className="text-slate-700 leading-relaxed">
        TSA and FAA rules change from time to time. We review guides when an official
        source changes and when readers report a problem. If you find an error, please{" "}
        <Link href="/contact" className="text-blue-700 underline">
          contact us
        </Link>{" "}
        with the page address and the official source. Confirmed errors are corrected.
      </p>

      <h2 className="text-xl font-bold text-slate-900">6. Advertising and affiliate links</h2>
      <p className="text-slate-700 leading-relaxed">
        Affiliate links and ads help keep the site free. They never decide what a guide
        says about a rule. Read our{" "}
        <Link href="/affiliate-disclosure" className="text-blue-700 underline">
          Affiliate Disclosure
        </Link>{" "}
        for details.
      </p>

      <h2 className="text-xl font-bold text-slate-900">7. Not official advice</h2>
      <p className="text-slate-700 leading-relaxed">
        {SITE_NAME} is not affiliated with the TSA, FAA, CBP or any airline. The TSA
        officer at the checkpoint makes the final decision, and airlines can have
        stricter rules. When in doubt, check the official source or ask the TSA before
        you fly.
      </p>
    </article>
  );
}
