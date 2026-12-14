import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { EAR_PIERCING_PRICES, getCatalogConfigBySlug } from "config/commerce-catalog";
import { procedures } from "../data";
import { heroFactsLine } from "lib/hero-facts";
import { EAR_PIERCING_VISIT_LENGTH } from "lib/ear-piercing-booking";
import { BOOKING_PHONE_DISPLAY } from "lib/text-to-book";

const lineFor = (slug: string) => {
  const procedure = (procedures as any[]).find((p) => p.slug === slug);
  return heroFactsLine(getCatalogConfigBySlug(procedure?.catalogSlug || slug));
};

test("every priced procedure page opens with one facts sentence: name, catalog price, provider, address, booking", () => {
  for (const procedure of procedures as any[]) {
    const item = getCatalogConfigBySlug(procedure.catalogSlug || procedure.slug);
    const line = heroFactsLine(item);
    if (!item) {
      assert.equal(line, null, `${procedure.slug} has no catalog price, so no facts line`);
      continue;
    }
    assert.ok(line!.startsWith(`${item.name} at Williamsburg Med Spa: ${item.displayPrice}.`), line!);
    assert.ok(line!.includes("Jenny Brady, MSN, RN, CPNP, PMHS"), line!);
    assert.ok(line!.includes("3900 Powhatan Parkway in Williamsburg, VA"), line!);
    assert.ok(line!.includes(`Text or call ${BOOKING_PHONE_DISPLAY} to book.`), line!);
    assert.ok(!/fee|surcharge/i.test(line!), "card price is never called a fee");
  }
});

test("the Botox-alternative page's facts line names Xeomin, never Botox", () => {
  const line = lineFor("botox");
  assert.ok(line?.startsWith("Xeomin at Williamsburg Med Spa:"), line ?? "");
  assert.ok(!/botox/i.test(line!), line!);
});

test("microneedling with PRP has no catalog price, so it gets no facts line (no invented price)", () => {
  assert.equal(lineFor("microneedling-with-prp"), null);
});

test("ear piercing facts line carries the visit length", () => {
  assert.ok(lineFor("blomdahl-ear-piercing")!.includes(`A visit takes ${EAR_PIERCING_VISIT_LENGTH}.`));
});

test("the two Copilot-cited piercing posts state catalog prices, visit length, address and booking", () => {
  for (const file of ["blomdahl-medical-plastic-vs-titanium-earrings", "medical-ear-piercing-vs-mall-piercing"]) {
    const mdx = readFileSync(new URL(`../markdown/${file}.mdx`, import.meta.url), "utf8");
    const sentence = `One ear is ${EAR_PIERCING_PRICES.oneEarCash} and both ears are ${EAR_PIERCING_PRICES.bothEarsCash} in cash (${EAR_PIERCING_PRICES.oneEarCard} or ${EAR_PIERCING_PRICES.bothEarsCard} by card), and a visit takes ${EAR_PIERCING_VISIT_LENGTH}, at 3900 Powhatan Parkway in Williamsburg, VA. Text or call ${BOOKING_PHONE_DISPLAY} to book.`;
    assert.equal(mdx.split(sentence).length - 1, 1, `${file} has the facts sentence exactly once`);
    assert.ok(mdx.includes('dateModified: "2026-10-31T09:00:00-04:00"'), `${file} keeps Jenny's real review date`);
  }
});
