import type { Metadata } from "next";
import Client from "./Client";
import JsonLd from "../../components/JsonLd";
import { getService } from "@/lib/services";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Document Digitalization",
  description:
    "Digitise and organise your records with SMAT Concept's secure document digitalization services.",
  alternates: { canonical: "/services/document-digitalization/" },
  openGraph: {
    title: "Document Digitalization | SMAT Concept",
    description:
      "Digitise and organise your records with SMAT Concept's secure document digitalization services.",
    url: "/services/document-digitalization/",
  },
};

const service = getService("document-digitalization")!;

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: service.name, path: `/services/document-digitalization/` },
          ]),
        ]}
      />
      <Client />
    </>
  );
}
