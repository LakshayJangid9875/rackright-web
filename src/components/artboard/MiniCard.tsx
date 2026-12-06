import Image from "next/image";
import type { CSSProperties } from "react";
import { Icon } from "@/components/icons/Icon";
import { Tag } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import type { MiniCardContent } from "@/types/content";

/** Compact app-style row used inside the pillar illustrations (legacy .mini). Sizes follow --u. */
export function MiniCard({ card }: { card: MiniCardContent }) {
  const { lead } = card;
  const product = Boolean(card.inlineTag);

  return (
    <div className="flex flex-1 items-center u-gap-10 u-rounded-20 bg-white u-p-12 shadow-sh">
      {lead.kind === "photo" ? (
        <Image
          src={lead.photo.src}
          alt={lead.photo.alt}
          width={128}
          height={128}
          sizes="64px"
          style={{ "--s": lead.size } as CSSProperties}
          className={cn(
            "size-[calc(var(--u)*var(--s))] flex-none object-cover",
            lead.size >= 60 ? "u-rounded-14" : "u-rounded-12",
          )}
        />
      ) : lead.kind === "icon" ? (
        <span
          style={{ "--s": lead.size } as CSSProperties}
          className={cn(
            "grid size-[calc(var(--u)*var(--s))] flex-none place-items-center u-rounded-13",
            lead.tone === "grey" ? "bg-grey-tile text-muted-2" : "bg-plum text-white",
          )}
        >
          <Icon name={lead.icon} className="u-size-20" />
        </span>
      ) : (
        <span className="grid u-size-40 flex-none place-items-center rounded-full bg-rose u-text-14 font-semibold text-plum">
          {lead.initials}
        </span>
      )}

      <span className={cn("flex min-w-0 flex-1 flex-col", product ? "u-gap-4" : "u-gap-1")}>
        <span
          className={cn(
            "leading-[1.4] font-semibold text-ink",
            product ? "u-text-14.5" : "u-text-13.5",
          )}
        >
          {card.title}
        </span>
        {card.inlineTag ? (
          <span className="flex items-center u-gap-6">
            <Tag {...card.inlineTag} />
            {card.subtitle ? (
              <span className="u-text-12 leading-[1.4] text-muted">{card.subtitle}</span>
            ) : null}
          </span>
        ) : card.subtitle ? (
          <span className="u-text-12 leading-[1.4] text-muted">{card.subtitle}</span>
        ) : null}
      </span>

      {card.tag ? <Tag {...card.tag} /> : null}
    </div>
  );
}
