import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Search engines and link previews are welcome. These bots are not: they fetch a lot (each page
// costs function CPU) and bring no visitors.
const BLOCKED_BOTS = [
  "GPTBot",
  "AhrefsBot",
  "SemrushBot",
  "SERankingBacklinksBot",
  "MJ12bot",
  "DotBot",
  "ExaSearchBot",
  "ExaSearchBot-Images",
];

// Public pages are indexable; private areas and one-off links are not.
// Static (no request headers), so it is built once instead of running a function per request.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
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
      { userAgent: BLOCKED_BOTS, disallow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
