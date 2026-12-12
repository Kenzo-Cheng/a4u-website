import { siteConfig } from "@/config/site";
import { withBase } from "@/lib/links";

const absolute = (path: string) => new URL(withBase(path), siteConfig.siteUrl).toString();

const organization = {
  "@type": "Organization",
  "@id": absolute("/#organization"),
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  url: absolute("/"),
  logo: absolute("/favicon.svg"),
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "小金井市",
    addressRegion: "東京都",
    addressCountry: "JP",
  },
};

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@graph": [
    organization,
    {
      "@type": "WebSite",
      "@id": absolute("/#website"),
      name: siteConfig.name,
      url: absolute("/"),
      description: siteConfig.description,
      inLanguage: siteConfig.language,
      publisher: { "@id": absolute("/#organization") },
    },
  ],
});
