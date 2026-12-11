import type { MetadataRoute } from "next";
import { absolute, pageSEO, publicRoutes } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.filter(path => !pageSEO(path).canonical || absolute(pageSEO(path).canonical!) === absolute(path)).map(path => ({ url: absolute(path) }));
}
