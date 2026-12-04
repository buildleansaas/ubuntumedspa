import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

import { pathToRegexp } from "next/dist/compiled/path-to-regexp";

import { procedures } from "../data";
import { cardPriceLabel, formatUsdShort } from "./price";
import {
  getHubSatelliteGroup,
  getSatelliteLinks,
  HYPERHIDROSIS_SIDE_EFFECTS,
  hubPath,
  PALM_WEAKNESS_NOTE,
  PENINSULA_DRIVE_TIME,
  SATELLITE_TEMPLATE_COPY,
  satellitePath,
  serviceSatellitePages,
  serviceSatellitePaths,
  retiredNearSatellitePages,
} from "./service-satellites";
import { RETIRED_ALTERNATIVES_POSTS, RETIRED_NEAR_PAGES } from "../config/cleanup-redirects.mjs";
import {
  XEOMIN_COST_PATH,
  XEOMIN_HUB_PATH,
  XEOMIN_LIP_FLIP_OFF_LABEL,
  XEOMIN_SEEK_HELP,
  XEOMIN_SIDE_EFFECTS,
  XEOMIN_TRADEMARK_NOTE,
  xeominConcernPages,
} from "./xeomin-concerns";

const ROOT = process.cwd();
const read = (path: string) => readFileSync(join(ROOT, path), "utf8");

const EXPECTED_PATHS = [
  "/procedures/hyperhidrosis-treatment/for/underarm-sweating",
  "/procedures/hyperhidrosis-treatment/for/sweaty-palms",
  "/procedures/hyperhidrosis-treatment/for/sweaty-feet",
];

const CASH = {
  "hyperhidrosis-treatment": { cash: formatUsdShort(100000), card: cardPriceLabel(100000) },
  "prp-breast-lift": { cash: formatUsdShort(180000), card: cardPriceLabel(180000) },
  "prp-face-lift": { cash: formatUsdShort(150000), card: cardPriceLabel(150000) },
  xeomin: { cash: formatUsdShort(25000), card: cardPriceLabel(25000) },
} as const;

/** Every string a satellite page renders from its data, joined the way rendered HTML text runs together. */
const visibleCopy = (page: (typeof serviceSatellitePages)[number]) =>
  [
    page.eyebrow,
    page.h1,
    ...page.intro,
    page.ctaLabel,
    SATELLITE_TEMPLATE_COPY.hubButton(page.hubSlug),
    SATELLITE_TEMPLATE_COPY.pricingEyebrow,
    page.price.heading,
    page.price.label,
    page.price.body,
    ...page.sections.flatMap((section) => [
      section.heading,
      ...(section.paragraphs ?? []),
      ...(section.bullets ?? []),
      ...(section.steps ?? []).flatMap((step) => [step.title, step.description]),
    ]),
    page.safety?.heading ?? "",
    page.safety?.body ?? "",
    SATELLITE_TEMPLATE_COPY.faqHeading,
    ...page.faqs.flatMap((faq) => [faq.question, faq.answer]),
    SATELLITE_TEMPLATE_COPY.relatedHeading,
    ...getSatelliteLinks(page).map((link) => link.label),
    SATELLITE_TEMPLATE_COPY.bookHeading,
    SATELLITE_TEMPLATE_COPY.bookIntro,
    page.textMessage,
  ].join(" ");

test("every satellite URL exists, once each", () => {
  assert.deepEqual([...serviceSatellitePaths].sort(), [...EXPECTED_PATHS].sort());
  assert.equal(new Set(serviceSatellitePaths).size, serviceSatellitePaths.length);
});

test("titles are at most 60 characters and metas at most 160, all unique and localized", () => {
  for (const page of serviceSatellitePages) {
    const path = satellitePath(page);
    assert.ok(page.metaTitle.length <= 60, `${path} title is ${page.metaTitle.length}: ${page.metaTitle}`);
    assert.ok(page.metaDescription.length <= 160, `${path} meta is ${page.metaDescription.length}: ${page.metaDescription}`);
    assert.ok(page.metaDescription.length >= 100, `${path} meta is short: ${page.metaDescription}`);
    const place = page.kind === "near" ? page.label : "Williamsburg";
    assert.match(page.metaTitle, new RegExp(place), `${path} title drops ${place}`);
    assert.match(page.h1, new RegExp(place), `${path} H1 drops ${place}`);
  }
  for (const field of ["metaTitle", "metaDescription", "h1"] as const) {
    const values = serviceSatellitePages.map((page) => page[field]);
    assert.equal(new Set(values).size, values.length, `duplicate ${field}`);
  }
  // Satellites must not take the hubs' titles.
  for (const hub of ["hyperhidrosis-treatment", "prp-breast-lift", "prp-face-lift", "xeomin", "botox"]) {
    const hubTitle = procedures.find((procedure) => procedure.slug === hub)?.seo.title;
    assert.ok(hubTitle);
    assert.equal(serviceSatellitePages.some((page) => page.metaTitle === hubTitle), false, hub);
  }
});

test("price shows cash first, from the catalog, in the price block, title or meta", () => {
  for (const page of serviceSatellitePages) {
    const path = satellitePath(page);
    const { cash, card } = CASH[page.hubSlug];
    for (const [label, text] of [
      ["price label", page.price.label],
      ["price body", page.price.body],
      ["meta", page.metaDescription],
    ] as const) {
      const cashAt = text.indexOf(cash);
      const cardAt = text.indexOf(card);
      assert.ok(cashAt >= 0 && cardAt >= 0, `${path} ${label} is missing ${cash} or ${card}: ${text}`);
      assert.ok(cashAt < cardAt, `${path} ${label} puts card before cash: ${text}`);
      assert.doesNotMatch(text, /\bfees?\b|surcharge/i, `${path} ${label}`);
    }
    assert.ok(page.metaTitle.includes(cash), `${path} title drops the cash price`);
    assert.match(page.price.label, /cash · .* card\/online/);
  }
});

test("each satellite links to its hub and its siblings; near pages link to their location page", () => {
  for (const page of serviceSatellitePages) {
    const path = satellitePath(page);
    const hrefs = getSatelliteLinks(page).map((link) => link.href);
    assert.ok(hrefs.includes(hubPath(page.hubSlug)), `${path} does not link to its hub`);
    assert.equal(hrefs.includes(path), false, `${path} links to itself`);
    for (const sibling of serviceSatellitePages.filter((other) => other.hubSlug === page.hubSlug && other !== page)) {
      assert.ok(hrefs.includes(satellitePath(sibling)), `${path} does not link to sibling ${satellitePath(sibling)}`);
    }
    if (page.kind === "near") {
      assert.equal(page.locationHref, `/locations/${page.slug}`);
      assert.ok(hrefs.includes(`/locations/${page.slug}`), `${path} does not link to /locations/${page.slug}`);
    }
  }
  // The view renders exactly these links plus a hub button and breadcrumb.
  const view = read("src/views/service-satellite-page.tsx");
  assert.match(view, /getSatelliteLinks\(page\)/);
  assert.match(view, /href=\{hubPath\(page\.hubSlug\)\}/);
});

test("each hub links to all of its satellites", () => {
  for (const hub of ["hyperhidrosis-treatment"]) {
    const group = getHubSatelliteGroup(hub);
    assert.ok(group, hub);
    const expected = serviceSatellitePages.filter((page) => page.hubSlug === hub).map(satellitePath);
    assert.deepEqual(group.links.map((link) => link.href).sort(), expected.sort(), hub);
  }
  // 2026-12-04: the town-name pages were retired, so these hubs no longer render a "Coming from the Peninsula?" grid.
  for (const hub of ["prp-breast-lift", "prp-face-lift", "xeomin", "botox"]) assert.equal(getHubSatelliteGroup(hub), null, hub);
  const hubRoute = read("src/app/procedures/[slug]/page.tsx");
  assert.match(hubRoute, /getHubSatelliteGroup\(procedure\.slug\)/);
  assert.match(hubRoute, /satelliteGroup\.links\.map/);
});

test("the sitemaps list every satellite, and the routes serve exactly those slugs", () => {
  const sitemap = read("src/lib/sitemap-pages.ts");
  assert.match(sitemap, /\.\.\.serviceSatellitePaths,/);
  assert.match(read("src/app/html-sitemap/page.tsx"), /serviceSatellitePages\.map/);
  for (const [route, hub] of [
    ["src/app/procedures/hyperhidrosis-treatment/for/[concernSlug]/page.tsx", "hyperhidrosis-treatment"],
  ]) {
    const source = read(route);
    assert.match(source, new RegExp(`getSatellitesForHub\\("${hub}"\\)`), route);
    assert.match(source, /dynamicParams = false/, route);
    assert.match(source, /canonical: satellitePath\(page\)/, route);
    assert.doesNotMatch(source, /noindex|index: false/, route);
  }
});

test("hyperhidrosis /for/ redirect skips the three satellites and still folds the other slugs into the hub", async () => {
  const { default: config } = await import("../../next.config.mjs");
  const redirects: Array<{ source: string; destination: string; has?: unknown[] }> = await (config.redirects?.() ?? Promise.resolve([]));
  // Host-conditioned redirects (apex and vercel.app aliases to www) never fire on the www host.
  const pathRedirects = redirects.filter((redirect) => !redirect.has);
  const matching = (path: string) =>
    pathRedirects.filter((redirect) => pathToRegexp(redirect.source, [], { sensitive: false, delimiter: "/" }).test(path));
  for (const path of EXPECTED_PATHS) {
    assert.deepEqual(matching(path), [], `${path} is redirected`);
  }
  for (const slug of ["facial-sweating", "scalp-hyperhidrosis", "groin-hyperhidrosis", "back-hyperhidrosis", "anything-else"]) {
    const hits = matching(`/procedures/hyperhidrosis-treatment/for/${slug}`);
    assert.equal(hits.length, 1, slug);
    assert.equal(hits[0].destination, "/procedures/hyperhidrosis-treatment");
  }
});

test("FAQ schema matches the visible FAQs: one list feeds both, questions are unique", () => {
  const view = read("src/views/service-satellite-page.tsx");
  assert.equal((view.match(/<StructuredData type="FAQ" faqs=\{page\.faqs\} \/>/g) ?? []).length, 1);
  assert.equal((view.match(/page\.faqs\.map\(/g) ?? []).length, 1, "the accordion renders page.faqs");
  assert.doesNotMatch(view, /faqs=\{(?!page\.faqs\})/);
  for (const page of serviceSatellitePages) {
    const questions = page.faqs.map((faq) => faq.question);
    assert.ok(questions.length >= 4, satellitePath(page));
    assert.equal(new Set(questions).size, questions.length, `${satellitePath(page)} has duplicate FAQ questions`);
    for (const faq of page.faqs) assert.ok(faq.answer.trim().length > 20, faq.question);
  }
});

test("hyperhidrosis pages use the hub's side-effect wording and stay conservative", () => {
  assert.match(HYPERHIDROSIS_SIDE_EFFECTS, /^Temporary injection-site tenderness, bruising, or localized weakness can happen\./);
  for (const page of serviceSatellitePages.filter((item) => item.hubSlug === "hyperhidrosis-treatment")) {
    assert.ok(page.safety?.body.startsWith(HYPERHIDROSIS_SIDE_EFFECTS), satellitePath(page));
    // The hand-muscle weakness note is on the palms page only.
    assert.equal(visibleCopy(page).includes(PALM_WEAKNESS_NOTE), page.slug === "sweaty-palms", satellitePath(page));
    if (page.slug !== "sweaty-feet") assert.ok(visibleCopy(page).includes("your body can still sweat normally in other areas"), satellitePath(page));
    assert.doesNotMatch(visibleCopy(page), /still sweats normally|keeps sweating/, satellitePath(page));
    assert.doesNotMatch(visibleCopy(page), /one clinic location|confirm the price/i, satellitePath(page));
    assert.ok(page.faqs.some((faq) => faq.answer.startsWith(HYPERHIDROSIS_SIDE_EFFECTS)), satellitePath(page));
    const copy = visibleCopy(page);
    assert.doesNotMatch(copy, /\b(?:cure|cures|permanent|guarantee[ds]?|stop sweating|no more sweat|100%|eliminat)/i, satellitePath(page));
    assert.match(copy, /Hampton Roads/);
    assert.match(copy, /Xeomin®/);
  }
});

test("retired pages: the alternatives posts are gone, nothing links to them, and every retired URL redirects once", async () => {
  const hubRoute = read("src/app/procedures/[slug]/page.tsx");
  for (const [source] of RETIRED_ALTERNATIVES_POSTS) {
    const slug = source.replace("/blog/", "");
    assert.equal(existsSync(join(ROOT, `src/markdown/${slug}.mdx`)), false, `${slug}.mdx still exists`);
    assert.doesNotMatch(hubRoute, new RegExp(source), `the procedure page still links ${source}`);
  }
  for (const route of ["prp-breast-lift/near", "prp-face-lift/near", "xeomin/near", "blomdahl-ear-piercing/near"]) {
    assert.equal(existsSync(join(ROOT, `src/app/procedures/${route}`)), false, `src/app/procedures/${route} still exists`);
  }
  // The retired near data and the redirect list agree.
  assert.deepEqual(
    retiredNearSatellitePages.map(satellitePath).sort(),
    RETIRED_NEAR_PAGES.map(([source]) => source).filter((source) => !source.includes("blomdahl")).sort()
  );
  const { default: config } = await import("../../next.config.mjs");
  const redirects: Array<{ source: string; destination: string; has?: unknown[] }> = await (config.redirects?.() ?? Promise.resolve([]));
  const pathRedirects = redirects.filter((redirect) => !redirect.has);
  for (const [source, destination] of [...RETIRED_ALTERNATIVES_POSTS, ...RETIRED_NEAR_PAGES]) {
    const hits = pathRedirects.filter((redirect) => pathToRegexp(redirect.source, [], { sensitive: false, delimiter: "/" }).test(source));
    assert.ok(hits.length >= 1, `${source} is not redirected`);
    // First match wins in Next.js: it must be the intended destination, and that destination must not redirect again.
    assert.equal(hits[0].destination, destination, source);
    const again = pathRedirects.filter((redirect) => pathToRegexp(redirect.source, [], { sensitive: false, delimiter: "/" }).test(destination));
    assert.deepEqual(again, [], `${destination} redirects again (chain)`);
  }
  // Nothing redirects to a retired URL any more (no two-hop chains through them).
  const retired = new Set([...RETIRED_ALTERNATIVES_POSTS, ...RETIRED_NEAR_PAGES].map(([source]) => source));
  for (const redirect of pathRedirects) {
    assert.equal(retired.has(redirect.destination), false, `${redirect.source} still points at retired ${redirect.destination}`);
  }
});

test("insurance: the hyperhidrosis hub answers it once (the clinic does not bill insurance, per Austin 2026-11-05); satellites stay silent", () => {
  const hub = procedures.find((procedure) => procedure.slug === "hyperhidrosis-treatment");
  assert.ok(hub);
  const insuranceFaqs = hub.faqs.filter((faq) => /insur/i.test(faq.question + faq.answer));
  assert.equal(insuranceFaqs.length, 1);
  assert.equal(insuranceFaqs[0].question, "Do you take insurance for hyperhidrosis treatment?");
  assert.equal(
    insuranceFaqs[0].answer,
    "No. Williamsburg Med Spa does not bill insurance or provide insurance claim paperwork. Hyperhidrosis treatment is paid directly and starts at $1,000 in cash or $1,030.18 online by card for one treatment visit."
  );
  // Never implies coverage, prior authorization, or reimbursement paperwork.
  assert.doesNotMatch(insuranceFaqs[0].answer, /cover|prior auth|reimburs|superbill/i);
  for (const page of serviceSatellitePages) assert.doesNotMatch(visibleCopy(page), /insur/i, satellitePath(page));
});

const sentences = (text: string) =>
  new Set(
    text
      .split(/(?<=[.!?])\s+/)
      .map((sentence) => sentence.replace(/Newport News|Yorktown|newport-news-va|yorktown-va/g, "AREA").trim())
      .filter((sentence) => sentence.length > 20)
  );

