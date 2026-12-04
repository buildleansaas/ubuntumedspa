# Williamsburg Med Spa protected query-owner ledger

Update 2026-11-20: the clinic offers Botox® and Xeomin® again, priced the same (this reverses PR #155's Xeomin-only change of 2026-11-04). It still does not offer filler.

Update 2026-11-04 (PR #155): the clinic uses only Xeomin (no Botox® brand) and no longer offers filler.

Updated: 2026-07-20
Status: active measurement contract
Source change: [PR #68](https://github.com/buildleansaas/ubuntumedspa/pull/68)
Merge commit: `0235140bd43c2f29606299cf1bf9bb924d28e19f`
Merged: 2026-07-15 20:19:45 UTC
Canonical host: `www.williamsburgmedspa.com`

## Purpose

This ledger prevents a growth edit from accidentally displacing a page that already owns valuable Williamsburg-area search demand. It separates:

- the page Google currently rewards,
- the page we may eventually prefer as the long-term destination,
- the exact query cohort being protected,
- the measurement windows required before another mutation.

The CSV beside this file is the machine-readable owner ledger:

- `docs/seo/williamsburg-protected-query-owner-ledger.csv`

## Evidence basis

Fresh live collection completed 2026-07-20 at `2026-07-20T16:04:42Z`.

- GSC current 28-day window: 2026-06-20 through 2026-07-17
- GSC previous 28-day window: 2026-05-23 through 2026-06-19
- Sitewide current result: 61 clicks, 5,163 impressions, 1.18% CTR, average position 26.17
- Sitewide previous result: 56 clicks, 3,762 impressions, 1.49% CTR, average position 27.85
- URL Inspection: 12 canonical `www` URLs inspected
- Canonical result: 11 `PASS / Submitted and indexed`; `/blog` is `URL is unknown to Google`
- Apex host behavior: expected `308` redirect to the `www` canonical host

This ledger uses GSC owner-page rows, not generic title-length scoring or raw-source guesses.

## Owner decisions

### Local medical-spa category

Protected observed owner: `https://www.williamsburgmedspa.com/`

Exact protected queries:

- `medical spa williamsburg`
- `med spa williamsburg va`
- `med spa williamsburg`
- `williamsburg med spa`

Current 28-day evidence:

- `medical spa williamsburg`: homepage 877 impressions, 0 clicks, 0% CTR, position 3.19
- `med spa williamsburg va`: homepage 110 impressions, 2 clicks, 1.82% CTR, position 4.11
- `med spa williamsburg`: homepage 76 impressions, 1 click, 1.32% CTR, position 6.74
- `williamsburg med spa`: homepage 34 impressions, 3 clicks, 8.82% CTR, position 2.24

Decision:

- Preserve the homepage as the category owner.
- Do not hand the broad category cluster to `/locations/williamsburg-va`.
- Do not run a homepage title/H1 rewrite until the PR #68 measurement checkpoints settle and a current localized SERP/snippet check demonstrates a reproducible CTR defect.

Update 2026-11-04 (homepage snippet test): `med spa williamsburg va` showed 313 impressions at position 3.5 with 2.9% CTR over 90 days, which is the CTR defect the rule above asks for. The homepage title and meta changed. H1 and body copy did not change; one /prices link was added. The homepage stays the category owner. Baseline, checkpoints and the rollback rule are in `homepage-snippet-ctr-test-2026-11-04.md`.

### Williamsburg Botox

Protected observed owner: `https://www.williamsburgmedspa.com/`
Preferred long-term service destination: `https://www.williamsburgmedspa.com/procedures/botox`

Exact protected queries:

- `botox williamsburg`
- `botox williamsburg va`

Current 28-day evidence:

- `botox williamsburg`: homepage 159 impressions, 1 click, 0.63% CTR, position 19.40
- `botox williamsburg va`: homepage 31 impressions, 0 clicks, position 14.81

Decision:

- The homepage remains the protected current owner.
- A future transfer to `/procedures/botox` must be a separate, reversible internal-link/intent test.
- Do not remove Botox language from the homepage to force ownership.
- Measure both URLs on every checkpoint.

Update 2026-11-04 (PR #155, honesty change): the clinic uses only Xeomin and does not offer Botox® brand. This supersedes the two rules above ("A future transfer to `/procedures/botox` must be a separate, reversible internal-link/intent test" and "Do not remove Botox language from the homepage"). The homepage's Botox offer language was removed because it was false, not as an ownership test, and `/procedures/botox` is now the Botox-alternative (Xeomin) page. Botox offer language must not return to any page; Botox may appear only in four contexts: the search term ("Botox alternative"), a comparison, a "we do not offer Botox®" statement, or the trademark notice. Keep measuring both `/` and `/procedures/botox` for the botox queries on every checkpoint.

Update 2026-11-20: Botox is offered again alongside Xeomin, priced the same. `/procedures/botox` is the real Botox page again (it also explains Botox vs Xeomin) and owns "botox williamsburg" and "botox near me". "botox newport news" stays with `/locations/newport-news-va` (see Newport News below). Botox offer language is true again and belongs on the homepage and location pages; never write that the clinic does not offer Botox.

Update 2026-11-08 (owner transfer test): `/procedures/botox` becomes the owner for `botox williamsburg` and `botox williamsburg va`, as planned above ("preferred long-term service destination"). Why now: Google's URL Inspection reported `/procedures/botox` as "URL is unknown to Google" on 2026-11-04, which is why the homepage ranks for these searches (90 days on Google, 2026-08-04 to 2026-11-02: `botox williamsburg` 312 impressions at position 15.9, `botox williamsburg va` 265 impressions at 8.8), while Bing ranks `/procedures/botox` about 1.4 for `botox williamsburg va`. The test is reversible and internal-link only: indexing is requested for `/procedures/botox`; /events, /locations/williamsburg-va, /locations/yorktown-va and the homepage's Botox-alternative H2 answer link to it with "Botox alternative in Williamsburg, VA"; the homepage title and meta stay the med spa owner's (restored after PR #173 briefly changed them). The homepage keeps its honest Botox-alternative answer under the H1 (it links to /procedures/xeomin). Record both URLs for both queries at D14 and D28 (2026-11-22, 2026-12-06). If neither URL improves by D28 and the homepage's med spa queries hold, the links stay; if the homepage's med spa queries lose position, look for another cause before touching the title again.

Update 2026-11-13 (merge date TBD): Homepage redesign (#182) deployed on merge: chooser and price list added, the three H2 answers moved below the treatments and set smaller. D14/D28 reads after the deploy date are confounded; restart the homepage CTR window from the deploy date.

### Williamsburg dermal fillers

Protected observed owner: `https://www.williamsburgmedspa.com/`
Preferred long-term service destination: `https://www.williamsburgmedspa.com/procedures/filler`

Exact protected queries:

- `dermal fillers williamsburg`
- `dermal fillers williamsburg va`

Current 28-day evidence:

- `dermal fillers williamsburg`: homepage 34 impressions, 0 clicks, position 20.26
- `dermal fillers williamsburg va`: homepage 33 impressions, 0 clicks, position 11.18
- The filler procedure page also appears, but it has not displaced the homepage as the observed primary owner.

Decision:

- Protect the homepage's current visibility.
- Preserve `/procedures/filler` as the preferred destination for a future measured transfer.
- Do not broadly rewrite both surfaces in the same slice.

### Williamsburg medical ear piercing

Protected and intended owner: `https://www.williamsburgmedspa.com/procedures/blomdahl-ear-piercing`

Exact protected queries:

- `ear piercing williamsburg va`
- `piercing williamsburg va`
- `ear piercing near me`

Current 28-day evidence:

- `ear piercing williamsburg va`: 50 impressions, 2 clicks, 4.0% CTR, position 6.06
- `piercing williamsburg va`: 35 impressions, 2 clicks, 5.71% CTR, position 9.11
- `ear piercing near me`: 10 impressions, 0 clicks, position 5.0

Decision:

- This is a protected page-one near-win.
- Any improvement must be surgical and must preserve the current procedure URL, local-intent language, provider proof, and exact canonical.
- Do not create a second Williamsburg ear-piercing owner.

## 2026-12-04 retirement (PR #196): read this before the sections below

After Google's November 2026 core update (Nov 10–24) the site's organic positions slid sitewide. Search Console showed no manual action and no security issue. Austin approved the cleanup plan in chat on 2026-12-04 ("there's some BS that we tried to rank for competitively by offering alternatives, how do we fix things up", then "begin working on it"). PR #196 retires:

- the 5 alternatives posts (Hydrafacial, Dysport, Sculptra, Kybella, CoolSculpting) → closest real service or `/procedures`;
- the homepage Hydrafacial and dermal filler answers (the homepage no longer targets `hydrafacial williamsburg va` or `dermal fillers williamsburg va`);
- every town-name copy: ear piercing `/near/{williamsburg,yorktown,newport-news}-va` → `/procedures/blomdahl-ear-piercing`; PRP Breast Lift, PRP Face Lift and Xeomin `/near/{newport-news,yorktown}-va` → their hubs.

This reverses the 2026-11-05 move of `xeomin newport news` to `/procedures/xeomin/near/newport-news-va` (PR #167, from the 2026-11-04 plan Austin approved). New owners: `/procedures/blomdahl-ear-piercing` for every Williamsburg ear piercing query (one owner, no `/near/` competitor); `/locations/newport-news-va` for the Newport News queries, including `xeomin newport news`; `/procedures/xeomin` and `/procedures/botox` for Xeomin and Botox.

Measurement note: the D28 read for the `/procedures/botox` owner transfer (2026-12-06) is confounded. The core update and this homepage edit both land inside its window. Record it, but don't act on it alone.

### Newport News service demand

Protected and intended current owner: `https://www.williamsburgmedspa.com/locations/newport-news-va`

Update 2026-11-05 (PR #167, per the vault plan Williamsburg-Med-Spa-SEO-Plan.md item 1): the Botox/Xeomin queries (`botox newport news`, `botox newport news va`, `xeomin newport news`) move to `https://www.williamsburgmedspa.com/procedures/xeomin/near/newport-news-va`. The location page keeps `med spa newport news` and its "Xeomin near Newport News" link points to the new page. Watch both pages' Botox impressions at D7/D14/D28 (baseline above: 82 and 20 impressions, positions 13.66 and 17.05); if the location page loses them without the new page gaining, point the link back and revisit.

Update 2026-11-20 (Botox offered again): `botox newport news` and `botox newport news va` are owned by `https://www.williamsburgmedspa.com/locations/newport-news-va`. Its title is now "Med Spa Newport News | Botox & Xeomin from $250 Cash" and its Botox FAQ answers Yes. `/procedures/xeomin/near/newport-news-va` links to it, and the site footer links it on every page (including `/procedures/botox`). The Newport News page links to `/procedures/botox` as "Botox in Williamsburg", never with "Newport News" anchor text; do not retarget other pages at this query.

Exact protected queries:

- `med spa newport news`
- `botox newport news`
- `botox newport news va`
- `dermal fillers newport news`
- `dermal fillers newport news va`

Current 28-day evidence:

- `med spa newport news`: 36 impressions, 0 clicks, position 14.67
- `botox newport news`: 82 impressions, 0 clicks, position 13.66
- `botox newport news va`: 20 impressions, 0 clicks, position 17.05
- `dermal fillers newport news`: 25 impressions, 0 clicks, position 10.08
- `dermal fillers newport news va`: 20 impressions, 0 clicks, position 11.15

Decision (superseded 2026-11-05 for the Botox/Xeomin queries, see the update above):

- ~~Protect the location page as the observed owner during the PR #68 hold.~~ Still true for `med spa newport news` and the filler queries.
- ~~Near-service child URLs may remain useful destinations, but do not force a transfer while the location page is already in striking distance.~~ The Botox queries sat at 13.66 and 17.05 (not page one), so the 2026-11-04 SEO plan, approved by Austin, gives them a dedicated Xeomin page. The location page links to it.
- Newport News is the strongest candidate for a future surgical growth slice after the checkpoint gate.
- Yorktown has no protected Botox queries; `/procedures/xeomin/near/yorktown-va` is a new page with no prior owner.

## Canonical and indexation truth set

The following canonical URLs returned `PASS / Submitted and indexed` on 2026-07-20:

- `/`
- `/procedures/blomdahl-ear-piercing`
- `/procedures/prp-breast-lift`
- `/locations/newport-news-va`
- `/procedures/filler`
- `/locations/james-city-county-va`
- `/procedures/joint-restoration`
- `/procedures/prp-facial`
- `/procedures/prp-hair-restoration`
- `/consult`
- `/blog/coolsculpting-alternatives-in-williamsburg-va`

Open indexing candidate:

- `/blog`: `NEUTRAL / URL is unknown to Google`

The blog-hub result is a real canonical inspection finding. It is not the earlier apex/non-`www` false positive. Investigate its discovery, internal-link, utility, and index-worthiness before requesting indexing or changing metadata.

## PR #68 checkpoint contract

Deployment day `2026-07-15` is excluded because the merge occurred at 20:19 UTC.

### D7

- Fixed baseline: 2026-07-08 through 2026-07-14
- Post-change window: 2026-07-16 through 2026-07-22
- Earliest scored run after three-day GSC lag: 2026-07-26

### D14

- Fixed baseline: 2026-07-01 through 2026-07-14
- Post-change window: 2026-07-16 through 2026-07-29
- Earliest scored run after three-day GSC lag: 2026-08-02

### D28

- Fixed baseline: 2026-06-17 through 2026-07-14
- Post-change window: 2026-07-16 through 2026-08-12
- Earliest scored run after three-day GSC lag: 2026-08-16

Baseline cohort totals across the 16 exact protected queries and all observed pages:

- D7 baseline: 5 clicks, 555 impressions, 0.90% CTR
- D14 baseline: 8 clicks, 1,004 impressions, 0.80% CTR
- D28 baseline: 13 clicks, 2,643 impressions, 0.49% CTR

Each checkpoint must also retain page/query rows. Aggregate cohort movement alone cannot prove that the intended owner remained stable.

## Decision gates

Classify each checkpoint as one of:

- `keep measuring`
- `gate passed for separate test`
- `revise`
- `rollback candidate`

Open a rollback review if any of the following occurs with comparable evidence:

- A protected query loses more than three average positions with at least 50 impressions.
- Protected clicks decline more than 25% while impressions remain reasonably stable.
- Google moves the query to a less relevant URL.
- A live route loses its `200`, self-canonical, sitemap membership, indexability, H1, or intended local/service language.

Do not label a no-row or incomplete-lag checkpoint as a loss. Report it as `not scored; re-run after final data arrives`.

## Mutation policy

Before another SEO mutation:

1. Read this ledger and the CSV.
2. Check current owner and all plausible competing URLs.
3. Confirm the target is not still inside a PR #68 measurement hold.
4. Pull fresh page/query GSC rows.
5. Run a localized SERP/snippet check for the exact candidate query.
6. Change one owner surface in one focused PR.
7. Preserve current winning phrases and customer-facing clarity.
8. Verify source, rendered preview, production, canonical, sitemap, structured data, and mobile view.
9. Schedule a new lag-adjusted D7/D14/D28 contract for that slice.

## Current next-slice verdict

No customer-facing page mutation is approved before the PR #68 D7 checkpoint.

Operational work that may proceed during the hold:

- Correct URL Inspection collection and regression coverage, completed in `buildleansaas/obsidian-vault` PR #176.
- Investigate `/blog` discovery/index-worthiness without changing protected owner pages.
- Reconcile stale PRs so they cannot overwrite current-main ownership decisions.
- Collect live SERP and competitor evidence for Newport News without publishing changes.
