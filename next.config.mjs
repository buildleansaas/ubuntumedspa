import addMDX from "@next/mdx";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

import { CLEANUP_REDIRECTS } from "./src/config/cleanup-redirects.mjs";
import { REMOVED_URL_REDIRECTS } from "./src/config/removed-redirects.mjs";

/** @type {import("next").NextConfig} */
const nextConfig = {
  // Next 15 streams metadata into <body> for clients it does not class as HTML-limited bots
  // (Googlebot included). Keep every title/description/canonical in <head>, as on Next 13.
  htmlLimitedBots: /.*/,
  // Share images and the gift card PNG read the brand fonts and the logo from disk at request time (lib/social-fonts.ts).
  outputFileTracingIncludes: {
    "/**": ["./src/assets/fonts/*.ttf", "./src/assets/social/*.jpg", "./public/logo.png"],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "williamsburgmedspa.com" }],
        destination: "https://www.williamsburgmedspa.com/:path*",
        statusCode: 308,
      },
      {
        // The production deployment's vercel.app alias served the whole site (200) and showed up in Google.
        // Branch previews use other hosts and stay reachable for review (Vercel marks them noindex).
        source: "/:path*",
        has: [{ type: "host", value: "ubuntumedspa.vercel.app" }],
        destination: "https://www.williamsburgmedspa.com/:path*",
        statusCode: 308,
      },
      {
        source: "/procedures/feminine-intimacy-prp-protocols",
        destination: "/procedures/oh-shot",
        permanent: true,
      },
      {
        source: "/procedures/male-intimacy-prp-protocols",
        destination: "/procedures/pe-shot",
        permanent: true,
      },
      {
        source: "/blog/revitalize-sexual-health-female-intimacy-prp-protocols-vaginal-dryness",
        destination: "/blog/oh-shot-for-vaginal-dryness-what-to-know",
        permanent: true,
      },
      {
        source: "/procedures/feminine-intimacy-prp-protocols/for/vaginal-dryness",
        destination: "/blog/oh-shot-for-vaginal-dryness-what-to-know",
        permanent: true,
      },
      {
        source: "/procedures/feminine-intimacy-prp-protocols/for/urinary-incontinence",
        destination: "/procedures/oh-shot",
        permanent: true,
      },
      {
        source: "/procedures/feminine-intimacy-prp-protocols/for/dyspareunia",
        destination: "/procedures/oh-shot",
        permanent: true,
      },
      {
        source: "/procedures/feminine-intimacy-prp-protocols/for/low-libido",
        destination: "/procedures/oh-shot",
        permanent: true,
      },
      {
        source: "/procedures/feminine-intimacy-prp-protocols/for/sexual-dysfunction",
        destination: "/procedures/oh-shot",
        permanent: true,
      },
      {
        source: "/procedures/feminine-intimacy-prp-protocols/for/lichen-sclerosus",
        destination: "/procedures/oh-shot",
        permanent: true,
      },
      {
        source: "/procedures/feminine-intimacy-prp-protocols/treating-vaginal-dryness",
        destination: "/blog/oh-shot-for-vaginal-dryness-what-to-know",
        permanent: true,
      },
      {
        source: "/procedures/feminine-intimacy-prp-protocols/treating-urinary-incontinence",
        destination: "/procedures/oh-shot",
        permanent: true,
      },
      {
        source: "/procedures/feminine-intimacy-prp-protocols/treating-dyspareunia",
        destination: "/procedures/oh-shot",
        permanent: true,
      },
      {
        source: "/procedures/feminine-intimacy-prp-protocols/treating-low-libido",
        destination: "/procedures/oh-shot",
        permanent: true,
      },
      {
        source: "/procedures/feminine-intimacy-prp-protocols/treating-sexual-dysfunction",
        destination: "/procedures/oh-shot",
        permanent: true,
      },
      {
        source: "/procedures/feminine-intimacy-prp-protocols/treating-lichen-sclerosus",
        destination: "/procedures/oh-shot",
        permanent: true,
      },
      {
        source: "/procedures/o-shot",
        destination: "/procedures/oh-shot",
        statusCode: 301,
      },
      {
        source: "/procedures/o-shot/for/:ailmentSlug",
        destination: "/procedures/oh-shot",
        statusCode: 301,
      },
      {
        source: "/blog/o-shot-for-vaginal-dryness-what-to-know",
        destination: "/blog/oh-shot-for-vaginal-dryness-what-to-know",
        statusCode: 301,
      },
      {
        source: "/blog/o-shot-for-urinary-incontinence-williamsburg-va",
        destination: "/blog/oh-shot-for-urinary-incontinence-williamsburg-va",
        statusCode: 301,
      },
      {
        source: "/procedure/o-shot/:path*",
        destination: "/procedure/oh-shot/:path*",
        statusCode: 301,
      },
      {
        source: "/blog/o-shot/:path*",
        destination: "/blog/oh-shot/:path*",
        statusCode: 301,
      },
      {
        source: "/procedures/p-shot",
        destination: "/procedures/pe-shot",
        statusCode: 301,
      },
      {
        source: "/procedures/p-shot/for/:ailmentSlug",
        destination: "/procedures/pe-shot",
        statusCode: 301,
      },
      {
        source: "/procedure/pshot-consultation-confidence.webp",
        destination: "/procedure/pe-shot-consultation-confidence.webp",
        statusCode: 301,
      },
      {
        source: "/affiliates",
        destination: "/consult",
        permanent: true,
      },
      {
        source: "/affiliates/:path*",
        destination: "/consult",
        permanent: true,
      },
      {
        source: "/procedures/blohmdahl-ear-piercing",
        destination: "/procedures/blomdahl-ear-piercing",
        permanent: true,
      },
      {
        source: "/procedures/blohmdahl-ear-piercing/near/:areaSlug",
        destination: "/procedures/blomdahl-ear-piercing",
        permanent: true,
      },
      // 2026-10 consolidation: fold thin or duplicate pages into one owner per intent.
      // See docs/seo/piercing-consolidation-2026-10.md.
      ...[
        ["/blog/medical-ear-piercing-in-williamsburg-va-blohmdahl", "/procedures/blomdahl-ear-piercing"],
        ["/blog/blomdahl-ear-piercing-williamsburg-va", "/procedures/blomdahl-ear-piercing"],
        ["/blog/ear-piercing-cost-williamsburg-va", "/procedures/blomdahl-ear-piercing"],
        ["/blog/baby-ear-piercing-williamsburg-va", "/procedures/blomdahl-ear-piercing/for/children"],
        ["/blog/childrens-first-ear-piercing-williamsburg-va", "/procedures/blomdahl-ear-piercing/for/children"],
        ["/blog/pediatric-nurse-ear-piercing-williamsburg-va", "/procedures/blomdahl-ear-piercing/for/children"],
        ["/procedures/blomdahl-ear-piercing/for/babies", "/procedures/blomdahl-ear-piercing/for/children"],
        ["/blog/hypoallergenic-ear-piercing-sensitive-skin", "/procedures/blomdahl-ear-piercing/for/sensitive-ears"],
        ["/blog/ear-re-piercing-williamsburg-va", "/procedures/blomdahl-ear-piercing/for/re-piercing"],
        ["/procedures/blomdahl-ear-piercing/near/james-city-county-va", "/procedures/blomdahl-ear-piercing"],
        ["/procedures/blomdahl-ear-piercing/near/toano-va", "/procedures/blomdahl-ear-piercing"],
        ["/procedures/blomdahl-ear-piercing/near/norge-va", "/procedures/blomdahl-ear-piercing"],
        ["/procedures/blomdahl-ear-piercing/near/lightfoot-va", "/procedures/blomdahl-ear-piercing"],
        ["/procedures/blomdahl-ear-piercing/near/new-town-va", "/procedures/blomdahl-ear-piercing"],
        ["/procedures/blomdahl-ear-piercing/near/kingsmill-va", "/procedures/blomdahl-ear-piercing"],
        ["/procedures/blomdahl-ear-piercing/near/fords-colony-va", "/procedures/blomdahl-ear-piercing"],
        ["/locations/toano-va", "/locations/williamsburg-va"],
        ["/locations/norge-va", "/locations/williamsburg-va"],
        ["/locations/lightfoot-va", "/locations/williamsburg-va"],
        ["/locations/new-town-va", "/locations/williamsburg-va"],
        ["/locations/kingsmill-va", "/locations/williamsburg-va"],
        ["/locations/fords-colony-va", "/locations/williamsburg-va"],
        ["/procedures/botox/near/williamsburg-va", "/procedures/botox"],
        ["/procedures/xeomin/near/williamsburg-va", "/procedures/xeomin"],
        // 2026-11: the retired /procedures/botox/for/* concern pages now live at /procedures/xeomin/for/*.
        // These must stay above the /procedures/botox/for/:ailmentSlug catch-all (first match wins).
        // XEOMIN_CLUSTER_REDIRECTS in src/lib/xeomin-concerns.ts lists the same pairs. xeomin-concerns.test.ts checks each
        // pair appears here above the catch-all; botox-honesty.test.ts checks the four /procedures/botox/for/* pairs.
        ["/procedures/botox/for/frown-lines", "/procedures/xeomin/for/frown-lines"],
        ["/procedures/botox/for/forehead-lines", "/procedures/xeomin/for/forehead-lines"],
        ["/procedures/botox/for/crows-feet", "/procedures/xeomin/for/crows-feet"],
        ["/procedures/botox/for/lip-flip", "/procedures/xeomin/for/lip-flip"],
        ["/procedures/xeomin/for/glabellar-lines", "/procedures/xeomin/for/frown-lines"],
        ["/procedures/xeomin/for/forehead-wrinkles", "/procedures/xeomin/for/forehead-lines"],
        ["/procedures/botox/for/:ailmentSlug", "/procedures/botox"],
        ["/procedures/oh-shot/for/:ailmentSlug", "/procedures/oh-shot"],
        // 2026-11: underarm, palms, and feet are live satellite pages again (lib/service-satellites.ts); the other
        // hyperhidrosis /for/ slugs still fold into the hub.
        [
          "/procedures/hyperhidrosis-treatment/for/:ailmentSlug((?!(?:underarm-sweating|sweaty-palms|sweaty-feet)(?:/|$))[^/]+)",
          "/procedures/hyperhidrosis-treatment",
        ],
        ["/blog/beginners-guide-to-platelet-rich-plasma-therapy", "/procedures"],
        ["/blog/naturally-heal-joint-pain-prp-therapy", "/procedures/joint-restoration"],
        ["/blog/hair-loss-got-you-down-discover-prp-your-new-ally-in-hair-restoration", "/procedures/prp-hair-restoration"],
        ["/blog/unleashing-the-power-of-the-prp-facelift-your-non-surgical-key-to-youthful-skin", "/procedures/prp-face-lift"],
      ].map(([source, destination]) => ({ source, destination, permanent: true })),
      // 2026-12-04: retired alternatives posts and town-name service copies (src/config/cleanup-redirects.mjs).
      ...CLEANUP_REDIRECTS.map(([source, destination]) => ({ source, destination, permanent: true })),
      // 2026-11-03 (issue #147): filler is no longer offered and Jenny's surname is now Brady.
      ...REMOVED_URL_REDIRECTS.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/photo-*",
      },
    ],
  },
};

export default addMDX({
  options: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug],
  },
})(nextConfig);
