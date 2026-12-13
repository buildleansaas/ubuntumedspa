/* eslint-disable @next/next/no-img-element -- next/og renders plain <img> elements */
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { BEFORE_AFTER, SOCIAL_PHOTOS, type SocialPhotoKey, type SocialPhotoSet } from "config/social-photos";

/**
 * Photo blocks for next/og share images. Crops are computed here (object-fit: cover around each photo's focus point)
 * instead of relying on the renderer's object-position support, so every image crops the same way everywhere.
 */
export const LINEN = "#f4f3ef";
export const INK = "#24313a";
export const RIVER = "#436379";
export const MUTED = "#5b6a73";
export const GOLD = "#c9a24e";
export const NIGHT = "#1c262d";

/** Pixel size of each JPEG in src/assets/social (made from the public WebP files, longest side 1000). */
const ASSET_SIZE: Record<SocialPhotoKey, [number, number]> = {
  "baby-earrings": [749, 1000],
  "pearl-stud": [800, 800],
  "flower-stud": [642, 1000],
  triplets: [750, 1000],
  "jenny-portrait": [540, 720],
  "room-window": [750, 1000],
  "room-centrifuge": [570, 1000],
  "plasma-tube": [428, 1000],
  "underarm-treatment": [750, 1000],
  "sweat-mapped": [655, 1000],
  "joint-injection": [698, 1000],
  "xeomin-before": [750, 1000],
  "xeomin-after": [750, 1000],
};

const uriCache = new Map<SocialPhotoKey, string>();
export function socialPhotoUri(key: SocialPhotoKey) {
  let uri = uriCache.get(key);
  if (!uri) {
    const bytes = readFileSync(join(process.cwd(), "src", "assets", "social", `${key}.jpg`));
    uri = `data:image/jpeg;base64,${bytes.toString("base64")}`;
    uriCache.set(key, uri);
  }
  return uri;
}

const focusOf = (key: SocialPhotoKey) => {
  const [x, y] = SOCIAL_PHOTOS[key].focus.split(" ").map((part) => Number.parseFloat(part) / 100);
  return { x, y };
};

type Box = { left: number; top: number; width: number; height: number };

/** One photo cropped to a box ("cover" around its focus point), with rounded corners and an optional linen frame. */
export function Photo({
  photo,
  box,
  radius,
  frame = 0,
  frameColor = LINEN,
  corners,
}: {
  photo: SocialPhotoKey;
  box: Box;
  radius: number;
  frame?: number;
  frameColor?: string;
  /** Per-corner radius override, e.g. to join the before/after pair into one rounded block. */
  corners?: { tl: number; tr: number; br: number; bl: number };
}) {
  const inner = { width: box.width - frame * 2, height: box.height - frame * 2 };
  const [iw, ih] = ASSET_SIZE[photo];
  const scale = Math.max(inner.width / iw, inner.height / ih);
  const rw = Math.ceil(iw * scale);
  const rh = Math.ceil(ih * scale);
  const { x, y } = focusOf(photo);
  const r = corners ?? { tl: radius, tr: radius, br: radius, bl: radius };
  const innerRadius = (value: number) => Math.max(0, value - frame);

  return (
    <div
      style={{
        position: "absolute",
        left: box.left,
        top: box.top,
        width: box.width,
        height: box.height,
        display: "flex",
        padding: frame,
        backgroundColor: frame ? frameColor : "transparent",
        borderRadius: `${r.tl}px ${r.tr}px ${r.br}px ${r.bl}px`,
      }}
    >
      <div
        style={{
          position: "relative",
          display: "flex",
          width: inner.width,
          height: inner.height,
          overflow: "hidden",
          borderRadius: `${innerRadius(r.tl)}px ${innerRadius(r.tr)}px ${innerRadius(r.br)}px ${innerRadius(r.bl)}px`,
        }}
      >
        <img
          src={socialPhotoUri(photo)}
          alt=""
          width={rw}
          height={rh}
          style={{
            position: "absolute",
            left: Math.round((inner.width - rw) * x),
            top: Math.round((inner.height - rh) * y),
            width: rw,
            height: rh,
          }}
        />
      </div>
    </div>
  );
}

function Label({ text, left, top, dark, size }: { text: string; left: number; top: number; dark: boolean; size: number }) {
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        display: "flex",
        padding: `${Math.round(size * 0.55)}px ${Math.round(size * 1.15)}px`,
        borderRadius: 999,
        backgroundColor: dark ? INK : LINEN,
        color: dark ? LINEN : INK,
        fontFamily: "Hanken",
        fontWeight: 700,
        fontSize: size,
      }}
    >
      {text}
    </div>
  );
}

/**
 * Lays a photo set into a box. Single photos put the inset over the lower-left corner; the before/after pair splits the
 * box with labels and the caption underneath; the collage is a tall portrait plus two stacked photos.
 */
export function PhotoSet({
  set,
  box,
  radius,
  inset,
  scale = 1,
  captionColor = MUTED,
  frameColor = LINEN,
}: {
  set: SocialPhotoSet;
  box: Box;
  radius: number;
  /** Size of the inset square and how far it pokes out to the left of the main photo. */
  inset: { size: number; overhang: number; bottom: number };
  scale?: number;
  captionColor?: string;
  frameColor?: string;
}) {
  if (set.kind === "single") {
    const frame = Math.round(10 * scale);
    return (
      <>
        <Photo photo={set.photo} box={box} radius={radius} />
        {set.inset ? (
          <Photo
            photo={set.inset}
            box={{
              left: box.left - inset.overhang,
              top: box.top + box.height - inset.bottom - inset.size,
              width: inset.size,
              height: inset.size,
            }}
            radius={Math.round(radius * 1.25)}
            frame={frame}
            frameColor={frameColor}
          />
        ) : null}
      </>
    );
  }

  if (set.kind === "beforeAfter") {
    const gap = Math.round(6 * scale);
    const captionSpace = Math.round(34 * scale);
    const height = box.height - captionSpace;
    const half = Math.floor((box.width - gap) / 2);
    const labelSize = Math.round(20 * scale);
    const labelTop = box.top + height - Math.round(64 * scale);
    return (
      <>
        <Photo
          photo={BEFORE_AFTER.before}
          box={{ left: box.left, top: box.top, width: half, height }}
          radius={radius}
          corners={{ tl: radius, tr: 0, br: 0, bl: radius }}
        />
        <Photo
          photo={BEFORE_AFTER.after}
          box={{ left: box.left + half + gap, top: box.top, width: box.width - half - gap, height }}
          radius={radius}
          corners={{ tl: 0, tr: radius, br: radius, bl: 0 }}
        />
        <Label text={BEFORE_AFTER.beforeLabel} left={box.left + Math.round(16 * scale)} top={labelTop} dark size={labelSize} />
        <Label text={BEFORE_AFTER.afterLabel} left={box.left + half + gap + Math.round(16 * scale)} top={labelTop} dark={false} size={labelSize} />
        <div
          style={{
            position: "absolute",
            left: box.left,
            top: box.top + height + Math.round(12 * scale),
            width: box.width,
            display: "flex",
            fontFamily: "Hanken",
            fontSize: Math.round(15 * scale),
            color: captionColor,
          }}
        >
          {BEFORE_AFTER.caption}
        </div>
      </>
    );
  }

  const gap = Math.round(12 * scale);
  const tallWidth = Math.round((box.width - gap) * 0.52);
  const sideWidth = box.width - tallWidth - gap;
  const sideHeight = Math.floor((box.height - gap) / 2);
  return (
    <>
      <Photo photo="jenny-portrait" box={{ left: box.left, top: box.top, width: tallWidth, height: box.height }} radius={radius} />
      <Photo
        photo="baby-earrings"
        box={{ left: box.left + tallWidth + gap, top: box.top, width: sideWidth, height: sideHeight }}
        radius={radius}
      />
      <Photo
        photo="room-window"
        box={{ left: box.left + tallWidth + gap, top: box.top + sideHeight + gap, width: sideWidth, height: box.height - sideHeight - gap }}
        radius={radius}
      />
    </>
  );
}
