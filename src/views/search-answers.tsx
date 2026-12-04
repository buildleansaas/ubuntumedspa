import React from "react";
import Link from "next/link";

import { cardGridFor, Section } from "components/layout";

// Searches the homepage shows up for, each answered under its own H2 (ScaleSleek f_vh33afabed, 2026-11-06).
// The clinic uses only Xeomin (it does not offer Botox® brand). 2026-12-04: the Hydrafacial and dermal filler answers were removed;
// the homepage covers only treatments the clinic offers.
export type SearchAnswer = {
  id: string;
  heading: string;
  question: string;
  answer: string;
  links: Array<{ href: string; label: string }>;
  more?: React.ReactNode;
};

export const getSearchAnswers = (xeominCash: string, xeominCard: string): SearchAnswer[] => [
  {
    id: "home-botox-alternative",
    heading: "A Botox alternative in Williamsburg, VA: we use Xeomin®",
    question: "Do you offer Botox® in Williamsburg?",
    answer: `No. We use Xeomin®, a wrinkle relaxer in the same category as Botox®, for frown lines, forehead lines, and crow's feet. Xeomin starts at ${xeominCash} cash (${xeominCard} by card or online), and Jenny Brady, MSN, RN, CPNP, PMHS plans every treatment.`,
    links: [
      { href: "/procedures/botox", label: "Botox alternative in Williamsburg, VA" },
      { href: "/procedures/xeomin", label: "Xeomin in Williamsburg" },
      { href: "/blog/botox-vs-xeomin-williamsburg-va", label: "Xeomin vs. Botox®" },
    ],
  },
];

export default function SearchAnswers({ xeominCash, xeominCard }: { xeominCash: string; xeominCard: string }) {
  return (
    <Section tight label="Botox alternative in Williamsburg" data-search-answers>
      <div className={cardGridFor(getSearchAnswers(xeominCash, xeominCard).length)}>
        {getSearchAnswers(xeominCash, xeominCard).map((item) => (
          <article key={item.id} aria-labelledby={item.id}>
            <h2 id={item.id} className="font-display text-xl leading-snug tracking-tight text-base-content/90">
              {item.heading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-base-content/75">
              <strong className="font-medium text-base-content">{item.question}</strong> {item.answer}
            </p>
            {item.more ? (
              <p className="mt-2 text-sm leading-relaxed text-base-content/75">{item.more}</p>
            ) : null}
            {item.links.length ? (
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                {item.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="link link-primary text-sm">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </div>
    </Section>
  );
}
