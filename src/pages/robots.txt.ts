import { siteConfig } from "@/config/site";
import { withBase } from "@/lib/links";

export function GET() {
  const sitemap = new URL(withBase("/sitemap-index.xml"), siteConfig.siteUrl);
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
