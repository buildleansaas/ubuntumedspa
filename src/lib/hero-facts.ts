import type { CatalogItemConfig } from "config/commerce-catalog";
import { EAR_PIERCING_VISIT_LENGTH } from "lib/ear-piercing-booking";
import { BOOKING_PHONE_DISPLAY } from "lib/text-to-book";

/**
 * One self-contained facts sentence for the top of each procedure page: what it is, the price
 * (the catalog's own cash-first label, so it never drifts from checkout), who, where and how to book.
 * AI answers quote single sentences near the top of a page; this puts the facts they need there.
 * Uses the catalog item's name, so the Botox-alternative page says "Xeomin" (the clinic does not offer Botox).
 * ubuntumedspa#204.
 */
export const CLINIC_PROVIDER = "Jenny Brady, MSN, RN, CPNP, PMHS";
export const CLINIC_STREET = "3900 Powhatan Parkway";

export function heroFactsLine(catalogItem: Pick<CatalogItemConfig, "name" | "slug" | "displayPrice"> | undefined): string | null {
  if (!catalogItem) return null;
  const visitLength = catalogItem.slug === "blomdahl-ear-piercing" ? ` A visit takes ${EAR_PIERCING_VISIT_LENGTH}.` : "";
  return `${catalogItem.name} at Williamsburg Med Spa: ${catalogItem.displayPrice}.${visitLength} With ${CLINIC_PROVIDER}, at ${CLINIC_STREET} in Williamsburg, VA. Text or call ${BOOKING_PHONE_DISPLAY} to book.`;
}
