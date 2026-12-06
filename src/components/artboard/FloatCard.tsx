import Image from "next/image";
import { Icon } from "@/components/icons/Icon";
import { Tag } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import type { FloatCardContent } from "@/types/content";

interface FloatCardProps {
  card: FloatCardContent;
  /** Smaller variant used on the phone hero (legacy .fcard--1 / --2 overrides). */
  compactOnMobile?: boolean;
}

/** White floating card over the phone mockups (legacy .fcard). Sizes follow --u. */
export function FloatCard({ card, compactOnMobile = false }: FloatCardProps) {
  const c = compactOnMobile;
  return (
    <div
      className={cn(
        "flex items-center u-gap-12 u-rounded-22 bg-white u-py-12 u-pr-18 u-pl-12 whitespace-nowrap shadow-float",
        c && "max-md:u-gap-10 max-md:u-rounded-18 max-md:u-py-10 max-md:u-pr-14 max-md:u-pl-10",
      )}
    >
      {card.kind === "product" ? (
        <>
          <Image
            src={card.photo.src}
            alt={card.photo.alt}
            width={120}
            height={120}
            sizes="60px"
            className={cn(
              "u-size-60 flex-none u-rounded-14 object-cover",
              c && "max-md:u-size-44 max-md:u-rounded-12",
            )}
          />
          <div>
            <div
              className={cn(
                "u-text-15 u-leading-23 font-semibold",
                c && "max-md:u-text-13 max-md:u-leading-20",
              )}
            >
              {card.name}
            </div>
            <div
              className={cn(
                "u-mt-6 flex items-center u-gap-8 u-text-12 u-leading-18 text-muted",
                c && "max-md:u-mt-4",
              )}
            >
              <Tag {...card.tag} />
              <span className={cn(c && "max-md:hidden")}>{card.meta}</span>
            </div>
          </div>
        </>
      ) : (
        <>
          <span
            className={cn(
              "grid u-size-46 flex-none place-items-center u-rounded-14",
              card.tone === "green" ? "bg-green-bg text-green" : "bg-plum text-white",
              c && "max-md:u-size-38 max-md:u-rounded-12",
            )}
          >
            <Icon name={card.icon} className="u-size-22" />
          </span>
          <div>
            <div
              className={cn(
                "u-text-14.5 u-leading-22 font-semibold text-ink",
                c && "max-md:u-text-12.5 max-md:u-leading-19",
              )}
            >
              {card.title}
            </div>
            <div
              className={cn(
                "u-mt-2 u-text-12.5 u-leading-19 text-muted",
                c && "max-md:u-mt-1 max-md:u-text-11 max-md:u-leading-17",
              )}
            >
              {card.subtitle}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
