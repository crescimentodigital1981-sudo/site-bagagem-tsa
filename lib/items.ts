import fs from "node:fs";
import path from "node:path";
import baseItemsData from "@/data/items.json";

export type TsaStatus = "YES" | "LIMITED" | "NO";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TravelItem {
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  carryOnStatus: TsaStatus;
  checkedStatus: TsaStatus;
  shortAnswer: string;
  tsaRuleDetail: string;
  packingTip: string;
  amazonKeyword: string;
  relatedSlugs: string[];
  faqs: FaqItem[];
}

function makeSafeSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function loadAllTravelItems(): TravelItem[] {
  const seenSlugs = new Set<string>();
  const merged: TravelItem[] = [];

  const addUniqueItems = (list: unknown) => {
    if (!Array.isArray(list)) return;
    for (const raw of list) {
      if (!raw || typeof raw !== "object") continue;
      const item = raw as TravelItem;
      if (!item.slug || seenSlugs.has(item.slug)) continue;

      const safeCategory =
        typeof item.category === "string" && item.category.trim().length > 0
          ? item.category.trim()
          : "Personal & Gear";

      const safeCategorySlug =
        typeof item.categorySlug === "string" && item.categorySlug.trim().length > 0
          ? makeSafeSlug(item.categorySlug)
          : makeSafeSlug(safeCategory);

      seenSlugs.add(item.slug);
      merged.push({
        ...item,
        category: safeCategory,
        categorySlug: safeCategorySlug || "personal-and-gear",
        relatedSlugs: Array.isArray(item.relatedSlugs)
          ? item.relatedSlugs.filter((s) => s && s !== item.slug)
          : [],
      });
    }
  };

  // 1. Carrega primeiro a base original (300+ itens atuais)
  addUniqueItems(baseItemsData);

  // 2. Lê automaticamente qualquer ficheiro .json extra na pasta /data (ex: lote-02.json)
  const dataDir = path.join(process.cwd(), "data");
  if (fs.existsSync(dataDir)) {
    const extraFiles = fs
      .readdirSync(dataDir)
      .filter((file) => file.endsWith(".json") && file !== "items.json")
      .sort((a, b) => a.localeCompare(b));

    for (const file of extraFiles) {
      try {
        const fullPath = path.join(dataDir, file);
        const content = fs.readFileSync(fullPath, "utf-8");
        const parsed = JSON.parse(content);
        addUniqueItems(parsed);
      } catch (err) {
        console.error(`Error reading batch file ${file}:`, err);
      }
    }
  }

  return merged;
}

export const allItems: TravelItem[] = loadAllTravelItems();

export function getItemBySlug(slug: string): TravelItem | undefined {
  return allItems.find((item) => item.slug === slug);
}

export function getItemsByCategory(categorySlug: string): TravelItem[] {
  return allItems.filter((item) => item.categorySlug === categorySlug);
}

export function getAllCategories(): { name: string; slug: string; count: number }[] {
  const map = new Map<string, { name: string; slug: string; count: number }>();
  for (const item of allItems) {
    if (!item.categorySlug) continue;
    const existing = map.get(item.categorySlug);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(item.categorySlug, {
        name: item.category,
        slug: item.categorySlug,
        count: 1,
      });
    }
  }
  return Array.from(map.values());
}

export function getRelatedItems(slugs: string[]): TravelItem[] {
  if (!Array.isArray(slugs)) return [];
  return slugs
    .map((slug) => getItemBySlug(slug))
    .filter((item): item is TravelItem => Boolean(item));
}
