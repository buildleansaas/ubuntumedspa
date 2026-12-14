import type { CatalogItemConfig } from "config/commerce-catalog";
import { EAR_PIERCING_VISIT_LENGTH } from "lib/ear-piercing-booking";
import { cashCardProse, formatUsdShort } from "lib/price";
import { BOOKING_PHONE_DISPLAY } from "lib/text-to-book";

/**
 * A few self-contained facts sentences for the top of each procedure page: what it is and its price, who provides it
 * and where, how long a visit takes (only where the site already states it), and how to book.
 * AI answers quote single sentences near the top of a page; this puts the facts they need there.
 * Prices come from the catalog, so they never drift from checkout; the wording matches each page's own pricing copy
 * ("starts at" for hyperhidrosis, "per credit block ... your total depends" for Xeomin).
 * Uses the catalog item's name, so the Botox-alternative page says "Xeomin" (the clinic does not offer Botox).
 * ubuntumedspa#204.
 */
export const CLINIC_PROVIDER = "Jenny Brady, MSN, RN, CPNP, PMHS";
export const CLINIC_STREET = "3900 Powhatan Parkway";

type HeroCatalogItem = Pick<CatalogItemConfig, "name" | "slug" | "displayPrice" | "cashAmountCents">;

// Visit lengths the site already states: piercing (Austin, 2026-12-14, #204) and Xeomin (the Xeomin FAQ,
// "typically taking about 10-20 minutes"). Every other service has no stated length, so none is added.
const VISIT_LENGTH: Record<string, string> = {
  "blomdahl-ear-piercing": `An ear piercing visit takes ${EAR_PIERCING_VISIT_LENGTH}.`,
  xeomin: "A Xeomin treatment typically takes about 10 to 20 minutes.",
};

function priceSentence(item: HeroCatalogItem): string {
  switch (item.slug) {
    case "xeomin":
      return `${item.name} at Williamsburg Med Spa is priced in ${formatUsdShort(item.cashAmountCents)} credit blocks: ${cashCardProse(item.cashAmountCents, "per block")}; your total depends on the areas treated and your dosing plan.`;
    case "hyperhidrosis-treatment":
      return `${item.name} at Williamsburg Med Spa starts at ${cashCardProse(item.cashAmountCents)} for one treatment visit.`;
    default:
      return `${item.name} at Williamsburg Med Spa: ${item.displayPrice}.`;
  }
}

export function heroFactsLine(catalogItem: HeroCatalogItem | undefined | null): string | null {
  if (!catalogItem) return null;
  const parts = [
    priceSentence(catalogItem),
    `It is provided by ${CLINIC_PROVIDER}, at ${CLINIC_STREET} in Williamsburg, VA.`,
    VISIT_LENGTH[catalogItem.slug],
    `Text or call ${BOOKING_PHONE_DISPLAY} to book a visit or a consultation.`,
  ];
  return parts.filter(Boolean).join(" ");
}
