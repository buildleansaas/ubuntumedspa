import { formatUsdShort } from "./price";

/**
 * The "pick them if / pick us if" answer on the Botox-alternative page (ubuntumedspa#204, AEO run r1, 2026-12-14).
 * AI answers to "Botox alternatives near Williamsburg VA" and to wrinkle questions that named a toxin brand recommended
 * other clinics, so this says plainly when one of them is the better pick.
 *
 * Rival facts are only what each rival's own website said on the date below; update or remove them when they change:
 * - colonialaesthetic.com/aesthetics/neuromodulators/: Colonial Aesthetics & Wellness lists Botox, Dysport and Letybo
 *   ("Neuromodulators" page), "Starting at $13 / unit".
 * - ivyaestheticswellness.com (site menu): Ivy Aesthetics and Wellness Center lists BOTOX® Cosmetic and Dysport®.
 * No clinical comparison of the products here: that would be medical copy (T2).
 */
export const RIVAL_FACTS_READ_ON = "December 14, 2026";

export const BOTOX_BRAND_CHOICE_ANSWER =
  `Choose another clinic if you want Botox® itself or want to pick between several brands. In Williamsburg, Colonial Aesthetics & Wellness lists Botox®, Dysport® and Letybo® from $13 per unit, and Ivy Aesthetics and Wellness Center lists BOTOX® Cosmetic and Dysport® (as shown on their own websites on ${RIVAL_FACTS_READ_ON}). ` +
  `Choose Williamsburg Med Spa if Xeomin® suits you and you want nurse practitioner Jenny Brady to treat you, a posted cash price of ${formatUsdShort(25000)} per credit block, and an appointment on a weekday evening (6 to 8 p.m.) or a weekend.`;
