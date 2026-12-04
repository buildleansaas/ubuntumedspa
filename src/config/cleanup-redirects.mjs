/**
 * Permanent (308) redirects for pages retired on 2026-12-04, after the November 2026 core update.
 * The site keeps only pages about treatments the clinic offers, at its one location in Williamsburg:
 * - the five "alternatives" posts about treatments the clinic does not offer go to the closest real service;
 * - the town-name copies of service pages (/near/) fold into the main service page.
 * next.config.mjs spreads CLEANUP_REDIRECTS into redirects(); scripts/verify-seo.mjs checks each pair.
 */

export const RETIRED_ALTERNATIVES_POSTS = [
  ["/blog/hydrafacial-alternatives-in-williamsburg-va", "/procedures/prp-facial"],
  ["/blog/dysport-alternatives-in-williamsburg-va", "/procedures/botox"],
  ["/blog/sculptra-alternatives-in-williamsburg-va", "/procedures/prp-face-lift"],
  ["/blog/kybella-alternatives-in-williamsburg-va", "/procedures"],
  ["/blog/coolsculpting-alternatives-in-williamsburg-va", "/procedures"],
];

export const RETIRED_NEAR_PAGES = [
  ["/procedures/blomdahl-ear-piercing/near/williamsburg-va", "/procedures/blomdahl-ear-piercing"],
  ["/procedures/blomdahl-ear-piercing/near/yorktown-va", "/procedures/blomdahl-ear-piercing"],
  ["/procedures/blomdahl-ear-piercing/near/newport-news-va", "/procedures/blomdahl-ear-piercing"],
  ["/procedures/prp-breast-lift/near/newport-news-va", "/procedures/prp-breast-lift"],
  ["/procedures/prp-breast-lift/near/yorktown-va", "/procedures/prp-breast-lift"],
  ["/procedures/prp-face-lift/near/newport-news-va", "/procedures/prp-face-lift"],
  ["/procedures/prp-face-lift/near/yorktown-va", "/procedures/prp-face-lift"],
  ["/procedures/xeomin/near/newport-news-va", "/procedures/xeomin"],
  ["/procedures/xeomin/near/yorktown-va", "/procedures/xeomin"],
];

export const CLEANUP_REDIRECTS = [...RETIRED_ALTERNATIVES_POSTS, ...RETIRED_NEAR_PAGES];
