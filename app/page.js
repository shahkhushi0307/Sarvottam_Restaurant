import data from "@/lib/data";
import Site from "@/components/Site";

const siteUrl = data.seo.siteUrl || "https://example.com";

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${siteUrl}/#restaurant`,
    name: data.business.name,
    alternateName: data.business.nameMr,
    description: data.copy.en.metaDescription,
    url: siteUrl,
    logo: `${siteUrl}/images/logo.png`,
    image: `${siteUrl}/images/logo.png`,
    telephone: data.contact.phone.e164,
    hasMap: data.location.googleMapsUrl,
    servesCuisine: ["Maharashtrian", "Pure Vegetarian", "Indian", "South Indian", "Chinese"],
    priceRange: data.business.priceRangeSchema,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${data.location.line1}, ${data.location.line2}`,
      addressLocality: data.location.locality,
      addressRegion: data.location.region,
      postalCode: data.location.postalCode,
      addressCountry: data.location.countryCode
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: data.hours.days.map((day) => day.schema),
        opens: data.hours.opens,
        closes: data.hours.closes
      }
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(data.business.rating.google),
      bestRating: "5",
      reviewCount: String(data.business.rating.googleReviewCount)
    },
    acceptsReservations: true,
    hasMenu: `${siteUrl}/#menu`
  };

  return (
    <>
      <script
        type="application/ld+json"
        id="restaurant-schema"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Site />
    </>
  );
}
