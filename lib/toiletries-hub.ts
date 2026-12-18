/**
 * Content for the toiletries and liquids chart at /category/toiletries-grooming.
 * Every limit below was read on the linked TSA pages on TOILETRIES_REVIEWED.
 */
export const TOILETRIES_SLUG = "toiletries-grooming";
export const TOILETRIES_REVIEWED = "2026-12-18";
export const TOILETRIES_REVIEWED_LABEL = "December 18, 2026";

const TSA_LIQUIDS = "https://www.tsa.gov/travel/security-screening/liquids-aerosols-gels-rule";
const TSA_LIST = "https://www.tsa.gov/travel/security-screening/whatcanibring/all-list";
const TSA_FAQ = "https://www.tsa.gov/travel/frequently-asked-questions";

export interface KeyLimit {
  what: string;
  limit: string;
  where: string;
  source: string;
  href: string;
}

export const KEY_LIMITS: KeyLimit[] = [
  {
    what: "Liquid, gel, cream, paste or aerosol",
    limit: "3.4 oz (100 ml) or less per container",
    where: "Carry-on",
    source: "TSA liquids rule",
    href: TSA_LIQUIDS,
  },
  {
    what: "All of those containers together",
    limit: "One quart-sized bag",
    where: "Carry-on",
    source: "TSA liquids rule",
    href: TSA_LIQUIDS,
  },
  {
    what: "Powder",
    limit: "Over 12 oz (350 ml) goes in a separate bin for X-ray",
    where: "Carry-on",
    source: "TSA complete list",
    href: TSA_LIST,
  },
  {
    what: "Aerosols, perfume, nail polish and other restricted toiletries, each container",
    limit: "18 oz (0.5 kg) or 17 fl oz (500 ml)",
    where: "Checked bag",
    source: "TSA complete list",
    href: TSA_LIST,
  },
  {
    what: "All of those restricted toiletries together, per person",
    limit: "70 oz (2 kg) or 68 fl oz (2 L)",
    where: "Checked bag",
    source: "TSA complete list",
    href: TSA_LIST,
  },
];

export const TOILETRY_GROUPS: { id: string; title: string; intro: string; slugs: string[] }[] = [
  {
    id: "bath",
    title: "Soap, Bath and Body Care",
    intro: "Bars and dry tools are solids. Anything you squeeze, scoop or pour follows the 3.4 oz limit in a carry-on.",
    slugs: ["body-wash", "bar-soap", "lotion", "body-scrub-exfoliant", "bath-bombs-salts", "shower-cap-loofah", "dry-body-brush", "coconut-oil-jar", "vaseline-petroleum-jelly", "essential-oils-aromatherapy", "foot-cream-heel-balm", "foot-peel-mask-booties", "foot-pumice-sponge-block", "pumice-stone-foot-file", "self-tanner", "sunscreen", "after-sun-aloe-gel-tube", "bug-spray", "insect-repellent-spray"],
  },
  {
    id: "hair",
    title: "Hair Products and Tools",
    intro: "Check the can, not just the size: aerosol sprays have limits in checked bags too. Pump sprays count as liquids.",
    slugs: ["shampoo", "conditioner", "dry-shampoo", "hairspray-mousse", "aerosol-spray", "hair-texturizer-spray", "hair-gel-pomade", "hair-wax-clay-paste", "hair-wax-stick-flyaways", "hair-oil-serum", "hair-serum-silicone-dropper", "hair-dye-color-depositing", "hair-extensions-wigs", "hair-brush-comb", "detangling-hair-brush-wet", "hair-diffuser-silicone-travel", "hair-rollers-curlers", "curling-wand-travel", "bobby-pins", "hair-ties-elastic-bands", "hair-scrunchie-headband-clips"],
  },
  {
    id: "shaving",
    title: "Shaving and Hair Removal",
    intro: "The blade decides. TSA bans razor blades that are not in a cartridge from carry-on bags.",
    slugs: ["razor", "razor-blades-safety-loose", "facial-razor-dermaplaning", "eyebrow-razor-trimmer", "hair-trimmer", "epilator", "laser-hair-remover", "cold-wax-strips", "shaving-cream", "shaving-soap-puck-bowl", "shaving-brush-travel", "aftershave-balm", "razor-bump-relief-gel", "beard-oil-balm", "boar-bristle-beard-brush"],
  },
  {
    id: "dental",
    title: "Teeth and Mouth",
    intro: "Toothpaste and mouthwash count toward your liquids bag. Brushes, floss and retainers do not.",
    slugs: ["toothpaste", "toothbrush", "mouthwash", "floss-picks", "interdental-brushes-flossers", "tongue-scraper", "waterpik-water-flosser", "teeth-whitening-strips", "denture-adhesive", "retainer-mouthguard", "travel-toothbrush-case-vented"],
  },
  {
    id: "skincare",
    title: "Face and Skin Care",
    intro: "Serums, toners, creams and gels all go in the liquids bag. Wipes, patches and dry tools stay out of it.",
    slugs: ["face-wash-cleanser", "face-serum-retinol", "facial-toner-mist", "micellar-water", "makeup-remover", "cleansing-balm-solid-jar", "sheet-face-mask", "salicylic-acne-patches", "lip-balm", "lip-scrub-sugar-jar", "oil-blotting-papers", "konjac-sponge-facial", "facial-roller-gua-sha", "led-light-therapy-face-mask", "pimple-extractor-tool"],
  },
  {
    id: "makeup",
    title: "Makeup",
    intro: "Pressed powder, pencils and lipstick bullets are solids. Foundation, mascara and gloss are liquids.",
    slugs: ["foundation-liquid-makeup", "concealer-makeup", "mascara", "eyeliner-pencil-liquid", "lipstick", "lip-gloss", "lip-liner-pencil", "powder-blush-bronzer", "powder-eyeshadow-palette", "setting-spray-makeup", "makeup-brushes", "eyelash-curler", "false-eyelashes", "eyelash-glue-adhesive", "airbrush-makeup-machine"],
  },
  {
    id: "fragrance",
    title: "Deodorant and Fragrance",
    intro: "Stick deodorant has no size limit. Gel, roll-on and spray versions do.",
    slugs: ["deodorant", "perfume", "body-spray-mist", "cologne-sample-vials", "perfume-atomizer-empty", "duty-free-liquids-alcohol"],
  },
  {
    id: "nails",
    title: "Nails and Small Tools",
    intro: "Clippers, files and tweezers can go in either bag. Cover sharp ends in a checked bag.",
    slugs: ["nail-clippers", "nail-file", "cuticle-pusher", "tweezers", "nail-drill-e-file", "nail-polish", "hand-cream-cuticle-oil"],
  },
  {
    id: "wipes",
    title: "Wipes, Cotton and Period Care",
    intro: "These are dry or pre-moistened items, so most have no 3.4 oz limit.",
    slugs: ["wet-wipes", "baby-wipes", "makeup-wipes", "antibacterial-hand-wipes-travel", "bleach-cleaning-wipes", "cotton-swabs", "cotton-pads", "feminine-care-pads", "menstrual-cup-tampons", "toilet-seat-covers-travel"],
  },
  {
    id: "laundry",
    title: "Laundry, Mirrors and Everything Else",
    intro: "The extras that end up in a toiletry kit, plus a few liquids people forget to count.",
    slugs: [],
  },
];

export interface HubFaq {
  question: string;
  answer: string;
}

export const TOILETRIES_FAQS: HubFaq[] = [
  {
    question: "Can I bring a half-empty 8 oz bottle of shampoo in my carry-on?",
    answer:
      "No. TSA's limit is written for the container: 3.4 oz (100 ml) or less. An 8 oz bottle is over that, so pack it in your checked bag even if it is almost empty.",
  },
  {
    question: "Do solid toiletries go in the quart-sized bag?",
    answer:
      "No. The quart bag is for liquids, aerosols, gels, creams and pastes. TSA lists bar soap as allowed in both carry-on and checked bags, with no 3.4 oz note.",
  },
  {
    question: "Can I pack full-size toiletries in a checked bag?",
    answer:
      "Yes. TSA says containers over 3.4 oz belong in checked baggage. Aerosols and other restricted toiletries, such as perfume, nail polish and nail polish remover, still have a cap: 18 oz (0.5 kg) or 17 fl oz (500 ml) per container, and 70 oz (2 kg) or 68 fl oz (2 L) in total per person.",
  },
  {
    question: "What if I need a medicated cream or liquid over 3.4 oz?",
    answer:
      "TSA allows medically necessary liquids, medications and creams over 3.4 oz (100 ml) in a carry-on, in reasonable quantities for your trip. Declare them to the officer and take them out of your bag so they can be screened separately.",
  },
  {
    question: "Does makeup powder count as a liquid?",
    answer:
      "No. Powder makeup stays out of the liquids bag. If you carry more than 12 oz (350 ml), TSA wants it in a separate bin for X-ray, and officers may open the container.",
  },
  {
    question: "Can I keep duty-free perfume over 3.4 oz in my carry-on?",
    answer:
      "Only on an international connection into the United States. TSA requires that it was bought abroad, was sealed by the retailer in a transparent, tamper-evident bag, and comes with the original receipt dated within 48 hours. It still has to clear screening.",
  },
];

export const TOILETRIES_SOURCES = [
  { label: "TSA - Liquids, Aerosols, and Gels Rule", url: TSA_LIQUIDS },
  { label: "TSA - What Can I Bring? Complete List", url: TSA_LIST },
  { label: "TSA - Frequently Asked Questions (powders and medication)", url: TSA_FAQ },
];
