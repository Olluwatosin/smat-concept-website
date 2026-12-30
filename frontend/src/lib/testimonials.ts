/**
 * Published client testimonials — the only place quotes are stored.
 *
 * RULE: add an entry only once the named client has approved the exact wording.
 * Do not add drafts, star ratings the client did not give, or "Verified" labels.
 */
export type Testimonial = {
  company: string;
  author: string;
  role: string;
  service: string;
  quote: string;
  /** Verbatim excerpt of `quote`, for the home page. */
  short: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    company: "TheRecord Consults",
    author: "Management Team",
    role: "Operations Division",
    service: "Veriflow — Custom Workspace Platform",
    quote:
      "SMAT Concept & Innovative Solutions helped transform our workflow from a manual documentation and spreadsheet-based process into a centralized digital workspace tailored to our operations. The custom dashboard introduced real-time case tracking, operational analytics, SLA monitoring, and improved workflow visibility, allowing management to make faster and more informed decisions. We highly recommend them to organizations looking to modernize.",
    short:
      "The custom dashboard introduced real-time case tracking, operational analytics, SLA monitoring, and improved workflow visibility, allowing management to make faster and more informed decisions.",
  },
];
