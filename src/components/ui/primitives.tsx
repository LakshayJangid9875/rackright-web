import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons/Icon";
import { cn } from "@/lib/cn";
import type { TagTone } from "@/types/content";

/* ---------- reveal on scroll ---------- */

export type RevealVariant = "up" | "scale" | "left" | "right";

/**
 * Attributes that make an element fade in when it scrolls into view (handled by
 * <RevealObserver>). `index` staggers siblings by 90ms each.
 */
export function reveal(index = 0, variant: RevealVariant = "up") {
  return {
    "data-reveal": variant,
    style: { "--i": index } as CSSProperties,
  };
}

/* ---------- eyebrow ---------- */

interface EyebrowProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  tone?: "light" | "dark" | "glass";
  icon?: IconName;
}

const eyebrowTones = {
  light: "bg-rose text-plum",
  dark: "bg-white/14 text-pink",
  glass: "bg-white/70 text-plum",
} as const;

export function Eyebrow({ children, tone = "light", icon, className, ...rest }: EyebrowProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-8 rounded-pill px-14 py-7 text-[13px]/[20px] font-semibold whitespace-nowrap",
        eyebrowTones[tone],
        className,
      )}
      {...rest}
    >
      {icon ? <Icon name={icon} className="size-15" /> : null}
      {children}
    </span>
  );
}

/* ---------- tag (artboard-aware: sizes follow --u) ---------- */

const tagTones: Record<TagTone, string> = {
  plum: "bg-rose text-plum",
  amber: "bg-amber-bg text-amber",
  green: "bg-green-bg text-green",
  red: "bg-danger-bg text-danger",
};

export function Tag({
  label,
  tone = "plum",
  icon,
}: {
  label: string;
  tone?: TagTone;
  icon?: IconName;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center u-gap-4 rounded-pill u-px-9 u-py-3 u-text-11.5 leading-[1.4] font-semibold whitespace-nowrap",
        tagTones[tone],
      )}
    >
      {icon ? <Icon name={icon} className="u-size-12" /> : null}
      {label}
    </span>
  );
}

/* ---------- section heading ---------- */

export const h2Classes = "text-[30px]/[1.2] font-bold tracking-[-0.015em] md:text-h2";
export const h3Classes = "text-[28px]/[1.2] font-bold tracking-[-0.015em] md:text-h3";
export const subClasses = "text-[16px]/[1.65] text-muted md:text-sub";

interface SectionHeadProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  align?: "center" | "left";
  dark?: boolean;
  /** Heading level. */
  as?: "h2" | "h3";
  /** Heading style; defaults to the level. */
  size?: "h2" | "h3";
  /** Reveal the three parts in sequence. */
  animate?: boolean;
  titleClassName?: string;
  className?: string;
}

export function SectionHead({
  eyebrow,
  title,
  subtitle,
  align = "center",
  dark = false,
  as: Heading = "h2",
  size,
  animate = true,
  titleClassName,
  className,
}: SectionHeadProps) {
  const r = (index: number) => (animate ? reveal(index) : {});
  return (
    <div
      className={cn(
        "flex flex-col gap-14 md:gap-18",
        align === "center" ? "mx-auto max-w-760 items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <Eyebrow tone={dark ? "dark" : "light"} {...r(0)}>
        {eyebrow}
      </Eyebrow>
      <Heading
        className={cn(
          (size ?? Heading) === "h2" ? h2Classes : h3Classes,
          dark && "text-white",
          titleClassName,
        )}
        {...r(1)}
      >
        {title}
      </Heading>
      <p className={cn(subClasses, dark && "text-pink")} {...r(2)}>
        {subtitle}
      </p>
    </div>
  );
}

/* ---------- small tiles ---------- */

export function IconTile({
  icon,
  className,
  iconClassName,
}: {
  icon: IconName;
  className?: string;
  iconClassName?: string;
}) {
  return (
    <span className={cn("grid flex-none place-items-center text-plum", className)}>
      <Icon name={icon} className={iconClassName} />
    </span>
  );
}
