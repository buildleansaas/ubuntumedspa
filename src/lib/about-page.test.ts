import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { getCatalogConfigBySlug } from "config/commerce-catalog";
import { procedures } from "data";
import { listingProfiles, officialProfiles } from "data/official-profiles";
import { CLINIC, TRAVEL_ANSWER, pricedServices } from "lib/clinic-facts";
import { sitemapPagePaths } from "lib/sitemap-pages";

const page = readFileSync(new URL("../app/about/page.tsx", import.meta.url), "utf8");

test("/about is in the sitemap and linked from the footer", () => {
  assert.ok(sitemapPagePaths().beforeArticles.includes("/about"));
  assert.match(readFileSync(new URL("../components/footer.tsx", import.meta.url), "utf8"), /\{ href: "\/about", label: "About" \}/);
});

test("/about answers who, where, travel, services and booking, each as its own heading", () => {
  for (const heading of [
    "Who provides treatments?",
    "Where is the clinic, and when is it open?",
    "Does the clinic travel to patients?",
    "What is offered, and what does it cost?",
    "What is not offered",
    "How do I book?",
  ]) assert.ok(page.includes(`title="${heading}"`), heading);
});

test("the travel answer is word for word the /locations answer", () => {
  const locations = readFileSync(new URL("../app/locations/page.tsx", import.meta.url), "utf8");
  assert.ok(locations.includes(TRAVEL_ANSWER));
});

test("services list every published priced procedure once, with the catalog's cash-first price; no Botox item", () => {
  const services = pricedServices();
  const names = services.map((s) => s.name);
  assert.equal(new Set(names).size, names.length, "no duplicates (Botox-alternative page shares Xeomin's item)");
  assert.ok(!names.some((n) => /botox/i.test(n)), names.join(", "));
  const xeomin = services.find((s) => s.name === "Xeomin");
  assert.ok(xeomin?.price.startsWith(getCatalogConfigBySlug("xeomin")!.displayPrice));
  assert.equal(services.find((s) => s.name === "Microneedling with PRP")?.price, "Text or call (804) 738-9483 for the price");
  assert.match(services.find((s) => s.name === "Hyperhidrosis Treatment")!.price, /^From \$1,000 cash/);
  assert.match(xeomin!.price, /your total depends on the areas treated/);
  const published = (procedures as any[]).filter((p) => !("published" in p) || p.published !== false);
  assert.equal(services.length, new Set(published.map((p) => getCatalogConfigBySlug(p.catalogSlug || p.slug)?.slug ?? p.slug)).size, "every published procedure is listed once");
  for (const s of services) assert.ok(!/fee|surcharge/i.test(s.price), s.price);
});

test("the provider, address and phone match the sitewide business facts", () => {
  const schema = readFileSync(new URL("../components/structured-data.tsx", import.meta.url), "utf8");
  assert.ok(schema.includes(`streetAddress: "${CLINIC.street}"`));
  assert.equal(CLINIC.provider, "Jenny Brady, MSN, RN, CPNP, PMHS");
  assert.equal(CLINIC.phone, "(804) 738-9483");
  // Hours on /about say the same as the schema's openingHours.
  assert.ok(schema.includes('"Mo-Fr 18:00-20:00"') && schema.includes('"Sa-Su 10:00-18:00"'));
  assert.deepEqual(CLINIC.hours.map((h) => h.time), ["6:00 to 8:00 p.m.", "10:00 a.m. to 6:00 p.m."]);
});

test("sameAs carries Facebook plus the Google, Apple and Yelp listings; the footer social links stay Facebook-only", () => {
  const all = [...officialProfiles, ...listingProfiles].map((p) => p.href);
  for (const host of ["facebook.com", "google.com/maps", "maps.apple.com", "yelp.com/biz/williamsburg-med-spa-williamsburg"]) {
    assert.ok(all.some((href) => href.includes(host)), host);
  }
  assert.deepEqual(officialProfiles.map((p) => p.name), ["Facebook"]);
  const schema = readFileSync(new URL("../components/structured-data.tsx", import.meta.url), "utf8");
  assert.equal(schema.split("sameAs: [...officialProfiles, ...listingProfiles].map((profile) => profile.href)").length - 1, 2);
});

test("/about is linked from the body of the homepage, the staff page and /locations, and cites the license record", () => {
  for (const file of ["../app/page.tsx", "../app/staff/jenny-brady/page.tsx", "../app/locations/page.tsx"]) {
    assert.match(readFileSync(new URL(file, import.meta.url), "utf8"), /<Link href="\/about" className="link link-primary">/, file);
  }
  assert.ok(page.includes("https://dhp.virginiainteractive.org/Lookup/Detail/0024166070"));
  assert.match(page, /Updated \{updated\}/);
});

test("the brand name is not repeated in the question headings (keyword density)", () => {
  const headings = [...page.matchAll(/title="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(headings.length >= 7);
  for (const heading of headings) assert.ok(!heading.includes("Williamsburg Med Spa"), heading);
});

test("/about has a real content date, so 'Updated …' never renders Invalid Date", async () => {
  const dates = (await import("config/content-dates.json")).default as Record<string, string>;
  assert.match(dates["/about"] ?? "", /^\d{4}-\d{2}-\d{2}$/);
});
