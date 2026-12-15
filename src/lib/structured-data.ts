import { ADDRESS, EMAIL, PHONE, SITE_URL, SOCIAL, WHATSAPP_NUMBER } from "@/lib/site";

export const BUSINESS_ID = SITE_URL;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": ["AutoRental", "LocalBusiness"],
  "@id": BUSINESS_ID,
  name: "Iris Tours & Rental Car Services",
  alternateName: "Iris Tours",
  url: SITE_URL,
  image: `${SITE_URL}/logo.png`,
  logo: `${SITE_URL}/logo.png`,
  telephone: PHONE.tel,
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS.lahore.replace(/, Lahore$/, ""),
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    postalCode: "54000",
    addressCountry: "PK",
  },
  areaServed: ["Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Sialkot"].map(
    (name) => ({ "@type": "City", name })
  ),
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: PHONE.tel,
    url: `https://wa.me/${WHATSAPP_NUMBER}`,
  },
  hasMap: SOCIAL.googleMaps,
  sameAs: [SOCIAL.facebook, SOCIAL.googleMaps],
  priceRange: "PKR",
  currenciesAccepted: "PKR, USD, AED, GBP",
  paymentAccepted: "Cash, Credit Card, Debit Card, Online Bank Transfer (IBFT), EasyPaisa, JazzCash",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
};

export const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: "Iris Tours",
  url: SITE_URL,
  inLanguage: "en",
  publisher: { "@id": BUSINESS_ID },
};

export function schemaJson(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
