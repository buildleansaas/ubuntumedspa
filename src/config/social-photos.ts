/**
 * Real clinic photos used in share images (Open Graph, Twitter, Google Business Profile posts).
 * The same released photos as config/clinic-photos.ts and public/jenny.jpg, resized to JPEG in src/assets/social because
 * next/og cannot read WebP. Resized and cropped only, never retouched (clinic-photos.ts rules apply).
 * `size` is the JPEG's pixel size (a test checks it), so crops never stretch a photo.
 * The baby piercing photos were taken at home: nothing placed next to them may say they were taken at the clinic.
 */
export const SOCIAL_PHOTOS = {
  "baby-earrings": { source: "/clinic/blomdahl-baby-first-earrings.webp", focus: "55% 30%", size: [749, 1000] },
  "pearl-stud": { source: "/clinic/blomdahl-pearl-stud.webp", focus: "50% 45%", size: [800, 800] },
  "flower-stud": { source: "/clinic/blomdahl-child-flower-stud.webp", focus: "60% 40%", size: [642, 1000] },
  triplets: { source: "/clinic/blomdahl-jenny-triplets-first-earrings.webp", focus: "50% 40%", size: [750, 1000] },
  "jenny-portrait": { source: "/jenny.jpg", focus: "50% 30%", size: [540, 720] },
  "room-window": { source: "/clinic/treatment-room-chair-window.webp", focus: "50% 70%", size: [750, 1000] },
  "room-centrifuge": { source: "/clinic/treatment-room-chair-centrifuge.webp", focus: "30% 55%", size: [570, 1000] },
  "plasma-tube": { source: "/clinic/prp-spun-plasma-tube.webp", focus: "50% 60%", size: [428, 1000] },
  "underarm-treatment": { source: "/clinic/hyperhidrosis-jenny-treating-underarm.webp", focus: "50% 40%", size: [750, 1000] },
  "sweat-mapped": { source: "/clinic/hyperhidrosis-sweat-test-mapped.webp", focus: "50% 50%", size: [655, 1000] },
  "joint-injection": { source: "/clinic/joint-jenny-injecting-carpal-tunnel.webp", focus: "50% 45%", size: [698, 1000] },
  "xeomin-before": { source: "/clinic/xeomin-crows-feet-left-before.webp", focus: "40% 50%", size: [750, 1000] },
  "xeomin-after": { source: "/clinic/xeomin-crows-feet-left-after.webp", focus: "40% 50%", size: [750, 1000] },
} as const;

export type SocialPhotoKey = keyof typeof SOCIAL_PHOTOS;
export const SOCIAL_PHOTO_KEYS = Object.keys(SOCIAL_PHOTOS) as SocialPhotoKey[];

/**
 * What sits beside the headline: one photo with an optional smaller inset, the Xeomin before/after pair, or the
 * three-photo collage (Jenny, first earrings, the treatment room).
 */
export type SocialPhotoSet =
  | { kind: "single"; photo: SocialPhotoKey; inset?: SocialPhotoKey }
  | { kind: "beforeAfter" }
  | { kind: "collage" };

export const COLLAGE: SocialPhotoSet = { kind: "collage" };

/** Labels and the caption the before/after pair always carries (crow's feet, left eye, clinic-photos.ts facts). */
export const BEFORE_AFTER = {
  before: "xeomin-before",
  after: "xeomin-after",
  beforeLabel: "Before",
  afterLabel: "A few days after",
  caption: "After Xeomin®: real patient, not retouched; lighting differs. Results vary.",
} as const;

const EAR: SocialPhotoSet = { kind: "single", photo: "baby-earrings", inset: "pearl-stud" };
const PRP: SocialPhotoSet = { kind: "single", photo: "room-centrifuge", inset: "plasma-tube" };
const SWEAT: SocialPhotoSet = { kind: "single", photo: "underarm-treatment", inset: "sweat-mapped" };
const ROOM: SocialPhotoSet = { kind: "single", photo: "room-window", inset: "jenny-portrait" };
const PAIR: SocialPhotoSet = { kind: "beforeAfter" };

/** Share image photos per procedure page; procedures not listed (B-12, the skincare products) get the collage. */
export const PROCEDURE_SOCIAL_PHOTOS: Record<string, SocialPhotoSet> = {
  "blomdahl-ear-piercing": EAR,
  xeomin: PAIR,
  botox: PAIR,
  "hyperhidrosis-treatment": SWEAT,
  "joint-restoration": { kind: "single", photo: "joint-injection", inset: "plasma-tube" },
  "prp-facial": PRP,
  "microneedling-with-prp": PRP,
  "prp-face-lift": PRP,
  "prp-breast-lift": PRP,
  "prp-hair-restoration": PRP,
  "oh-shot": ROOM,
  "pe-shot": ROOM,
  "co2-v-lift-for-women": ROOM,
};

export const procedureSocialPhotos = (slug: string): SocialPhotoSet => PROCEDURE_SOCIAL_PHOTOS[slug] ?? COLLAGE;

/** Blog share image photos, picked from the post's slug. */
export function blogSocialPhotos(slug: string): SocialPhotoSet {
  if (/pierc|blomdahl|earring/.test(slug)) return EAR;
  if (/xeomin|wrinkle|crow|forehead|frown|neurotoxin/.test(slug)) return PAIR;
  if (/hyperhidrosis|sweat/.test(slug)) return SWEAT;
  if (/joint|knee|carpal|arthritis/.test(slug)) return PROCEDURE_SOCIAL_PHOTOS["joint-restoration"];
  if (/prp|platelet|microneedling|hair|vampire/.test(slug)) return PRP;
  if (/oh-shot|pe-shot|intima|vagin|libido|erect/.test(slug)) return ROOM;
  return COLLAGE;
}
