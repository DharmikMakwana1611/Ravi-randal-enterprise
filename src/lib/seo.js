import { seoKeywords } from "@/data/seoKeywords";
import { siteConfig } from "@/lib/site-config";

/**
 * Build a consistent Next.js Metadata object for a page.
 * Pass a relative `path` (e.g. "/about") and page-specific title/description.
 */
export function buildMetadata({
  title,
  description,
  path = "/",
  image = "/images/og-default.webp",
  noIndex = false,
}) {
  const url = `${siteConfig.url}${path}`;
  const fullTitle = title.includes(siteConfig.shortName)
    ? title
    : `${title} | ${siteConfig.shortName}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    keywords : seoKeywords,
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.companyName,
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
