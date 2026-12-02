import data from "@/lib/data";
import Site from "@/components/Site";

const siteUrl = data.seo.siteUrl || "https://example.com";

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${siteUrl}/#restaurant`,
    name: data.business.name,
    alternateName: data.business.nameGu,
    description: data.copy.en.metaDescription,
    url: siteUrl,
    logo: `${siteUrl}/images/sarvottam-logo.svg`,
    image: `${siteUrl}/images/sarvottam-storefront.jpg`,
    telephone: data.contact.phone.e164,
    hasMap: data.location.googleMapsUrl,
    servesCuisine: ["Punjabi", "Chinese", "Pure Vegetarian", "Kaju Khajana", "Indian"],
    priceRange: data.business.priceRangeSchema,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${data.location.line1}, ${data.location.line2}`,
      addressLocality: data.location.locality,
      addressRegion: data.location.region,
      postalCode: data.location.postalCode,
      addressCountry: data.location.countryCode
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: data.location.coordinates.lat,
      longitude: data.location.coordinates.lng
    },
    openingHoursSpecification: data.hours.sessions.map((session) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: data.hours.days.map((day) => day.schema),
      opens: session.opens,
      closes: session.closes
    })),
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
