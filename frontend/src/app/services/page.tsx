import type { Metadata } from "next";
import Client from "./Client";
import JsonLd from "../components/JsonLd";
import { SERVICES } from "@/lib/services";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Technology Services in Nigeria",
  description:
    "Eleven specialist divisions — data analysis, AI workspace apps, web development, IoT, smart farming, CCTV and home automation, networking, solar energy, document digitalization and digital training. Built for Nigerian businesses.",
  alternates: { canonical: "/services/" },
  openGraph: {
    title: "Technology Services in Nigeria | SMAT Concept",
    description:
      "Eleven specialist divisions covering data, AI, web, IoT, security, energy and training — delivered end to end for African businesses.",
    url: "/services/",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "SMAT Concept service divisions",
            itemListElement: SERVICES.map((service, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: serviceSchema(service),
            })),
          },
        ]}
      />
      <Client />
    </>
  );
}
