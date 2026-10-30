import type { Metadata } from "next";
import Client from "./Client";
import JsonLd from "../components/JsonLd";
import { breadcrumbSchema, reviewSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "What real SMAT Concept clients say — TheRecord Consults, Folat Autos, Folat Restaurant and Damzz Beauty Lounge on the platforms and installations we delivered.",
  alternates: { canonical: "/testimonials/" },
  openGraph: {
    title: "Testimonials | SMAT Concept",
    description:
      "What real SMAT Concept clients say about the platforms and installations we delivered.",
    url: "/testimonials/",
  },
};

/**
 * Review markup, sourced from the same named clients shown on the page.
 * Kept in sync by hand with testimonials/Client.tsx — four entries, all real.
 */
const reviews = [
  {
    company: "TheRecord Consults",
    author: "Management Team",
    body: "SMAT Concept helped transform our workflow from a manual documentation and spreadsheet-based process into a centralized digital workspace tailored to our operations. The custom dashboard introduced real-time case tracking, operational analytics, SLA monitoring, and improved workflow visibility.",
  },
  {
    company: "Folat Autos",
    author: "Management",
    body: "Before SMAT, our car records lived in notebooks and WhatsApp chats. Now every vehicle, document, and buyer sits in one place — we can see what is selling, what is sitting too long, and share a clean car profile to any serious buyer in seconds.",
  },
  {
    company: "Folat Restaurant",
    author: "Management",
    body: "We can finally see the business without standing in it. Daily sales and expenses reach us in real time, and the end-of-day reconciliation that used to cause arguments is now just a glance at the dashboard.",
  },
  {
    company: "Damzz Beauty Lounge",
    author: "Management",
    body: "The SMAT team handled our camera installation neatly and professionally — tidy cabling, clean mounting, and before they left we were watching every corner of the lounge live from a phone. Real peace of mind.",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          reviewSchema(reviews),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Testimonials", path: "/testimonials/" },
          ]),
        ]}
      />
      <Client />
    </>
  );
}
