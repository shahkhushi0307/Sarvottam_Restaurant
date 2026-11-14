import data from "@/lib/data";

const siteUrl = data.seo.siteUrl || "https://example.com";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${siteUrl}/sitemap.xml`
  };
}
