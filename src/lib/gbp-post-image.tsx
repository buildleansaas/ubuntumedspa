/* eslint-disable @next/next/no-img-element -- next/og renders plain <img> elements */
import { ImageResponse } from "next/og";

import type { GbpHoliday, GbpTemplate } from "config/gbp-posts";
import type { SocialPhotoSet } from "config/social-photos";
import { fitTitleSize, headlineWords } from "lib/createOpenGraphImage";
import { logoDataUri, socialFonts } from "lib/social-fonts";
import { GOLD, INK, LINEN, MUTED, NIGHT, PhotoSet, RIVER } from "lib/social-photo-image";

/**
 * Google Business Profile post images (1200x900, Google's recommended 4:3), in the site's Tidewater style:
 * linen (or night blue for holidays), Newsreader headline with an italic accent, Hanken text, and real clinic photos
 * on the right. The photos come from each post's `photos` in config/gbp-posts.ts.
 */
export const GBP_IMAGE_WIDTH = 1200;
export const GBP_IMAGE_HEIGHT = 900;

export type { GbpHoliday, GbpTemplate };

export type GbpPostImageOptions = {
  template: GbpTemplate;
  title: string;
  subtitle: string;
  priceLine?: string;
  holiday?: GbpHoliday;
  /** Optional override for the small line above the title. */
  kicker?: string;
  /** Words of the title set in italic accent color (a trailing phrase reads best). */
  accent?: string;
  photos: SocialPhotoSet;
};

const DEFAULT_KICKERS: Record<GbpTemplate, string> = {
  spotlight: "Service spotlight",
  question: "Your questions, answered",
  trust: "Meet your nurse practitioner",
  holiday: "From Williamsburg Med Spa",
};

const PALE_GOLD = "#d9c48e";

const titleSize = (title: string, single: boolean) => {
  const n = title.length;
  if (single) return n <= 18 ? 104 : n <= 30 ? 90 : n <= 44 ? 78 : 66;
  return n <= 18 ? 96 : n <= 30 ? 82 : n <= 44 ? 70 : 60;
};

/** Splits the title so the accent phrase (when it is part of the title) renders in italic. */
function Title({
  title,
  accent,
  color,
  accentColor,
  size,
  width,
}: {
  title: string;
  accent?: string;
  color: string;
  accentColor: string;
  size: number;
  width: number;
}) {
  const at = accent ? title.lastIndexOf(accent) : -1;
  const plain = at >= 0 ? title.slice(0, at).trim() : title;
  const italic = at >= 0 ? title.slice(at).trim() : "";
  const words = [
    ...plain.split(/\s+/).filter(Boolean).map((word) => ({ word, italic: false })),
    ...italic.split(/\s+/).filter(Boolean).map((word) => ({ word, italic: true })),
  ];
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        width,
        fontFamily: "Newsreader",
        fontSize: size,
        lineHeight: 1.02,
        letterSpacing: "-0.02em",
        color,
      }}
    >
      {accent ? (
        words.map(({ word, italic: isItalic }, index) => (
          <span
            key={`${word}-${index}`}
            style={{
              marginRight: index === words.length - 1 ? 0 : "0.24em",
              fontStyle: isItalic ? "italic" : "normal",
              color: isItalic ? accentColor : color,
            }}
          >
            {word}
          </span>
        ))
      ) : (
        headlineWords(title, accentColor)
      )}
    </div>
  );
}

export function createGbpPostImage(options: GbpPostImageOptions) {
  const { template, title, subtitle, priceLine, kicker, accent, photos } = options;
  const dark = template === "holiday";
  const bg = dark ? NIGHT : LINEN;
  const ink = dark ? LINEN : INK;
  const accentColor = dark ? PALE_GOLD : RIVER;
  const muted = dark ? "#c3ccd1" : MUTED;
  const pair = photos.kind === "beforeAfter";
  const hasInset = photos.kind === "single" && Boolean(photos.inset);

  // The photo block: a tall panel on the right; the before/after pair is wider and leaves room for the footer.
  const photoBox = pair
    ? { left: 590, top: 56, width: 554, height: 654 }
    : { left: 600, top: 56, width: 544, height: 788 };
  const textWidth = pair ? 470 : hasInset ? 440 : 480;

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: bg,
          color: ink,
          fontFamily: "Hanken",
        }}
      >
        <div style={{ position: "absolute", left: 72, top: 92, width: textWidth, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", width: 64, height: 3, backgroundColor: GOLD, marginBottom: 26 }} />
          <div
            style={{
              display: "flex",
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: "0.26em",
              textTransform: "uppercase",
              color: dark ? PALE_GOLD : RIVER,
            }}
          >
            {kicker ?? DEFAULT_KICKERS[template]}
          </div>
          <div style={{ display: "flex", marginTop: 22 }}>
            <Title title={title} accent={accent} color={ink} accentColor={accentColor} size={fitTitleSize(title, titleSize(title, !pair), textWidth)} width={textWidth} />
          </div>
          <div style={{ display: "flex", marginTop: 26, fontSize: 25, lineHeight: 1.45, color: muted, maxWidth: hasInset ? 400 : 460 }}>
            {subtitle}
          </div>
          {priceLine ? (
            <div style={{ display: "flex", marginTop: 32 }}>
              <div
                style={{
                  display: "flex",
                  border: `1.5px solid ${GOLD}`,
                  borderRadius: 999,
                  padding: "10px 20px",
                  fontSize: 19,
                  fontWeight: 700,
                  color: dark ? LINEN : INK,
                  backgroundColor: dark ? "rgba(255,255,255,0.04)" : "#fbf8f0",
                }}
              >
                {priceLine}
              </div>
            </div>
          ) : null}
        </div>

        <PhotoSet
          set={photos}
          box={photoBox}
          radius={26}
          inset={{ size: 250, overhang: 130, bottom: 74 }}
          captionColor={muted}
          frameColor={bg}
        />

        <div style={{ position: "absolute", left: 72, bottom: 56, display: "flex", alignItems: "center" }}>
          <img src={logoDataUri()} alt="" width={44} height={60} style={{ width: 44, height: 60 }} />
          <div style={{ display: "flex", flexDirection: "column", marginLeft: 14 }}>
            <div style={{ display: "flex", fontFamily: "Newsreader", fontSize: 26, color: ink }}>Williamsburg Med Spa</div>
            <div style={{ display: "flex", fontSize: 16, color: muted, marginTop: 2 }}>
              {pair ? "Nurse practitioner-led · Williamsburg, VA" : "Jenny Brady, NP · (804) 738-9483"}
            </div>
          </div>
        </div>

        {pair ? (
          <div
            style={{
              position: "absolute",
              right: 56,
              bottom: 52,
              display: "flex",
              backgroundColor: INK,
              color: LINEN,
              borderRadius: 999,
              padding: "14px 26px",
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            (804) 738-9483
          </div>
        ) : null}
      </div>
    ),
    { width: GBP_IMAGE_WIDTH, height: GBP_IMAGE_HEIGHT, fonts: socialFonts() }
  );
}
