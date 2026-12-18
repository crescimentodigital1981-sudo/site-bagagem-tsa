import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  allItems,
  getItemBySlug,
  getRelatedItems,
  type TsaStatus,
} from "@/lib/items";
import { AMAZON_TAG, SITE_NAME, SITE_URL } from "@/lib/config";
import { getOfficialSources } from "@/lib/sources";
import { TOILETRIES_SLUG } from "@/lib/toiletries-hub";

export const dynamicParams = false;

export function generateStaticParams() {
  const list = Array.isArray(allItems) ? allItems : [];
  return list
    .filter((item) => item && typeof item.slug === "string" && item.slug.length > 0)
    .map((item) => ({
      slug: item.slug,
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getItemBySlug(slug);
  if (!item) return {};

  const url = `${SITE_URL}/can-i-bring/${item.slug}`;
  const description =
    item.shortAnswer ||
    (item as unknown as { quickAnswer?: string }).quickAnswer ||
    (item as unknown as { summary?: string }).summary ||
    `TSA carry-on and checked bag rules for ${item.name}.`;

  return {
    title: `Can You Bring ${item.name} on a Plane? (TSA Rules)`,
    description,
    alternates: {
      canonical: url,
    },
  };
}

function StatusCard({
  title,
  status,
}: {
  title: string;
  status: TsaStatus;
}) {
  const safeStatus: TsaStatus =
    status === "YES" || status === "LIMITED" || status === "NO"
      ? status
      : "LIMITED";

  const styles: Record<TsaStatus, { bg: string; badge: string; text: string }> = {
    YES: {
      bg: "bg-emerald-50 border-emerald-200",
      badge: "bg-emerald-600 text-white",
      text: "Allowed",
    },
    LIMITED: {
      bg: "bg-amber-50 border-amber-200",
      badge: "bg-amber-500 text-white",
      text: "Allowed with Restrictions",
    },
    NO: {
      bg: "bg-rose-50 border-rose-200",
      badge: "bg-rose-600 text-white",
      text: "Not Allowed",
    },
  };

  const style = styles[safeStatus];

  return (
    <div className={`rounded-xl border p-5 ${style.bg}`}>
      <p className="text-sm font-medium text-slate-600">{title}</p>
      <div className="mt-2 flex items-center gap-2">
        <span className={`px-3 py-1 rounded-full text-sm font-bold ${style.badge}`}>
          {safeStatus}
        </span>
        <span className="text-sm font-medium text-slate-800">{style.text}</span>
      </div>
    </div>
  );
}

export default async function ItemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getItemBySlug(slug);

  if (!item) {
    notFound();
  }

  const rawItem = item as unknown as {
    shortAnswer?: string;
    quickAnswer?: string;
    summary?: string;
    tsaRuleDetail?: string;
    keyRules?: string[];
    packingTip?: string;
    tips?: string[];
    carryOnStatus?: TsaStatus;
    carryOnAllowed?: boolean;
    checkedStatus?: TsaStatus;
    checkedAllowed?: boolean;
    faqs?: Array<{ question: string; answer: string }>;
    relatedSlugs?: string[];
    amazonKeyword?: string;
  };

  const shortAnswerText =
    rawItem.shortAnswer ||
    rawItem.quickAnswer ||
    rawItem.summary ||
    `Check current TSA screening rules for ${item.name}.`;

  const carryStatus: TsaStatus =
    rawItem.carryOnStatus || (rawItem.carryOnAllowed === false ? "NO" : "YES");

  const checkedStatus: TsaStatus =
    rawItem.checkedStatus || (rawItem.checkedAllowed === false ? "NO" : "YES");

  const ruleDetailText =
    rawItem.tsaRuleDetail ||
    rawItem.summary ||
    (Array.isArray(rawItem.keyRules) && rawItem.keyRules.length > 0
      ? rawItem.keyRules.join(" ")
      : `TSA screening rules apply to ${item.name} in carry-on and checked luggage.`);

  const packingTipText =
    rawItem.packingTip ||
    (Array.isArray(rawItem.tips) && rawItem.tips.length > 0
      ? rawItem.tips.join(" ")
      : `Keep ${item.name} easy to access or packed securely for airport screening.`);

  const faqsList = Array.isArray(rawItem.faqs)
    ? rawItem.faqs.filter((f) => f && f.question && f.answer)
    : [];

  const relatedItems = Array.isArray(rawItem.relatedSlugs)
    ? getRelatedItems(rawItem.relatedSlugs)
    : [];

  const keyword = rawItem.amazonKeyword || `${item.name} travel essentials`;
  const bothBanned = carryStatus === "NO" && checkedStatus === "NO";
  const officialSources = getOfficialSources(item.categorySlug);
  const amazonUrl = `https://www.amazon.com/s?k=${encodeURIComponent(
    keyword
  )}&tag=${AMAZON_TAG}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: item.category,
        item: `${SITE_URL}/category/${item.categorySlug}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: item.name,
        item: `${SITE_URL}/can-i-bring/${item.slug}`,
      },
    ],
  };

  const faqSchema =
    faqsList.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqsList.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <article className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 flex flex-wrap gap-1">
        <Link href="/" className="hover:text-slate-900">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/category/${item.categorySlug}`}
          className="hover:text-slate-900"
        >
          {item.category}
        </Link>
        <span>/</span>
        <span className="text-slate-900 font-medium">{item.name}</span>
      </nav>

      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Can You Bring {item.name} on a Plane?
        </h1>
        <p className="text-lg text-slate-700 bg-white border border-slate-200 rounded-xl p-4">
          <strong className="text-slate-900">Quick Answer:</strong>{" "}
          {shortAnswerText}
        </p>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <StatusCard title="Carry-On Bag" status={carryStatus} />
        <StatusCard title="Checked Bag" status={checkedStatus} />
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">
          What the TSA Rules Say About {item.name}
        </h2>
        <p className="text-slate-700 leading-relaxed">{ruleDetailText}</p>
        {item.categorySlug === TOILETRIES_SLUG && (
          <p className="text-slate-700 leading-relaxed">
            Packing more than one product?{" "}
            <Link
              href={`/category/${TOILETRIES_SLUG}`}
              className="text-blue-700 underline"
            >
              Check any container size in our toiletries and liquids chart
            </Link>
            .
          </p>
        )}
      </section>

      <section className="bg-blue-50 border border-blue-200 rounded-xl p-6 space-y-4">
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-slate-900">Packing Tip</h2>
          <p className="text-slate-700 leading-relaxed">{packingTipText}</p>
        </div>
        <div>
          <a
            href={amazonUrl}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg bg-amber-400 hover:bg-amber-500 text-slate-950 font-semibold px-5 py-3 text-sm transition shadow-sm"
          >
            {bothBanned ? "Travel-friendly alternative on Amazon" : "Shop on Amazon"}: {keyword} →
          </a>
          <p className="text-xs text-slate-500 mt-2">
            Affiliate link: we may earn a small commission at no extra cost to you.{" "}
            <Link href="/affiliate-disclosure" className="underline">Learn more</Link>.
          </p>
        </div>
      </section>

      {faqsList.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqsList.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-1.5"
              >
                <h3 className="font-semibold text-slate-900">{faq.question}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Official Sources</h2>
        <p className="text-sm text-slate-700 leading-relaxed">
          We check this page against the official government sources below. Rules can
          change and the TSA officer at the checkpoint always makes the final decision,
          so confirm on these pages before you fly.{" "}
          <Link href="/editorial-policy" className="underline">How we research and update our guides</Link>.
        </p>
        <ul className="list-disc pl-5 space-y-1 text-sm">
          {officialSources.map((src) => (
            <li key={src.url}>
              <a href={src.url} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                {src.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      {relatedItems.length > 0 && (
        <section className="space-y-4 pt-4 border-t border-slate-200">
          <h2 className="text-xl font-bold text-slate-900">
            Related TSA Items
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {relatedItems.map((rel) => (
              <Link
                key={rel.slug}
                href={`/can-i-bring/${rel.slug}`}
                className="bg-white border border-slate-200 rounded-xl p-4 hover:border-blue-400 transition flex items-center justify-between"
              >
                <span className="font-medium text-slate-900">{rel.name}</span>
                <span className="text-xs text-blue-700 font-semibold">
                  View Rules →
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
