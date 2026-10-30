import { COMPANY, SITE_URL, hasAddress } from "./company";
import type { Article } from "./blog";
import type { Service } from "./services";

/**
 * JSON-LD builders.
 *
 * The site previously emitted only Organization + ContactPoint. These add the
 * types that actually produce rich results and local visibility: LocalBusiness
 * with a postal address, FAQPage, Service, BreadcrumbList and BlogPosting.
 */

const abs = (path: string) => new URL(path, SITE_URL).toString();

const postalAddress = hasAddress
  ? {
      "@type": "PostalAddress",
      streetAddress: COMPANY.address.streetAddress,
      addressLocality: COMPANY.address.addressLocality,
      addressRegion: COMPANY.address.addressRegion,
      ...(COMPANY.address.postalCode
        ? { postalCode: COMPANY.address.postalCode }
        : {}),
      addressCountry: COMPANY.address.addressCountry,
    }
  : undefined;

/**
 * LocalBusiness is a subtype of Organization, so this single node covers both.
 * Emitted once, from the root layout, with a stable @id other nodes reference.
 */
export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": hasAddress ? "LocalBusiness" : "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: COMPANY.legalName,
  alternateName: COMPANY.shortName,
  url: SITE_URL,
  logo: abs("/mainlogo.png"),
  image: abs("/og.jpg"),
  email: COMPANY.email,
  telephone: COMPANY.phone,
  description:
    "AI workspace apps, data analysis, web development, smart farming, home automation, CCTV and IoT — built for African businesses.",
  /*
    On-site divisions (CCTV, solar, networking) work out of Ado Ekiti; the
    software divisions are delivered remotely nationwide. Listing the city and
    state alongside the country is what connects the business to "near me"
    searches rather than only national ones.
  */
  areaServed: hasAddress
    ? [
        { "@type": "City", name: COMPANY.primaryCity },
        { "@type": "State", name: COMPANY.primaryRegion },
        { "@type": "Country", name: "Nigeria" },
      ]
    : { "@type": "Country", name: "Nigeria" },
  ...(postalAddress ? { address: postalAddress } : {}),
  ...(hasAddress
    ? {
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: COMPANY.openingHoursSpec.days,
            opens: COMPANY.openingHoursSpec.opens,
            closes: COMPANY.openingHoursSpec.closes,
          },
        ],
      }
    : {}),
  sameAs: [COMPANY.social.instagram, COMPANY.social.facebook],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: COMPANY.phone,
    contactType: "customer service",
    email: COMPANY.email,
    areaServed: "NG",
    availableLanguage: ["English"],
  },
});

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: COMPANY.shortName,
  publisher: { "@id": `${SITE_URL}/#organization` },
});

/** Breadcrumbs turn the grey URL line in search results into a clickable path. */
export const breadcrumbSchema = (
  trail: { name: string; path: string }[]
) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: abs(item.path),
  })),
});

export const serviceSchema = (service: Service) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: service.name,
  description: service.description,
  serviceType: service.name,
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "Country", name: "Nigeria" },
  url: abs(`/services/${service.slug}/`),
  offers: {
    "@type": "Offer",
    priceCurrency: "NGN",
    price: service.basePrice,
    priceSpecification: {
      "@type": "PriceSpecification",
      priceCurrency: "NGN",
      minPrice: service.basePrice,
      valueAddedTaxIncluded: false,
    },
    availability: "https://schema.org/InStock",
  },
});

export const faqSchema = (
  items: { question: string; answer: string }[]
) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
});

export const articleSchema = (article: Article) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: article.title,
  description: article.excerpt,
  datePublished: article.datePublished,
  dateModified: article.dateModified,
  author: { "@type": "Person", name: article.author },
  publisher: { "@id": `${SITE_URL}/#organization` },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": abs(`/blog/${article.slug}/`),
  },
  articleSection: article.category,
  image: abs("/og.jpg"),
});

export const reviewSchema = (
  reviews: { body: string; author: string; company: string }[]
) => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  review: reviews.map((r) => ({
    "@type": "Review",
    reviewBody: r.body,
    author: { "@type": "Organization", name: r.company },
    reviewRating: {
      "@type": "Rating",
      ratingValue: 5,
      bestRating: 5,
      worstRating: 1,
    },
  })),
});
