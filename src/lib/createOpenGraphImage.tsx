import { ImageResponse } from "next/og";

import { COLLAGE, type SocialPhotoSet } from "config/social-photos";
import { DEFAULT_TITLE } from "lib/seo";
import { socialFonts } from "lib/social-fonts";
import { GOLD, INK, LINEN, MUTED, PhotoSet, RIVER } from "lib/social-photo-image";
import { BOOKING_PHONE_DISPLAY } from "lib/text-to-book";

/**
 * Site share card (1200x630, Open Graph and Twitter): Tidewater linen, Newsreader headline with "Williamsburg" in
 * italic river blue, Hanken text, and real clinic photos on the right (config/social-photos.ts picks them per page).
 */
type SocialImageProperties = {
  title?: string;
  description?: string;
  /** Photos beside the headline; the collage (Jenny, first earrings, treatment room) when omitted. */
  photos?: SocialPhotoSet;
};

/** The headline part of an SEO title ("Xeomin in Williamsburg, VA | From $250 Cash" -> "Xeomin in Williamsburg, VA"). */
export const socialHeadline = (title: string) => {
  if (title === DEFAULT_TITLE) return "Medical spa in Williamsburg, VA";
  return title.split(/\s+[|·–—]\s+/)[0].trim();
};

const headlineSize = (text: string) => (text.length <= 30 ? 74 : text.length <= 48 ? 62 : text.length <= 70 ? 52 : 44);

/** One span per headline word so mixed styles wrap like text; "Williamsburg" is set in italic river blue. */
export function headlineWords(text: string, accent: string = RIVER) {
  const words = text.split(/\s+/);
  // An array of spans, not a fragment: next/og lays a fragment out as one unbreakable item.
  return words.map((word, index) => {
    const isAccent = /^Williamsburg/.test(word);
    return (
      <span
        key={`${word}-${index}`}
        style={{
          marginRight: index === words.length - 1 ? 0 : "0.24em",
          fontStyle: isAccent ? "italic" : "normal",
          color: isAccent ? accent : undefined,
        }}
      >
        {word}
      </span>
    );
  });
}

/** Font size that keeps the longest word inside the column (Newsreader averages about half an em per letter). */
export const fitTitleSize = (text: string, preferred: number, width: number) => {
  const longest = Math.max(...text.split(/\s+/).map((word) => word.length));
  return Math.min(preferred, Math.floor(width / (longest * 0.52)));
};

export async function createOpenGraphImage({ title = DEFAULT_TITLE, photos = COLLAGE }: SocialImageProperties) {
  const headline = socialHeadline(title);
  const textWidth = photos.kind === "single" && photos.inset ? 500 : 540;

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: LINEN,
          color: INK,
          fontFamily: "Hanken",
        }}
      >
        <div style={{ position: "absolute", left: 64, top: 60, width: textWidth, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", width: 56, height: 3, backgroundColor: GOLD, marginBottom: 22 }} />
          <div style={{ display: "flex", fontSize: 16, fontWeight: 700, letterSpacing: "0.28em", color: RIVER }}>
            WILLIAMSBURG MED SPA
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              width: textWidth,
              marginTop: 18,
              fontFamily: "Newsreader",
              fontSize: fitTitleSize(headline, headlineSize(headline), textWidth),
              lineHeight: 1.04,
              letterSpacing: "-0.02em",
            }}
          >
            {headlineWords(headline)}
          </div>
          <div style={{ display: "flex", marginTop: 22, fontSize: 23, lineHeight: 1.42, color: MUTED, maxWidth: 480 }}>
            Nurse practitioner-led care with Jenny Brady, NP. Every price posted.
          </div>
        </div>

        <div style={{ position: "absolute", left: 64, bottom: 50, display: "flex", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              backgroundColor: INK,
              color: LINEN,
              borderRadius: 999,
              padding: "14px 26px",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {`Text ${BOOKING_PHONE_DISPLAY}`}
          </div>
          {photos.kind === "single" && photos.inset ? null : (
            <div style={{ display: "flex", marginLeft: 20, fontSize: 19, color: MUTED }}>williamsburgmedspa.com</div>
          )}
        </div>

        <PhotoSet
          set={photos}
          box={{ left: 668, top: 40, width: 492, height: 550 }}
          radius={22}
          inset={{ size: 200, overhang: 96, bottom: 36 }}
          scale={0.85}
        />
      </div>
    ),
    { width: 1200, height: 630, fonts: socialFonts() }
  );
}
