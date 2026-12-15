import Link from "next/link";
import SearchBox, { type SearchEntry } from "@/components/SearchBox";
import { allItems, getAllCategories, type TsaStatus } from "@/lib/items";

function StatusPill({ status }: { status: TsaStatus }) {
  const styles: Record<TsaStatus, string> = {
    YES: "bg-emerald-100 text-emerald-800",
    LIMITED: "bg-amber-100 text-amber-800",
    NO: "bg-rose-100 text-rose-800",
  };

  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${styles[status]}`}>
      {status}
    </span>
  );
}

// Most searched items (from Search Console). Edit this list to change the home page picks.
const POPULAR_SLUGS = [
  "alcohol",
  "lotion",
  "power-bank",
  "hair-straightener",
  "prescription-medication",
  "laptop",
  "razor",
  "shampoo",
  "sunscreen",
  "toothpaste",
  "deodorant",
  "baby-formula",
  "vape-e-cigarette",
  "lighters",
  "pocket-knife",
  "scissors",
  "protein-powder",
  "cough-syrup-cold-meds",
];

const KEY_RULES: { title: string; text: string; href: string; source: string }[] = [
  {
    title: "Liquids: the 3-1-1 rule",
    text: "In your carry-on, liquids, gels, creams, pastes and aerosols must be in containers of 3.4 oz (100 ml) or less, all in one quart-sized bag per passenger. Bigger containers go in checked bags.",
    href: "https://www.tsa.gov/travel/security-screening/liquids-aerosols-gels-rule",
    source: "TSA Liquids Rule",
  },
  {
    title: "Spare batteries and power banks",
    text: "Spare lithium batteries, power banks and portable chargers must be carried on and cannot be checked. Lithium-ion batteries over 160 Wh are forbidden.",
    href: "https://www.faa.gov/hazmat/packsafe/airline-passengers-and-batteries",
    source: "FAA PackSafe",
  },
  {
    title: "Medication",
    text: "Medically necessary liquids, medications and creams over 3.4 oz are allowed in your carry-on in reasonable quantities. Tell the officer and screen them separately.",
    href: "https://www.tsa.gov/travel/frequently-asked-questions",
    source: "TSA FAQ",
  },
  {
    title: "Food",
    text: "Solid food can go in carry-on or checked bags. Food you can spill, spread, spray, pump or pour follows the 3-1-1 rule in your carry-on.",
    href: "https://www.tsa.gov/travel/security-screening/whatcanibring/items/solid-foods",
    source: "TSA Solid Foods",
  },
  {
    title: "Formula and breast milk",
    text: "Formula, breast milk, toddler drinks and baby food are allowed over 3.4 oz in your carry-on and do not need to fit in the quart-sized bag.",
    href: "https://www.tsa.gov/travel/tsa-cares/traveling-children",
    source: "TSA Traveling with Children",
  },
  {
    title: "The officer decides",
    text: "Even if an item is generally allowed, the TSA officer at the checkpoint makes the final decision, for example if it alarms during screening.",
    href: "https://www.tsa.gov/travel/security-screening/whatcanibring/all-list",
    source: "TSA What Can I Bring?",
  },
];

export default function HomePage() {
  const categories = getAllCategories();
  const searchEntries: SearchEntry[] = allItems.map((item) => ({
    slug: item.slug,
    name: item.name,
    category: item.category,
    carryOnStatus: item.carryOnStatus,
    checkedStatus: item.checkedStatus,
  }));
  const popular = POPULAR_SLUGS.map((slug) => allItems.find((i) => i.slug === slug)).filter(
    (i): i is (typeof allItems)[number] => Boolean(i)
  );

  return (
    <div className="space-y-12">
      <section className="text-center space-y-4 py-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Can I Bring This on a Plane?
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
          Search {allItems.length} items and see in seconds whether they can go in your
          carry-on or checked bag, with the rule explained in plain English and a link to
          the official source.
        </p>
        <div className="max-w-2xl mx-auto pt-2 text-left">
          <SearchBox items={searchEntries} />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">The 6 Rules That Answer Most Questions</h2>
        <p className="text-slate-700 leading-relaxed">
          Most items fall under a handful of TSA and FAA rules. Learn these and you will
          know the answer for most of your packing list before you search.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {KEY_RULES.map((rule) => (
            <div key={rule.title} className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
              <h3 className="font-semibold text-slate-900">{rule.title}</h3>
              <p className="text-sm text-slate-700 leading-relaxed">{rule.text}</p>
              <a
                href={rule.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-700 underline"
              >
                Source: {rule.source}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Browse by Category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="bg-white border border-slate-200 rounded-xl p-4 hover:border-blue-400 hover:shadow-sm transition flex items-center justify-between"
            >
              <span className="font-semibold text-slate-900">{cat.name}</span>
              <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                {cat.count} {cat.count === 1 ? "item" : "items"}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Most Searched Items</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {popular.map((item) => (
            <Link
              key={item.slug}
              href={`/can-i-bring/${item.slug}`}
              className="bg-white border border-slate-200 rounded-xl p-4 hover:border-blue-400 hover:shadow-sm transition space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-semibold text-slate-900">{item.name}</h3>
                <span className="text-xs text-slate-500">{item.category}</span>
              </div>
              <p className="text-sm text-slate-600 line-clamp-2">{item.shortAnswer}</p>
              <div className="flex items-center gap-3 pt-1 text-xs text-slate-700">
                <span className="flex items-center gap-1">
                  Carry-On: <StatusPill status={item.carryOnStatus} />
                </span>
                <span className="flex items-center gap-1">
                  Checked: <StatusPill status={item.checkedStatus} />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <p className="text-sm text-slate-600">
          Looking for something else? Use the search box above or open a category to see
          every item.
        </p>
      </section>
    </div>
  );
}
