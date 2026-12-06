import Image from "next/image";
import type { ImageAsset } from "@/types/content";

interface PhoneMockupProps {
  image: ImageAsset;
  /** Rendered width on large screens, used to pick the image size. */
  displayWidth: number;
  priority?: boolean;
}

/** A phone screenshot exported from the design, filling its <ArtboardItem>. */
export function PhoneMockup({ image, displayWidth, priority = false }: PhoneMockupProps) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={`(min-width: 768px) ${displayWidth}px, 92vw`}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      className="object-contain"
    />
  );
}
