import type { MetadataRoute } from "next";
import { origin } from "./studio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: origin + "/" }];
}
