import type { Metadata } from "next";
import Client from "./Client";
import JsonLd from "../../components/JsonLd";
import { getService } from "@/lib/services";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Digital Skills Training",
  description:
    "Practical digital skills and technology training programmes delivered by SMAT Concept.",
  alternates: { canonical: "/services/digital-training/" },
  openGraph: {
    title: "Digital Skills Training | SMAT Concept",
    description:
      "Practical digital skills and technology training programmes delivered by SMAT Concept.",
    url: "/services/digital-training/",
  },
};

const service = getService("digital-training")!;

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: service.name, path: `/services/digital-training/` },
          ]),
        ]}
      />
      <Client />
    </>
  );
}
