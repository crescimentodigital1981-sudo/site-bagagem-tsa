import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of use for ${SITE_NAME}, a free guide to TSA carry-on and checked bag rules.`,
};

export default function TermsPage() {
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4">
      <h1 className="text-3xl font-extrabold text-slate-900">Terms of Use</h1>
      <p className="text-slate-700 leading-relaxed">
        By using {SITE_NAME}, you agree to these terms. If you do not agree,
        please do not use the site.
      </p>

      <h2 className="text-xl font-bold text-slate-900">Use of the site</h2>
      <p className="text-slate-700 leading-relaxed">
        {SITE_NAME} is a free informational guide to U.S. airport security and
        baggage rules. You may read and share links to our pages for personal,
        non-commercial use. You may not copy, republish, or scrape our content
        in bulk without written permission.
      </p>

      <h2 className="text-xl font-bold text-slate-900">No official guidance</h2>
      <p className="text-slate-700 leading-relaxed">
        Our guides are general information, not official TSA, FAA, or airline
        guidance. Rules can change and the final decision at the checkpoint
        always rests with the TSA officer on duty. Please read our{" "}
        <Link href="/disclaimer" className="text-blue-700 hover:underline">
          Disclaimer
        </Link>{" "}
        and confirm important items with official sources before you travel.
      </p>

      <h2 className="text-xl font-bold text-slate-900">Third-party links</h2>
      <p className="text-slate-700 leading-relaxed">
        Some pages link to third-party websites, including Amazon. We do not
        control those sites and are not responsible for their content,
        products, prices, or policies. Some of these links are affiliate links;
        see our{" "}
        <Link href="/affiliate-disclosure" className="text-blue-700 hover:underline">
          Affiliate Disclosure
        </Link>
        .
      </p>

      <h2 className="text-xl font-bold text-slate-900">Limitation of liability</h2>
      <p className="text-slate-700 leading-relaxed">
        The site is provided &quot;as is&quot; without warranties of any kind.
        {" "}{SITE_NAME} is not liable for any loss, confiscated item, missed
        flight, or other damage that results from relying on the information
        on this site.
      </p>

      <h2 className="text-xl font-bold text-slate-900">Changes to these terms</h2>
      <p className="text-slate-700 leading-relaxed">
        We may update these terms from time to time. The current version is
        always available on this page.
      </p>

      <h2 className="text-xl font-bold text-slate-900">Contact</h2>
      <p className="text-slate-700 leading-relaxed">
        Questions about these terms? Visit our{" "}
        <Link href="/contact" className="text-blue-700 hover:underline">
          Contact page
        </Link>
        .
      </p>
    </article>
  );
}
