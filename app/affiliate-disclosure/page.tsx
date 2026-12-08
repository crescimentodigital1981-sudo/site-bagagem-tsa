import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/lib/config";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description: `How ${SITE_NAME} uses affiliate links, including the Amazon Associates Program.`,
};

export default function AffiliateDisclosurePage() {
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4">
      <h1 className="text-3xl font-extrabold text-slate-900">Affiliate Disclosure</h1>
      <p className="text-slate-700 leading-relaxed">
        {SITE_NAME} is a participant in the Amazon Services LLC Associates
        Program, an affiliate advertising program designed to provide a means
        for sites to earn advertising fees by advertising and linking to
        Amazon.com.
      </p>
      <p className="text-slate-700 leading-relaxed font-semibold">
        As an Amazon Associate I earn from qualifying purchases.
      </p>

      <h2 className="text-xl font-bold text-slate-900">How it works</h2>
      <p className="text-slate-700 leading-relaxed">
        Some pages include a &quot;Shop on Amazon&quot; button that opens an
        Amazon search for travel accessories related to that item, such as
        cases, pouches, or travel-size versions. If you buy something after
        clicking one of these links, we may earn a small commission. The price
        you pay does not change.
      </p>

      <h2 className="text-xl font-bold text-slate-900">Our rules are not for sale</h2>
      <p className="text-slate-700 leading-relaxed">
        Affiliate links never change what we say about TSA rules. Whether an
        item is allowed in your carry-on or checked bag is based only on
        publicly available TSA guidance, never on what we might earn. We do
        not accept payment to feature or rank any product.
      </p>

      <h2 className="text-xl font-bold text-slate-900">Questions</h2>
      <p className="text-slate-700 leading-relaxed">
        If you have questions about this disclosure, please visit our{" "}
        <Link href="/contact" className="text-blue-700 hover:underline">
          Contact page
        </Link>
        .
      </p>
    </article>
  );
}
