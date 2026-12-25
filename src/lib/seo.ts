import { site } from "@/data/site";

export type SeoPageKey =
  | "home"
  | "pricing"
  | "privacy"
  | "terms"
  | "cookies"
  | "not-found";

export type PageMeta = {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
};

export const pageMetadata: Record<SeoPageKey, PageMeta> = {
  home: {
    title: "Quillpay | Invoicing & Payments Software for Freelancers",
    description: site.description,
    path: "/",
  },
  pricing: {
    title: "Pricing | Quillpay",
    description:
      "Compare Free, Pro, and Business plans for freelancers and small studios. Transparent fees, 14-day free Pro trial, cancel anytime.",
    path: "/pricing",
  },
  privacy: {
    title: "Privacy Policy | Quillpay",
    description:
      "How Quillpay, Inc. collects, uses, and protects your information. Fictional policy for a portfolio concept project.",
    path: "/privacy",
  },
  terms: {
    title: "Terms of Service | Quillpay",
    description:
      "Terms governing access to Quillpay's website and software services. Fictional policy for a portfolio concept project.",
    path: "/terms",
  },
  cookies: {
    title: "Cookie Notice | Quillpay",
    description:
      "How Quillpay uses essential browser storage and cookies. Fictional policy for a portfolio concept project.",
    path: "/cookies",
  },
  "not-found": {
    title: "Page Not Found | Quillpay",
    description: "The requested page could not be found on Quillpay.",
    path: "/404",
    noIndex: true,
  },
};

function upsertMeta(
  selector: string,
  attributes: Record<string, string>,
  content: string
) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    Object.entries(attributes).forEach(([key, value]) => {
      el?.setAttribute(key, value);
    });
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function applyPageMetadata(key: SeoPageKey) {
  if (typeof document === "undefined") return;
  const meta = pageMetadata[key];
  const origin = window.location.origin;
  const canonicalUrl = `${origin}${meta.path === "/404" ? window.location.pathname : meta.path}`;

  document.title = meta.title;
  upsertMeta('meta[name="description"]', { name: "description" }, meta.description);
  upsertMeta('meta[property="og:title"]', { property: "og:title" }, meta.title);
  upsertMeta(
    'meta[property="og:description"]',
    { property: "og:description" },
    meta.description
  );
  upsertMeta('meta[property="og:url"]', { property: "og:url" }, canonicalUrl);
  upsertMeta('meta[name="twitter:title"]', { name: "twitter:title" }, meta.title);
  upsertMeta(
    'meta[name="twitter:description"]',
    { name: "twitter:description" },
    meta.description
  );
  upsertMeta(
    'meta[name="robots"]',
    { name: "robots" },
    meta.noIndex ? "noindex, nofollow" : "index, follow"
  );

  let canonical = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]'
  );
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", canonicalUrl);
}
