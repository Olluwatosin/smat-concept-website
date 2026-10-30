import type { Metadata } from "next";
import Client from "./Client";
import JsonLd from "../../components/JsonLd";
import { getService } from "@/lib/services";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Networking & Security",
  description:
    "Enterprise-grade networking, connectivity, and cybersecurity solutions from SMAT Concept.",
  alternates: { canonical: "/services/networking/" },
  openGraph: {
    title: "Networking & Security | SMAT Concept",
    description:
      "Enterprise-grade networking, connectivity, and cybersecurity solutions from SMAT Concept.",
    url: "/services/networking/",
  },
};

const service = getService("networking")!;

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: service.name, path: `/services/networking/` },
          ]),
        ]}
      />
      <Client />
    </>
  );
}
