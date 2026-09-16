import { useEffect } from "react";

import { useLanguage } from "../i18n/useLanguage";

interface PageMeta {
  title: string;
  description: string;
  /** Route path, used to build the canonical URL. */
  path: string;
}

const SITE_URL = "https://www.samcopaper.net";

function setMeta(selector: string, attr: "name" | "property", key: string, value: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);

  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }

  tag.setAttribute("content", value);
}

/**
 * Per-route document title, description, canonical and Open Graph tags.
 * A SPA has one HTML shell, so these must be set on navigation.
 */
export function usePageMeta({ title, description, path }: PageMeta) {
  const { lang } = useLanguage();

  useEffect(() => {
    document.title = title;

    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:url"]', "property", "og:url", `${SITE_URL}${path}`);
    setMeta('meta[property="og:locale"]', "property", "og:locale", lang === "fr" ? "fr_CM" : "en_CM");

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute("href", `${SITE_URL}${path}`);
  }, [title, description, path, lang]);
}
