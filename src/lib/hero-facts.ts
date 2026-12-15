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

// Visit lengths. Sourced: piercing (Austin, 2026-12-14, #204), Xeomin (its FAQ, "typically taking about 10-20
// minutes") and the PRP Face Lift (its FAQ, "usually takes about an hour"). The rest are approximations Austin asked
// for on 2026-12-14 (#204), written as "about" and waiting on Jenny's confirmation; change them when she answers.
const VISIT_LENGTH: Record<string, string> = {
  "blomdahl-ear-piercing": `An ear piercing visit takes ${EAR_PIERCING_VISIT_LENGTH}.`,
  xeomin: "A Xeomin treatment typically takes about 10 to 20 minutes.",
  "prp-face-lift": "A visit usually takes about an hour, including preparation and the treatment itself.",
  "hyperhidrosis-treatment": "A visit usually takes about 30 to 45 minutes.",
  "b12-injections": "A visit usually takes about 5 to 10 minutes.",
  "prp-facial": "A visit usually takes about an hour.",
  "prp-hair-restoration": "A visit usually takes about an hour.",
  "prp-breast-lift": "A visit usually takes about an hour.",
  "joint-restoration": "A visit usually takes about 30 to 60 minutes.",
  "oh-shot": "A visit usually takes about an hour.",
  "pe-shot": "A visit usually takes about an hour.",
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

// Services with no published price (asked of Jenny on #204). Their facts line says how to get the price and asserts
// nothing else: the same wording as /about ("Text or call ... for the price") and the page's "consultation-based" copy.
const CONSULTATION_PRICED: Record<string, string> = {
  "microneedling-with-prp": "Microneedling with PRP",
};

// AI answers (ubuntumedspa#204 run r1, 2026-12-14) listed a toxin brand the clinic doesn't carry, and fillers, among
// its services. The Botox-alternative page's facts line says plainly what it does not offer, in /about's words.
export const NOT_OFFERED_SENTENCE = "Williamsburg Med Spa does not offer Botox® brand or dermal fillers.";

/**
 * pageSlug is the procedure page's own slug: it differs from the catalog slug on /procedures/botox (which sells the
 * Xeomin item), and it names consultation-priced pages that have no catalog item.
 */
export function heroFactsLine(catalogItem: HeroCatalogItem | undefined | null, pageSlug?: string): string | null {
  const provider = `It is provided by ${CLINIC_PROVIDER}, at ${CLINIC_STREET} in Williamsburg, VA.`;
  if (!catalogItem) {
    const name = pageSlug ? CONSULTATION_PRICED[pageSlug] : undefined;
    if (!name) return null;
    return [
      `${name} at Williamsburg Med Spa is a consultation-based service.`,
      provider,
      `Text or call ${BOOKING_PHONE_DISPLAY} for the price or to book a consultation.`,
    ].join(" ");
  }
  // The not-offered sentence goes last, so "It is provided by…" never follows the brand it says is not offered.
  const parts = [
    priceSentence(catalogItem),
    provider,
    VISIT_LENGTH[catalogItem.slug],
    `Text or call ${BOOKING_PHONE_DISPLAY} to book a visit or a consultation.`,
    pageSlug === "botox" ? NOT_OFFERED_SENTENCE : undefined,
  ];
  return parts.filter(Boolean).join(" ");
}
