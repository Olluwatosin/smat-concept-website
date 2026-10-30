import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/company";
import { SERVICES } from "@/lib/services";
import { ARTICLES } from "@/lib/blog";

/**
 * Generated from the route registries rather than hand-maintained.
 *
 * The previous public/sitemap.xml had drifted: it listed /services/iot, which
 * nothing on the site linked to, and every URL omitted the trailing slash that
 * `trailingSlash: true` requires — so all 22 entries were 308 redirects.
 */

// `trailingSlash: true` in next.config.ts — canonical URLs must match.
const url = (path: string) => `${SITE_URL}${path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const core: MetadataRoute.Sitemap = ([
    { url: url("/"), changeFrequency: "weekly", priority: 1.0 },
    { url: url("/services/"), changeFrequency: "monthly", priority: 0.9 },
    { url: url("/contact/"), changeFrequency: "monthly", priority: 0.9 },
    { url: url("/areas/ado-ekiti/"), changeFrequency: "monthly", priority: 0.8 },
    { url: url("/portfolio/"), changeFrequency: "weekly", priority: 0.8 },
    { url: url("/portfolio/veriflow/"), changeFrequency: "monthly", priority: 0.8 },
    { url: url("/about/"), changeFrequency: "monthly", priority: 0.8 },
    { url: url("/pricing/"), changeFrequency: "monthly", priority: 0.8 },
    { url: url("/blog/"), changeFrequency: "weekly", priority: 0.7 },
    { url: url("/testimonials/"), changeFrequency: "monthly", priority: 0.7 },
    { url: url("/faq/"), changeFrequency: "monthly", priority: 0.7 },
    { url: url("/goodwill/"), changeFrequency: "monthly", priority: 0.6 },
    { url: url("/privacy/"), changeFrequency: "yearly", priority: 0.3 },
    { url: url("/terms/"), changeFrequency: "yearly", priority: 0.3 },
  ] satisfies MetadataRoute.Sitemap).map((entry) => ({
    ...entry,
    lastModified: now,
  }));

  const services: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: url(`/services/${service.slug}/`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: service.featured ? 0.9 : 0.8,
  }));

  const articles: MetadataRoute.Sitemap = ARTICLES.map((article) => ({
    url: url(`/blog/${article.slug}/`),
    lastModified: new Date(article.dateModified),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...core, ...services, ...articles];
}
