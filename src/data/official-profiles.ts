export type OfficialProfile = {
  name: string;
  href: string;
};

/**
 * Canonical profiles of the clinic (Williamsburg Med Spa), not of Jenny personally.
 * They feed the footer links and the business JSON-LD `sameAs`.
 * Facebook: Austin confirmed this page on 2026-11-04; it is the page linked from the Google Business Profile.
 * Add a profile only after Austin confirms its URL. Do not guess handles.
 */
export const officialProfiles: OfficialProfile[] = [
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61590541225404" },
];

/**
 * The clinic's map and review listings. Schema `sameAs` and the /about page only, never the footer's social links.
 * Austin asked for these four on 2026-12-14 (ubuntumedspa#204); each URL was checked that day:
 * - Google: place_id ChIJUQBIg6GLsIkR176ASLbVA9Q, the id Google's own review link resolves to for this profile.
 * - Apple Maps: place IFE3716D44C99087 shows "Williamsburg Med Spa", 3900 Powhatan Pkwy, (804) 738-9483.
 * - Yelp: the Yelp link on that Apple Maps place 301s to /biz/williamsburg-med-spa-williamsburg (Jenny claimed it).
 */
export const listingProfiles: OfficialProfile[] = [
  { name: "Google Maps", href: "https://www.google.com/maps/place/?q=place_id:ChIJUQBIg6GLsIkR176ASLbVA9Q" },
  { name: "Apple Maps", href: "https://maps.apple.com/place?place-id=IFE3716D44C99087" },
  { name: "Yelp", href: "https://www.yelp.com/biz/williamsburg-med-spa-williamsburg" },
];
