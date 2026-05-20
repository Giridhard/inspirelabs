import type { Metadata } from "next";
import { DetailPageHero } from "@/components/shared/DetailPageHero";
import { ContactPaths } from "@/components/contact/ContactPaths";
import { ContactRegisteredOffice } from "@/components/contact/ContactRegisteredOffice";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Start the right conversation — partnerships, press, careers, brand inquiries for Inspirelabs.",
  path: "/contact",
});

/**
 * /contact — strict Figma replication.
 *   1. Hero (252:2209)
 *   2. Contact paths — 4 routed cards 3+1 (252:2210) [Investor briefing #5 removed per spec]
 *   3. Registered office + inquiry form on bg #f9f2ec (252:2284)
 */
export default function ContactPage() {
  return (
    <>
      <DetailPageHero
        eyebrow="CONTACT"
        heading={[{ text: "Start the " }, { text: "right conversation.", accent: true }]}
        paragraphs={[
          "Whether you are a brand, partner, analyst, journalist, or builder, use the contact paths below to reach the right team.",
        ]}
        cta={{ label: "Start Now", href: "#contact-form" }}
        ctaSmall
        image="contact-hero.png"
        imageFigmaNode="252:2209"
        imageAlt="Start the right conversation"
        align="start"
      />
      <ContactPaths />
      <section id="contact-form">
        <ContactRegisteredOffice />
      </section>
    </>
  );
}
