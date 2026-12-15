export interface OfficialSource {
  label: string;
  url: string;
}

const TSA_ALL_LIST: OfficialSource = {
  label: "TSA - What Can I Bring? Complete list",
  url: "https://www.tsa.gov/travel/security-screening/whatcanibring/all-list",
};
const TSA_LIQUIDS: OfficialSource = {
  label: "TSA - Liquids, Aerosols, and Gels Rule (3-1-1)",
  url: "https://www.tsa.gov/travel/security-screening/liquids-aerosols-gels-rule",
};
const TSA_FAQ: OfficialSource = {
  label: "TSA - Frequently Asked Questions (medications, powders, food)",
  url: "https://www.tsa.gov/travel/frequently-asked-questions",
};
const TSA_SOLID_FOOD: OfficialSource = {
  label: "TSA - Solid Foods",
  url: "https://www.tsa.gov/travel/security-screening/whatcanibring/items/solid-foods",
};
const TSA_CHILDREN: OfficialSource = {
  label: "TSA - Traveling with Children",
  url: "https://www.tsa.gov/travel/tsa-cares/traveling-children",
};
const FAA_PACKSAFE: OfficialSource = {
  label: "FAA - PackSafe (hazardous materials in baggage)",
  url: "https://www.faa.gov/hazmat/packsafe",
};
const FAA_BATTERIES: OfficialSource = {
  label: "FAA - Airline Passengers and Batteries",
  url: "https://www.faa.gov/hazmat/packsafe/airline-passengers-and-batteries",
};
const FAA_DEVICES: OfficialSource = {
  label: "FAA - Portable Electronic Devices Containing Batteries",
  url: "https://www.faa.gov/hazmat/packsafe/portable-electronic-devices-with-batteries",
};
const CBP_AGRICULTURE: OfficialSource = {
  label: "CBP - Bringing Agricultural Products Into the United States",
  url: "https://www.cbp.gov/travel/clearing-cbp/bringing-agricultural-products-united-states",
};

const BY_CATEGORY: Record<string, OfficialSource[]> = {
  electronics: [TSA_ALL_LIST, FAA_BATTERIES, FAA_DEVICES],
  "toiletries-grooming": [TSA_ALL_LIST, TSA_LIQUIDS, FAA_PACKSAFE],
  "food-drink": [TSA_ALL_LIST, TSA_SOLID_FOOD, TSA_LIQUIDS, CBP_AGRICULTURE],
  "health-medications": [TSA_ALL_LIST, TSA_FAQ, TSA_LIQUIDS],
  "baby-kids-travel": [TSA_ALL_LIST, TSA_CHILDREN, TSA_LIQUIDS],
  "personal-gear": [TSA_ALL_LIST, FAA_PACKSAFE],
  "travel-comfort-sleep": [TSA_ALL_LIST, TSA_LIQUIDS, FAA_PACKSAFE],
  "sports-tools-outdoor": [TSA_ALL_LIST, FAA_PACKSAFE],
};

export function getOfficialSources(categorySlug: string): OfficialSource[] {
  return BY_CATEGORY[categorySlug] ?? [TSA_ALL_LIST, FAA_PACKSAFE];
}

/** Short, factual intro shown on each category page. Every rule here is linked in getOfficialSources. */
export const CATEGORY_INTROS: Record<string, string> = {
  electronics:
    "Most personal electronics can fly, but the battery decides where they go. The FAA says spare lithium batteries, power banks and portable chargers must be carried on and cannot be checked. Lithium-ion batteries up to 100 Wh are allowed, 101-160 Wh need airline approval, and anything over 160 Wh is forbidden. Devices with installed lithium batteries can be checked only if they are fully powered off and protected from turning on.",
  "toiletries-grooming":
    "Toiletries are where most travelers get stopped. In carry-on bags, TSA's 3-1-1 rule limits liquids, gels, creams, pastes and aerosols to containers of 3.4 oz (100 ml) or less, all in one quart-sized bag per passenger. Larger containers go in checked bags.",
  "food-drink":
    "TSA allows solid food in carry-on and checked bags. Food that you can spill, spread, spray, pump or pour must follow the 3-1-1 rule in your carry-on, so jams, sauces, dips and drinks over 3.4 oz belong in checked bags. Flying into the US from abroad? CBP requires you to declare all food and agricultural items.",
  "health-medications":
    "TSA allows medically necessary liquids, medications and creams over 3.4 oz (100 ml) in your carry-on in reasonable quantities. Tell the officer and remove them from your bag for separate screening. Medication in pill or other solid form is allowed too. TSA recommends that medication be clearly labeled to make screening faster.",
  "baby-kids-travel":
    "TSA treats formula, breast milk, toddler drinks and baby food (including puree pouches) as medically necessary liquids, so they are allowed in quantities over 3.4 oz in your carry-on and do not need to fit in the quart-sized bag. Take them out for separate screening. TSA uses modified screening procedures for children 12 and under.",
  "personal-gear":
    "Everyday items like clothing, bags, books and accessories rarely cause problems. The exceptions are sharp objects, items that contain lithium batteries, and anything flammable or pressurized, which the FAA regulates as hazardous materials. Check each item below before you pack it.",
  "travel-comfort-sleep":
    "Pillows, blankets, eye masks and other comfort items are generally easy to fly with. Watch for liquids and gels (sleep sprays, cooling gels) that must follow the 3.4 oz rule in your carry-on, and for gadgets with lithium batteries, which follow the FAA battery rules.",
  "sports-tools-outdoor":
    "Sports gear, tools and camping equipment have the most restrictions. Many tools and items that could be used as weapons must go in checked bags, and fuels, gas cylinders, flares and other flammable or explosive items are forbidden in both carry-on and checked bags under FAA hazardous materials rules. Always check the exact item.",
};
