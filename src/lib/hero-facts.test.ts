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
    assert.ok(line!.startsWith(`${item.name} at Williamsburg Med Spa`), line!);
    assert.ok(line!.includes("Jenny Brady, MSN, RN, CPNP, PMHS"), line!);
    assert.ok(line!.includes("3900 Powhatan Parkway in Williamsburg, VA"), line!);
    assert.ok(line!.includes(`Text or call ${BOOKING_PHONE_DISPLAY} to book a visit or a consultation.`), line!);
    assert.ok(!/fee|surcharge/i.test(line!), "card price is never called a fee");
  }
});

test("the Botox-alternative page's facts line names Xeomin, never Botox", () => {
  const line = lineFor("botox");
  assert.ok(line?.startsWith("Xeomin at Williamsburg Med Spa"), line ?? "");
  assert.ok(!/botox/i.test(line!), line!);
});

test("microneedling with PRP has no catalog price, so it gets no facts line (no invented price)", () => {
  assert.equal(lineFor("microneedling-with-prp"), null);
});

test("ear piercing facts line carries the visit length", () => {
  assert.ok(lineFor("blomdahl-ear-piercing")!.includes(`An ear piercing visit takes ${EAR_PIERCING_VISIT_LENGTH}.`));
});

test("the two Copilot-cited piercing posts state catalog prices, visit length, address and booking", () => {
  for (const file of ["blomdahl-medical-plastic-vs-titanium-earrings", "medical-ear-piercing-vs-mall-piercing"]) {
    const mdx = readFileSync(new URL(`../markdown/${file}.mdx`, import.meta.url), "utf8");
    const sentence = `At 3900 Powhatan Parkway in Williamsburg, VA, one ear is ${EAR_PIERCING_PRICES.oneEarCash} and both ears are ${EAR_PIERCING_PRICES.bothEarsCash} in cash (${EAR_PIERCING_PRICES.oneEarCard} or ${EAR_PIERCING_PRICES.bothEarsCard} by card), and a visit takes ${EAR_PIERCING_VISIT_LENGTH}. Text or call ${BOOKING_PHONE_DISPLAY} to book.`;
    assert.equal(mdx.split(sentence).length - 1, 1, `${file} has the facts sentence exactly once`);
  }
});

test("price wording matches each page's own pricing copy: fixed prices from the catalog, 'starts at' for hyperhidrosis, per-block for Xeomin", () => {
  assert.match(lineFor("hyperhidrosis-treatment")!, /Hyperhidrosis Treatment at Williamsburg Med Spa starts at \$1,000 in cash or \$1,030\.18 online by card for one treatment visit\./);
  const xeomin = lineFor("xeomin")!;
  assert.match(xeomin, /priced in \$250 credit blocks: \$250 per block in cash or \$257\.78 online by card; your total depends on the areas treated and your dosing plan\./);
  assert.ok(xeomin.includes("typically takes about 10 to 20 minutes"), xeomin);
  for (const slug of ["prp-facial", "b12-injections", "oh-shot", "prp-hair-restoration"]) {
    const item = getCatalogConfigBySlug(slug)!;
    assert.ok(lineFor(slug)!.startsWith(`${item.name} at Williamsburg Med Spa: ${item.displayPrice}.`), slug);
  }
});

test("every priced procedure states an approximate visit length; the sourced ones keep their site wording", () => {
  for (const procedure of procedures as any[]) {
    const line = lineFor(procedure.slug);
    if (!line) continue;
    assert.match(line, /takes (?:about|typically|usually)[^.]*(?:minutes|an hour)/, procedure.slug);
  }
  assert.ok(lineFor("prp-face-lift")!.includes("about an hour, including preparation and the treatment itself"));
  assert.ok(lineFor("xeomin")!.includes("about 10 to 20 minutes"));
});

test("the procedure page renders the facts line under the hero subline", () => {
  const page = readFileSync(new URL("../app/procedures/[slug]/page.tsx", import.meta.url), "utf8");
  assert.match(page, /const heroFacts = heroFactsLine\(catalogItem\);/);
  assert.match(page, /\{humanizeMedicalCopy\(procedure\.subline\)\}\s*<\/p>\s*\{heroFacts && \(\s*<p[^>]*data-hero-facts>\s*\{heroFacts\}/);
});
