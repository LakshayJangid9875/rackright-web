import type { CSSProperties } from "react";
import { Icon } from "@/components/icons/Icon";
import { cn } from "@/lib/cn";

type CheckTone = "default" | "hero" | "dark";

const tickTone: Record<CheckTone, string> = {
  default: "bg-rose text-plum",
  hero: "bg-white text-plum",
  dark: "bg-white/14 text-pink",
};

interface CheckListProps {
  items: readonly string[];
  tone?: CheckTone;
  className?: string;
  /** Gap between items (kept separate so it never collides with className). */
  gapClassName?: string;
  /** Item text size; replaces the default rather than adding to it. */
  itemClassName?: string;
  /** Extra props per item, e.g. reveal attributes or animation classes. */
  itemProps?: (index: number) => {
    className?: string;
    style?: CSSProperties;
    [key: `data-${string}`]: string | undefined;
  };
}

/** Ticked list (legacy .checks). */
export function CheckList({
  items,
  tone = "default",
  className,
  gapClassName = "gap-12",
  itemClassName = "text-[15px]/[1.6] md:text-[16px]",
  itemProps,
}: CheckListProps) {
  return (
    <ul className={cn("flex flex-col", gapClassName, className)}>
      {items.map((item, index) => {
        const { className: extraClass, ...extra } = itemProps?.(index) ?? {};
        return (
          <li
            key={item}
            className={cn(
              "flex gap-12",
              tone === "dark" ? "text-white" : "text-ink",
              itemClassName,
              extraClass,
            )}
            {...extra}
          >
            <span
              className={cn(
                "grid size-26 flex-none place-items-center rounded-full",
                tickTone[tone],
              )}
            >
              <Icon name="check" className="size-14" />
            </span>
            <span>{item}</span>
          </li>
        );
      })}
    </ul>
  );
}
