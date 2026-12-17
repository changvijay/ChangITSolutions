// Single source of truth for the brand and site-wide SEO facts.
// The official brand name is "Chang IT Solutions". Use BRAND everywhere; never hard-code a variant.

export const BRAND = "Chang IT Solutions";
export const SITE_URL = "https://changtechs.com";
export const LOGO_URL = `${SITE_URL}/logo.png`;
export const OG_IMAGE = `${SITE_URL}/og-image.png`;
export const EMAIL = "info@changtechs.com";
export const PHONE = "+91-7010747878";

// Real, live profiles only. Add the LinkedIn company page, Google Business Profile, Clutch,
// GoodFirms etc. here once they exist; every URL must point to a page about this business.
export const SAME_AS: string[] = [];

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Absolute canonical URL for a path such as "/Services". */
export const absoluteUrl = (path: string) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);

/** Organization entity, rendered on every page so Google can tie the brand name to this domain. */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: BRAND,
  url: `${SITE_URL}/`,
  logo: {
    "@type": "ImageObject",
    url: LOGO_URL,
    width: 500,
    height: 500,
  },
  image: LOGO_URL,
  description:
    "Chang IT Solutions is a software development company in Bengaluru, India, building custom software, web applications, mobile apps, CRM and ERP systems, and offering IT consulting.",
  email: EMAIL,
  telephone: PHONE,
  address: {
    "@type": "PostalAddress",
    streetAddress: "89, 4th Cross, S N Road, Saibaba Nagar, Srirampura",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560021",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: PHONE,
    email: EMAIL,
    contactType: "customer service",
    areaServed: ["IN", "Worldwide"],
    availableLanguage: ["English"],
  },
  knowsAbout: [
    "Custom Software Development",
    "Web Application Development",
    "Mobile App Development",
    "CRM Development",
    "ERP Development",
    "IT Consulting",
    "AI Integration",
    "UI/UX Design",
  ],
  ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
};

/** WebSite entity: Google reads `name` here for the site name shown in search results. */
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: BRAND,
  alternateName: ["Chang IT", "changtechs.com"],
  publisher: { "@id": ORG_ID },
  inLanguage: "en",
};
