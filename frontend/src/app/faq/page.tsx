import type { Metadata } from "next";
import Client from "./Client";
import JsonLd from "../components/JsonLd";
import { allFaqItems } from "@/lib/faq";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about SMAT Concept's services, pricing, process, timelines, and support.",
  alternates: { canonical: "/faq/" },
  openGraph: {
    title: "FAQ | SMAT Concept",
    description:
      "Answers to common questions about SMAT Concept's services, pricing, process, timelines, and support.",
    url: "/faq/",
  },
};

export default function Page() {
  return (
    <>
      {/* FAQPage markup often produces an expanded search result — the content
          was already written, it simply was not marked up. */}
      <JsonLd
        data={[
          faqSchema(allFaqItems()),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq/" },
          ]),
        ]}
      />
      <Client />
    </>
  );
}
