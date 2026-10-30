import type { Metadata } from "next";
import Client from "./Client";
import JsonLd from "../../components/JsonLd";
import { getService } from "@/lib/services";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Web Development",
  description:
    "Fast, beautiful, revenue-generating websites and web apps built with Next.js by SMAT Concept.",
  alternates: { canonical: "/services/web-development/" },
  openGraph: {
    title: "Web Development | SMAT Concept",
    description:
      "Fast, beautiful, revenue-generating websites and web apps built with Next.js by SMAT Concept.",
    url: "/services/web-development/",
  },
};

const service = getService("web-development")!;

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: service.name, path: `/services/web-development/` },
          ]),
        ]}
      />
      <Client />
    </>
  );
}
