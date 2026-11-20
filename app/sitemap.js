import data from "@/lib/data";

export const dynamic = "force-static";

const siteUrl = data.seo.siteUrl || "https://example.com";

export default function sitemap() {
  return [
    {
      url: `${siteUrl}/`,
      lastModified: new Date("2026-11-15"),
      changeFrequency: "monthly",
      priority: 1
    }
  ];
}
