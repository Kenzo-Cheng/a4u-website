export const siteConfig = {
  name: "A4Uコンサルティング株式会社",
  legalName: "A4Uコンサルティング株式会社",
  tagline: "SAP CONSULTING × DIGITAL INTELLIGENCE",
  summary:
    "SAP S/4HANA の導入・アップグレード・保守運用を支援するコンサルティング会社です。",
  title: "A4Uコンサルティング株式会社 | SAPコンサルティング",
  description:
    "A4Uコンサルティング株式会社は、SAP S/4HANA の導入・アップグレード・保守運用を支援するコンサルティング会社です。所在地：東京都小金井市。",
  /** Origin only. The `/a4u-website` base path lives in astro.config.mjs. */
  siteUrl: "https://kenzo-cheng.github.io",
  language: "ja",
  locale: "ja_JP",
  /** In public/, referenced through the base path at render time. */
  socialImage: "og.png",
  email: "xiaomu4u@muse.ai",
  action: { label: "お問い合わせ", href: "mailto:xiaomu4u@muse.ai" },
  address: "東京都小金井市",
};

export interface NavLink {
  label: string;
  /** Site-root-relative; the base path is prefixed when rendered. */
  href: string;
}

export const navigation: NavLink[] = [
  { label: "サービス", href: "/#services" },
  { label: "対応領域", href: "/#areas" },
  { label: "実績", href: "/#works" },
  { label: "会社概要", href: "/#company" },
  { label: "お問い合わせ", href: "/#contact" },
];

export interface NavColumn {
  title: string;
  links: NavLink[];
}

export const footerNavigation: NavColumn[] = [
  {
    title: "メニュー",
    links: navigation,
  },
];
