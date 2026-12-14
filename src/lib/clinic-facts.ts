import { getCatalogConfigBySlug } from "config/commerce-catalog";
import { procedures } from "data";
import { BOOKING_PHONE_DISPLAY } from "lib/text-to-book";

/**
 * The clinic's facts in one place, for /about (ubuntumedspa#204, Austin 2026-12-14). Every line repeats
 * something the site already says elsewhere; prices come from the commerce catalog so they never drift.
 */
export const CLINIC = {
  name: "Williamsburg Med Spa",
  provider: "Jenny Brady, MSN, RN, CPNP, PMHS",
  street: "3900 Powhatan Parkway",
  cityLine: "Williamsburg, VA 23188",
  phone: BOOKING_PHONE_DISPLAY,
  hours: [
    { days: "Monday to Friday", time: "6:00 to 8:00 p.m." },
    { days: "Saturday and Sunday", time: "10:00 a.m. to 6:00 p.m." },
  ],
  // Same towns as the homepage's "Does Williamsburg Med Spa serve nearby areas?" answer.
  areas: ["Williamsburg", "James City County", "Kingsmill", "New Town", "Yorktown", "Newport News", "Toano", "Norge", "Lightfoot", "Ford's Colony"],
} as const;

// The /locations answer to "Does Williamsburg Med Spa travel to patients?", word for word.
export const TRAVEL_ANSWER =
  "Yes. Mobile Med Spa availability extends beyond these listed locations and can be arranged across Virginia. For parties, private events, and select special opportunities, destination travel may also be available worldwide by request.";

export type PricedService = { name: string; href: string; price: string };

/** Every published procedure with its catalog price, once each (the Botox-alternative page shares Xeomin's item). */
export function pricedServices(): PricedService[] {
  const seen = new Set<string>();
  const out: PricedService[] = [];
  for (const procedure of procedures as any[]) {
    if ("published" in procedure && procedure.published === false) continue;
    const item = getCatalogConfigBySlug(procedure.catalogSlug || procedure.slug);
    if (!item) {
      out.push({ name: procedure.name, href: `/procedures/${procedure.slug}`, price: "Price set at your consultation" });
      continue;
    }
    if (seen.has(item.slug)) continue;
    seen.add(item.slug);
    out.push({ name: item.name, href: `/procedures/${item.slug}`, price: item.displayPrice });
  }
  return out;
}
