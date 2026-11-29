import type { MetadataRoute } from "next";
import { isPreviewBuild } from "@/lib/preview";
import { getSiteUrl } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  if (isPreviewBuild()) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/review" },
    sitemap: new URL("/sitemap.xml", getSiteUrl()).toString(),
  };
}
