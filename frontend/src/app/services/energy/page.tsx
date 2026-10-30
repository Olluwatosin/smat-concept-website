import type { Metadata } from "next";
import Client from "./Client";
import JsonLd from "../../components/JsonLd";
import { getService } from "@/lib/services";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Energy Solutions",
  description:
    "Reliable solar and energy solutions engineered by SMAT Concept for homes and businesses.",
  alternates: { canonical: "/services/energy/" },
  openGraph: {
    title: "Energy Solutions | SMAT Concept",
    description:
      "Reliable solar and energy solutions engineered by SMAT Concept for homes and businesses.",
    url: "/services/energy/",
  },
};

const service = getService("energy")!;

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: service.name, path: `/services/energy/` },
          ]),
        ]}
      />
      <Client />
    </>
  );
}
