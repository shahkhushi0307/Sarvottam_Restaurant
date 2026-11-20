import data from "@/lib/data";

export const dynamic = "force-static";

const siteUrl = data.seo.siteUrl || "https://example.com";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin"]
      }
    ],
    sitemap: `${siteUrl}/sitemap.xml`
  };
}
