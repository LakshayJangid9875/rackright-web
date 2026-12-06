import type { CSSProperties } from "react";
import { Icon } from "@/components/icons/Icon";
import { cn } from "@/lib/cn";
import type { FeatureCardContent } from "@/types/content";

interface FeatureCardProps {
  item: FeatureCardContent;
  /** Soft variant sits on a white panel (legacy .fc--soft). */
  soft?: boolean;
  className?: string;
  style?: CSSProperties;
  "data-reveal"?: string;
}

/** Icon, title and body card (legacy .fc). */
export function FeatureCard({ item, soft = false, className, ...rest }: FeatureCardProps) {
  return (
    <article
      {...rest}
      className={cn(
        "flex flex-col gap-14 transition-[translate,box-shadow,border-color] duration-250 ease-in-out hover:-translate-y-4 md:gap-18",
        soft
          ? "rounded-22 bg-rose-50 p-20 hover:shadow-sh md:rounded-28 md:p-28"
          : "rounded-28 border border-rose bg-white p-22 shadow-sh hover:border-line-2 hover:shadow-lift md:min-h-237 md:p-28",
        className,
      )}
    >
      <span
        className={cn(
          "grid size-52 flex-none place-items-center rounded-16 text-plum",
          soft ? "bg-white" : "bg-rose",
        )}
      >
        <Icon name={item.icon} />
      </span>
      <div>
        <h3 className="text-[18px]/[1.3] font-semibold md:text-[20px]">{item.title}</h3>
        <p className="mt-8 text-[15px]/[1.65] text-muted">{item.body}</p>
      </div>
    </article>
  );
}
