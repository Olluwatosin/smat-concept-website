/**
 * Single source of truth for company facts.
 *
 * Anything that appears in more than one place — contact details, the stat row,
 * structured data — lives here so the site can never contradict itself again.
 * (The home page used to claim "50+ projects" while the portfolio said 8.)
 */

export const SITE_URL = "https://smatconcept.com.ng";

export const COMPANY = {
  legalName: "SMAT Concept & Innovative Solutions Ltd",
  shortName: "SMAT Concept",
  tagline: "Innovative Solutions Ltd.",

  email: "smatconceptsolutions@gmail.com",
  phone: "+2348101235007",
  phoneDisplay: "+234 810 123 5007",
  whatsapp: "2348101235007",

  address: {
    streetAddress: "No. 5 Uta Eku Street, Odo Ado",
    addressLocality: "Ado Ekiti",
    addressRegion: "Ekiti State",
    // Left blank deliberately — supply the real postcode rather than guessing;
    // the schema omits the field entirely when it is empty.
    postalCode: "",
    addressCountry: "NG",
  },

  /** The town the on-site divisions (CCTV, solar, networking) work out of. */
  primaryCity: "Ado Ekiti",
  primaryRegion: "Ekiti State",

  /** TODO(owner): RC number from CAC registration — renders in the footer when set. */
  registrationNumber: "",

  openingHours: "Mon – Sat, 8 am – 6 pm",
  openingHoursSpec: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "08:00",
    closes: "18:00",
  },

  social: {
    instagram: "https://www.instagram.com/smatconcept",
    facebook: "https://www.facebook.com/share/1DCRm9Hzvw/",
  },
} as const;

/** True once a real address has been supplied — gates address-dependent markup. */
export const hasAddress = Boolean(
  COMPANY.address.streetAddress && COMPANY.address.addressLocality
);

/**
 * Headline figures. These must match the portfolio page, which is the page a
 * prospect clicks next. Every number here is checkable against /portfolio.
 */
export const STATS = [
  { value: 8, suffix: "", label: "Products Shipped" },
  { value: 3, suffix: "", label: "Live Deployments" },
  { value: 7, suffix: "", label: "Sectors Served" },
  { value: 100, suffix: "%", label: "Built In-House" },
] as const;

export const whatsappLink = (message?: string) =>
  `https://wa.me/${COMPANY.whatsapp}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;
