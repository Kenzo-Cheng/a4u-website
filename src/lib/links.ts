/** Prefix a site-root-relative path with the configured base path (`/a4u-website`). */
export const withBase = (path: string) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return path.startsWith("/") ? `${base}${path}` : path;
};

/** Opens real outbound links in a new tab; placeholders such as "#" stay on the page. */
export const outbound = (href: string, rel = "noopener") =>
  /^https?:\/\//.test(href) ? { rel, target: "_blank" } : {};
