import type { Metadata } from "next";

/** Canonical origin. Set NEXT_PUBLIC_SITE_URL in production so Open Graph URLs are absolute. */
export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");

const ogImage = {
  url: "/images/photos/photo-showroom-wide.jpg",
  width: 600,
  height: 338,
  alt: "A RackRight workshop showroom",
};

/** Per-page metadata with matching Open Graph and Twitter fields. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "RackRight",
      title,
      description,
      url: path,
      locale: "en_IN",
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
  };
}
