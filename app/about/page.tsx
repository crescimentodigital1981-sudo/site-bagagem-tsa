import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/lib/config";
import { allItems, getAllCategories } from "@/lib/items";

export const metadata: Metadata = {
  title: "About Us",
  description: `Who runs ${SITE_NAME}, how we check TSA and FAA rules, and how the site is funded.`,
};

export default function AboutPage() {
  const categories = getAllCategories();
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
      <h1 className="text-3xl font-extrabold text-slate-900">About {SITE_NAME}</h1>

      <p className="text-slate-700 leading-relaxed">
        {SITE_NAME} is an independent travel reference that answers one question:
        can this item go in my carry-on or my checked bag? Official rules are spread
        across the TSA list, the FAA hazardous materials pages and CBP customs pages.
        We bring them together on one page per item, in plain English, so you can
        check your packing list in a few seconds.
      </p>

      <h2 className="text-xl font-bold text-slate-900">What you will find here</h2>
      <ul className="list-disc pl-5 space-y-1 text-slate-700">
        <li>
          {allItems.length} item guides in {categories.length} categories, from liquids and
          toiletries to electronics, food, medication and outdoor gear.
        </li>
        <li>
          A clear status for each bag: YES (allowed), LIMITED (allowed with conditions,
          like the 3.4 oz liquids limit) or NO (not allowed).
        </li>
        <li>The rule explained, a practical packing tip and answers to common questions.</li>
        <li>Links to the official TSA, FAA or CBP pages behind every guide.</li>
      </ul>

      <h2 className="text-xl font-bold text-slate-900">How we check the rules</h2>
      <p className="text-slate-700 leading-relaxed">
        Our guides are based on official government sources, not on forums or other
        travel blogs. Numbers such as ounce limits, battery watt-hours and alcohol
        strength come only from those sources. You can read the full process in our{" "}
        <Link href="/editorial-policy" className="text-blue-700 underline">
          Editorial Policy
        </Link>
        .
      </p>

      <h2 className="text-xl font-bold text-slate-900">How the site is funded</h2>
      <p className="text-slate-700 leading-relaxed">
        The site is free to use. Some pages link to travel products on Amazon, and we
        may earn a small commission if you buy through those links, at no extra cost to
        you. Products never change what a guide says about a rule. See our{" "}
        <Link href="/affiliate-disclosure" className="text-blue-700 underline">
          Affiliate Disclosure
        </Link>
        .
      </p>

      <h2 className="text-xl font-bold text-slate-900">Independence</h2>
      <p className="text-slate-700 leading-relaxed">
        We are not affiliated with the Transportation Security Administration (TSA),
        the Federal Aviation Administration (FAA), U.S. Customs and Border Protection
        (CBP) or any airline. Final screening decisions always rest with the TSA officer
        at the checkpoint, and airlines can have stricter rules than the TSA.
      </p>

      <h2 className="text-xl font-bold text-slate-900">Found a mistake?</h2>
      <p className="text-slate-700 leading-relaxed">
        Rules change. If you see something outdated or wrong, please{" "}
        <Link href="/contact" className="text-blue-700 underline">
          contact us
        </Link>{" "}
        with the page and the official source, and we will review it.
      </p>
    </article>
  );
}
