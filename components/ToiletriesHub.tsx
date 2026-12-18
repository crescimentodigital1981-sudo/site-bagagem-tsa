import Link from "next/link";
import ToiletrySizeChecker from "@/components/ToiletrySizeChecker";
import ToiletryChart, { type ChartGroup } from "@/components/ToiletryChart";
import type { TravelItem } from "@/lib/items";
import { SITE_URL } from "@/lib/config";
import {
  KEY_LIMITS,
  TOILETRIES_FAQS,
  TOILETRIES_REVIEWED,
  TOILETRIES_REVIEWED_LABEL,
  TOILETRIES_SLUG,
  TOILETRIES_SOURCES,
  TOILETRY_GROUPS,
} from "@/lib/toiletries-hub";

function buildGroups(items: TravelItem[]): ChartGroup[] {
  const bySlug = new Map(items.map((i) => [i.slug, i]));
  const placed = new Set(TOILETRY_GROUPS.flatMap((g) => g.slugs));
  const rest = items.filter((i) => !placed.has(i.slug)).map((i) => i.slug);

  return TOILETRY_GROUPS.map((g) => ({
    id: g.id,
    title: g.title,
    intro: g.intro,
    rows: (g.slugs.length > 0 ? g.slugs : rest)
      .map((slug) => bySlug.get(slug))
      .filter((i): i is TravelItem => Boolean(i))
      .map((i) => ({
        slug: i.slug,
        name: i.name,
        carryOn: i.carryOnStatus,
        checked: i.checkedStatus,
        note: i.shortAnswer,
      })),
  }));
}

export default function ToiletriesHub({ items }: { items: TravelItem[] }) {
  const groups = buildGroups(items);
  const url = `${SITE_URL}/category/${TOILETRIES_SLUG}`;
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Toiletries & Grooming", item: url },
    ],
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: TOILETRIES_FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <article className="space-y-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />

      <header className="space-y-4">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-600">
          <Link href="/" className="hover:text-slate-900">Home</Link> /{" "}
          <span className="font-medium text-slate-900">Toiletries &amp; Grooming</span>
        </nav>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          TSA Toiletries and Liquids Rules for Carry-On and Checked Bags
        </h1>
        <p className="text-lg leading-relaxed text-slate-800">
          In a carry-on, each liquid, gel, cream, paste or aerosol must be in a container of 3.4 oz
          (100 ml) or less, and all of them must fit in one quart-sized bag. Bigger containers go in
          your checked bag. Solids such as bar soap and stick deodorant have no size limit, and razor
          blades that are not in a cartridge cannot go in a carry-on. In checked bags, aerosols,
          perfume and nail polish have their own caps.
        </p>
        <p className="text-sm text-slate-600">
          Limits checked against TSA&apos;s own pages on{" "}
          <time dateTime={TOILETRIES_REVIEWED}>{TOILETRIES_REVIEWED_LABEL}</time>.
        </p>
      </header>

      <section aria-labelledby="size-checker" className="space-y-4">
        <h2 id="size-checker" className="text-2xl font-bold text-slate-900">Check your container size</h2>
        <ToiletrySizeChecker />
      </section>

      <section aria-labelledby="limits" className="space-y-4">
        <h2 id="limits" className="text-2xl font-bold text-slate-900">The five limits that matter</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse bg-white text-left text-sm">
            <thead>
              <tr className="border-b border-slate-300 text-slate-700">
                <th scope="col" className="px-3 py-2 font-semibold">What</th>
                <th scope="col" className="px-3 py-2 font-semibold">Limit</th>
                <th scope="col" className="px-3 py-2 font-semibold">Bag</th>
                <th scope="col" className="px-3 py-2 font-semibold">Source</th>
              </tr>
            </thead>
            <tbody>
              {KEY_LIMITS.map((l) => (
                <tr key={l.what} className="border-b border-slate-200 align-top">
                  <td className="px-3 py-3 text-slate-900">{l.what}</td>
                  <td className="px-3 py-3 font-semibold text-slate-900">{l.limit}</td>
                  <td className="px-3 py-3 text-slate-700">{l.where}</td>
                  <td className="px-3 py-3">
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                      {l.source}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="counts" className="space-y-4">
        <h2 id="counts" className="text-2xl font-bold text-slate-900">What counts as a liquid</h2>
        <p className="leading-relaxed text-slate-700">
          TSA&apos;s rule covers liquids, aerosols, gels, creams and pastes. That is why toothpaste, hair
          gel and petroleum jelly go in the same bag as shampoo. A simple test: if you would squeeze,
          spread, spray or pour it, count it.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-slate-900">Goes in the quart bag</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">
              <li>Shampoo, conditioner, body wash</li>
              <li>Toothpaste and mouthwash</li>
              <li>Lotion, sunscreen, face cream, petroleum jelly</li>
              <li>Foundation, mascara, lip gloss</li>
              <li>Hairspray, shaving cream, spray deodorant</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Stays out of it</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">
              <li>Bar soap, shampoo bars, shaving soap pucks</li>
              <li>Stick deodorant and lipstick</li>
              <li>Pressed powder, blush, eyeshadow</li>
              <li>Wet wipes, cotton pads, floss</li>
              <li>Brushes, tweezers, nail clippers</li>
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="chart" className="space-y-4">
        <h2 id="chart" className="text-2xl font-bold text-slate-900">
          Chart: {items.length} toiletries, carry-on and checked
        </h2>
        <p className="leading-relaxed text-slate-700">
          &ldquo;Limits&rdquo; means the item can fly, but with a size cap or another condition. Open an item
          for the full rule and packing advice. The TSA officer at the checkpoint has the final say.
        </p>
        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {groups.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`} className="text-blue-700 underline underline-offset-2">{g.title}</a>
            </li>
          ))}
        </ul>
        <ToiletryChart groups={groups} />
      </section>

      <section aria-labelledby="faq" className="space-y-5">
        <h2 id="faq" className="text-2xl font-bold text-slate-900">Questions travelers ask</h2>
        {TOILETRIES_FAQS.map((f) => (
          <div key={f.question}>
            <h3 className="font-semibold text-slate-900">{f.question}</h3>
            <p className="mt-1 leading-relaxed text-slate-700">{f.answer}</p>
          </div>
        ))}
      </section>

      <section aria-labelledby="sources" className="space-y-3">
        <h2 id="sources" className="text-xl font-bold text-slate-900">Official sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          {TOILETRIES_SOURCES.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-sm text-slate-600">
          We are not affiliated with TSA. See how we check rules in our{" "}
          <Link href="/editorial-policy" className="text-blue-700 underline">Editorial Policy</Link>.
        </p>
      </section>
    </article>
  );
}
