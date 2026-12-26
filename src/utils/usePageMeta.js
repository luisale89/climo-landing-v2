import { useEffect } from "react";

const BASE_URL = "https://www.climo.com.ve";

function setMetaTag(selector, attrName, attrValue, content) {
  let tag = document.querySelector(selector);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function setLinkHref(selector, rel, href, extraAttrs = {}) {
  let link = document.querySelector(selector);
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", rel);
    Object.entries(extraAttrs).forEach(([key, value]) => {
      link.setAttribute(key, value);
    });
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

export function usePageMeta({ title, description, path = "/" }) {
  useEffect(() => {
    const url = `${BASE_URL}${path === "/" ? "/" : path}`;

    document.title = title;
    setMetaTag('meta[name="description"]', "name", "description", description);
    setMetaTag('meta[property="og:title"]', "property", "og:title", title);
    setMetaTag(
      'meta[property="og:description"]',
      "property",
      "og:description",
      description,
    );
    setMetaTag('meta[property="og:url"]', "property", "og:url", url);
    setMetaTag('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMetaTag(
      'meta[name="twitter:description"]',
      "name",
      "twitter:description",
      description,
    );
    setMetaTag('meta[name="twitter:url"]', "name", "twitter:url", url);

    setLinkHref('link[rel="canonical"]', "canonical", url);
    setLinkHref(
      'link[rel="alternate"][hreflang="es"]',
      "alternate",
      url,
      { hreflang: "es" },
    );
    setLinkHref(
      'link[rel="alternate"][hreflang="es-VE"]',
      "alternate",
      url,
      { hreflang: "es-VE" },
    );
    setLinkHref(
      'link[rel="alternate"][hreflang="x-default"]',
      "alternate",
      url,
      { hreflang: "x-default" },
    );
  }, [title, description, path]);
}
