import type { Metadata } from "next";
import Link from "next/link";

import StructuredData from "components/structured-data";
import { Button } from "components/ui/button";
import { AFTER_HEADER, BUTTON_ROW, H1, INTRO, ROW, ROWS, Section, SectionHeader } from "components/layout";
import { listingProfiles, officialProfiles } from "data/official-profiles";
import { CLINIC, TRAVEL_ANSWER, pricedServices } from "lib/clinic-facts";
import contentDates from "config/content-dates.json";
import { buildPageMetadata } from "lib/metadata";
import { CARD_PRICE_SENTENCE } from "lib/price";
import { bookingTelHref } from "lib/text-to-book";

// The clinic's facts on one page (ubuntumedspa#204; Austin, 2026-12-14): who provides treatments, where, what is
// offered at what price, what is not offered, whether we travel, and how to book. Every line repeats a fact the site
// already states elsewhere; prices come from the commerce catalog through lib/clinic-facts.
export const metadata: Metadata = buildPageMetadata({
  title: "About Williamsburg Med Spa | Jenny Brady, NP, Williamsburg VA",
  description:
    "Williamsburg Med Spa facts: nurse practitioner Jenny Brady, 3900 Powhatan Parkway, hours, each service and its price, and how to book by text or call.",
  canonical: "/about",
});

const listings = [...officialProfiles, ...listingProfiles];

// The date this page's facts last changed (git history, via pnpm content-dates).
const updated = new Date(`${(contentDates as Record<string, string>)["/about"]}T12:00:00Z`).toLocaleDateString("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

// Jenny's Virginia nurse practitioner license record (APRN 0024166070), the primary source for her credentials.
const LICENSE_URL = "https://dhp.virginiainteractive.org/Lookup/Detail/0024166070";

export default function AboutPage() {
  const services = pricedServices();
  return (
    <>
      <StructuredData type="Breadcrumb" breadCrumbs={["Home", "About"]} />

      <Section tight labelledBy="about-heading">
        <div className="max-w-3xl">
          <h1 id="about-heading" className={H1}>
            About Williamsburg Med Spa
          </h1>
          <p className={`mt-6 ${INTRO}`} data-about-summary>
            {CLINIC.name} is a nurse practitioner-led medical spa at {CLINIC.street} in {CLINIC.cityLine}. Every treatment
            is provided by {CLINIC.provider}. Visits are by appointment: text or call {CLINIC.phone} to book.
          </p>
          <p className="mt-4 text-sm text-base-content/70">Updated {updated}</p>
        </div>
      </Section>

      <Section labelledBy="who">
        <SectionHeader id="who" title="Who provides treatments?" />
        <div className="mt-6 max-w-[62ch] space-y-4 text-lg leading-relaxed text-base-content/80">
          <p>
            Treatments are provided by {CLINIC.provider}, a certified pediatric nurse practitioner with 26
            years in medicine and six years dedicated to aesthetics. She is a Cellular Medicine Association-certified
            Feminine Intimacy Protocol provider and a certified Blomdahl medical ear piercing provider.
          </p>
          <p>
            <Link className="underline underline-offset-4" href="/staff/jenny-brady">
              Read more about Jenny Brady
            </Link>
          </p>
          <p>
            Her Virginia nurse practitioner license (APRN 0024166070) is listed on the{" "}
            <a className="underline underline-offset-4" href={LICENSE_URL} rel="noopener" target="_blank">
              Virginia Department of Health Professions license lookup
            </a>
            .
          </p>
        </div>
      </Section>

      <Section labelledBy="where">
        <SectionHeader id="where" title="Where is the clinic, and when is it open?" />
        <div className="mt-6 max-w-[62ch] space-y-4 text-lg leading-relaxed text-base-content/80">
          <p>
            The clinic is at {CLINIC.street}, {CLINIC.cityLine}. Patients visit from {CLINIC.areas.slice(0, -1).join(", ")}, and{" "}
            {CLINIC.areas[CLINIC.areas.length - 1]}.
          </p>
        </div>
        <div className={`${AFTER_HEADER} max-w-3xl ${ROWS}`}>
          {CLINIC.hours.map((row) => (
            <div key={row.days} className={ROW}>
              <span className="text-base-content">{row.days}</span>
              <span className="text-base-content/80">{row.time}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section labelledBy="travel">
        <SectionHeader id="travel" title="Does the clinic travel to patients?" />
        <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-base-content/80">{TRAVEL_ANSWER}</p>
      </Section>

      <Section labelledBy="services">
        <SectionHeader
          id="services"
          title="What is offered, and what does it cost?"
          intro={`Cash price first. ${CARD_PRICE_SENTENCE}`}
        />
        <div className={`${AFTER_HEADER} max-w-4xl ${ROWS}`}>
          {services.map((service) => (
            <div key={service.href} className={ROW} data-about-service>
              <Link className="text-base-content underline-offset-4 hover:underline" href={service.href}>
                {service.name}
              </Link>
              <span className="text-base-content/80">{service.price}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section labelledBy="not-offered">
        <SectionHeader id="not-offered" title="What is not offered" />
        <ul className="mt-6 max-w-[62ch] list-disc space-y-3 pl-6 text-lg leading-relaxed text-base-content/80">
          <li>We do not offer Botox® brand. The wrinkle relaxer we use is Xeomin®, a Botox® alternative.</li>
          <li>We do not offer dermal or lip fillers.</li>
          <li>We do not bill insurance or provide insurance claim paperwork. Treatments are paid directly.</li>
        </ul>
      </Section>

      <Section labelledBy="book">
        <SectionHeader id="book" title="How do I book?" />
        <div className="mt-6 max-w-[62ch] space-y-4 text-lg leading-relaxed text-base-content/80">
          <p>
            Text or call Jenny at {CLINIC.phone} to pick a time. Some treatments can be paid online first; then text or call
            to book. You can also send the consultation form, and most consultation requests receive a response within 2
            business days.
          </p>
        </div>
        <div className={`${AFTER_HEADER} ${BUTTON_ROW}`}>
          <Button asChild size="lg">
            <a href={bookingTelHref}>Call {CLINIC.phone}</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/consult">Send the consultation form</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/prices">See all prices</Link>
          </Button>
        </div>
      </Section>

      <Section labelledBy="listings">
        <SectionHeader id="listings" title="Find the clinic elsewhere" />
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-lg">
          {listings.map((profile) => (
            <li key={profile.href}>
              <a className="underline underline-offset-4" href={profile.href} rel="noopener" target="_blank">
                {profile.name}
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
