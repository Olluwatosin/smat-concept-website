import type { Metadata } from "next";
import Client from "./Client";
import JsonLd from "../../components/JsonLd";
import { getService } from "@/lib/services";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "AI Workspace Apps",
  description:
    "Custom internal tools supercharged with LLM integration and intelligent automation, built by SMAT Concept.",
  alternates: { canonical: "/services/ai-workspace/" },
  openGraph: {
    title: "AI Workspace Apps | SMAT Concept",
    description:
      "Custom internal tools supercharged with LLM integration and intelligent automation, built by SMAT Concept.",
    url: "/services/ai-workspace/",
  },
};

const service = getService("ai-workspace")!;

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: service.name, path: `/services/ai-workspace/` },
          ]),
        ]}
      />
      <Client />
    </>
  );
}
