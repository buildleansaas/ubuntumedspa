import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { EAR_PIERCING_PRICES, getCatalogConfigBySlug } from "config/commerce-catalog";
import { procedures } from "../data";
import { heroFactsLine, NOT_OFFERED_SENTENCE } from "lib/hero-facts";
import { EAR_PIERCING_VISIT_LENGTH } from "lib/ear-piercing-booking";
import { BOOKING_PHONE_DISPLAY } from "lib/text-to-book";

const lineFor = (slug: string) => {
  const procedure = (procedures as any[]).find((p) => p.slug === slug);
  return heroFactsLine(getCatalogConfigBySlug(procedure?.catalogSlug || slug), slug);
};

test("every priced procedure page opens with one facts sentence: name, catalog price, provider, address, booking", () => {
  for (const procedure of procedures as any[]) {
    const item = getCatalogConfigBySlug(procedure.catalogSlug || procedure.slug);
    const line = heroFactsLine(item, procedure.slug);
    if (!item) {
      if (procedure.slug === "microneedling-with-prp") continue; // consultation-priced: its own test below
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

test("the Botox-alternative page's facts line names Xeomin and says it does not offer Botox brand or fillers", () => {
  const line = lineFor("botox")!;
  assert.ok(line.startsWith("Xeomin at Williamsburg Med Spa"), line);
  // Last, so "It is provided by…" can never be read as following "Botox® brand".
  assert.ok(line.endsWith(` ${NOT_OFFERED_SENTENCE}`), line);
  // Botox is named only in that negation, never as something offered.
  assert.ok(!/botox/i.test(line.replace(NOT_OFFERED_SENTENCE, "")), line);
  assert.ok(!lineFor("xeomin")!.includes(NOT_OFFERED_SENTENCE), "the Xeomin page keeps its line as it was");
});

test("microneedling with PRP has no catalog price: its facts line says how to get the price and invents none", () => {
  const line = lineFor("microneedling-with-prp")!;
  assert.equal(
    line,
    `Microneedling with PRP at Williamsburg Med Spa is a consultation-based service. It is provided by Jenny Brady, MSN, RN, CPNP, PMHS, at 3900 Powhatan Parkway in Williamsburg, VA. Text or call ${BOOKING_PHONE_DISPLAY} for the price or to book a consultation.`,
  );
  assert.ok(!/\$\d|minute|hour/.test(line), "no price or visit length until Jenny gives one");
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
    if (!line || procedure.slug === "microneedling-with-prp") continue; // consultation-priced, no visit length yet
    assert.match(line, /takes (?:about|typically|usually)[^.]*(?:minutes|an hour)/, procedure.slug);
  }
  assert.ok(lineFor("prp-face-lift")!.includes("about an hour, including preparation and the treatment itself"));
  assert.ok(lineFor("xeomin")!.includes("about 10 to 20 minutes"));
});

test("the procedure page renders the facts line under the hero subline", () => {
  const page = readFileSync(new URL("../app/procedures/[slug]/page.tsx", import.meta.url), "utf8");
  assert.match(page, /const heroFacts = heroFactsLine\(catalogItem, procedure\.slug\);/);
  assert.match(page, /\{humanizeMedicalCopy\(procedure\.subline\)\}\s*<\/p>\s*\{heroFacts && \(\s*<p[^>]*data-hero-facts>\s*\{heroFacts\}/);
});

test("the Botox-alternative page's 'pick them if / pick us if' FAQ: dated rival facts, clinic facts that match the site", async () => {
  const { BOTOX_BRAND_CHOICE_ANSWER, RIVAL_FACTS_READ_ON } = await import("lib/botox-brand-choice");
  const { CLINIC } = await import("lib/clinic-facts");
  const botox = (procedures as any[]).find((p) => p.slug === "botox");
  const faq = botox.faqs.find((f: any) => f.question === "Should I choose a clinic in Williamsburg that offers Botox® brand instead?");
  assert.equal(faq?.answer, BOTOX_BRAND_CHOICE_ANSWER);
  assert.ok(BOTOX_BRAND_CHOICE_ANSWER.includes(`as shown on their own websites on ${RIVAL_FACTS_READ_ON}`), "rival facts carry their date");
  // Only the Botox-alternative page names rivals; the Xeomin page doesn't.
  const xeomin = (procedures as any[]).find((p) => p.slug === "xeomin");
  assert.ok(!JSON.stringify(xeomin.faqs).includes("Colonial Aesthetics"));
  // The clinic's side repeats facts the site already states: Xeomin only, the catalog block price, the hours.
  assert.ok(BOTOX_BRAND_CHOICE_ANSWER.includes(`${getCatalogConfigBySlug("xeomin")!.displayPrice.split(" ")[0]} per credit block`), BOTOX_BRAND_CHOICE_ANSWER);
  assert.deepEqual(
    CLINIC.hours.map((h: { days: string; time: string }) => `${h.days}: ${h.time}`),
    ["Monday to Friday: 6:00 to 8:00 p.m.", "Saturday and Sunday: 10:00 a.m. to 6:00 p.m."],
    "the FAQ says weekday evenings 6 to 8 p.m. and weekends; update it if the hours change",
  );
  assert.ok(BOTOX_BRAND_CHOICE_ANSWER.includes("weekday evening (6 to 8 p.m.) or a weekend"));
  assert.ok(!/we offer botox|offers botox/i.test(BOTOX_BRAND_CHOICE_ANSWER));
});
