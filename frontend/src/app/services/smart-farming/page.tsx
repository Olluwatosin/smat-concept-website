import type { Metadata } from "next";
import Client from "./Client";
import JsonLd from "../../components/JsonLd";
import { getService } from "@/lib/services";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Smart Farming & Precision Agriculture",
  description:
    "IoT-powered precision agriculture solutions for the modern African farm from SMAT Concept.",
  alternates: { canonical: "/services/smart-farming/" },
  openGraph: {
    title: "Smart Farming & Precision Agriculture | SMAT Concept",
    description:
      "IoT-powered precision agriculture solutions for the modern African farm from SMAT Concept.",
    url: "/services/smart-farming/",
  },
};

const service = getService("smart-farming")!;

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: service.name, path: `/services/smart-farming/` },
          ]),
        ]}
      />
      <Client />
    </>
  );
}
