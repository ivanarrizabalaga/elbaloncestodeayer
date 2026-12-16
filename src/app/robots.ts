import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Public pages are indexable; private areas and one-off links are not.
// Static (no request headers), so it is built once instead of running a function per request.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin/",
        "/auth/",
        "/cuenta",
        "/entrar",
        "/invitacion/",
        "/proponer",
        "/api/",
        "/foto/*/retirar",
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
