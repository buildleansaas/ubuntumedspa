import assert from "node:assert/strict";
import test from "node:test";

import { EAR_PIERCING_PRICES } from "config/commerce-catalog";
import { earPiercingIntentPages } from "lib/ear-piercing-intents";
import { BOOKING_PHONE_DISPLAY } from "lib/text-to-book";

test("infant and kids piercing intro states price, place and booking up front", () => {
  const children = earPiercingIntentPages.find((page) => page.slug === "children");
  assert.ok(children, "children intent page exists");
  const intro = children.audience;
  // The original opening sentence is kept word for word; the facts are appended after it.
  assert.ok(
    intro.startsWith(
      "For parents planning a baby's or child's first earrings who want a calm, private appointment with a pediatric nurse practitioner instead of a busy retail counter. ",
    ),
    intro,
  );
  // Cash first, card second (medspa cash-price rule), both from the catalog.
  assert.ok(intro.includes(`One ear is ${EAR_PIERCING_PRICES.oneEarCash}`), intro);
  assert.ok(intro.includes(`both ears are ${EAR_PIERCING_PRICES.bothEarsCash} in cash`), intro);
  assert.ok(intro.includes(`(${EAR_PIERCING_PRICES.oneEarCard} or ${EAR_PIERCING_PRICES.bothEarsCard} by card)`), intro);
  assert.ok(intro.indexOf(EAR_PIERCING_PRICES.oneEarCash) < intro.indexOf(EAR_PIERCING_PRICES.oneEarCard));
  assert.ok(intro.includes("3900 Powhatan Parkway"), intro);
  assert.ok(intro.includes(BOOKING_PHONE_DISPLAY), intro);
  // No new medical claim in this sentence: the age guidance stays in its reviewed section.
  assert.ok(!/month/i.test(intro), "intro adds no age claim");
});
