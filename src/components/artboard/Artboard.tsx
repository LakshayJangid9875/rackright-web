import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface Size {
  width: number;
  height: number;
}

interface ArtboardProps extends Size {
  /** Different artboard used below 768px (the iPhone design). */
  mobile?: Size;
  className?: string;
  innerClassName?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/**
 * A fixed-size composition from the design (phones, floating cards) that scales down with its
 * column. Children are laid out in design pixels with <ArtboardItem> and u-* utilities.
 */
export function Artboard({
  width,
  height,
  mobile,
  className,
  innerClassName,
  style,
  children,
}: ArtboardProps) {
  const vars = {
    "--aw-d": width,
    "--ah-d": height,
    ...(mobile ? { "--aw-m": mobile.width, "--ah-m": mobile.height } : {}),
    ...style,
  } as CSSProperties;
  return (
    <div className={cn("artboard", mobile && "ab-m", className)} style={vars}>
      <div className={cn("artboard__in", innerClassName)}>{children}</div>
    </div>
  );
}

export interface Placement {
  x: number;
  y: number;
  w?: number;
  h?: number;
}

interface ArtboardItemProps extends Placement {
  /** Placement on the phone artboard, or "hidden" to drop the item there. */
  mobile?: Placement | "hidden";
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function ArtboardItem({
  x,
  y,
  w,
  h,
  mobile,
  className,
  style,
  children,
}: ArtboardItemProps) {
  const m = mobile && mobile !== "hidden" ? mobile : null;
  const vars = {
    "--x": x,
    "--y": y,
    ...(w !== undefined ? { "--w": w } : {}),
    ...(h !== undefined ? { "--h": h } : {}),
    ...(m
      ? {
          "--x-m": m.x,
          "--y-m": m.y,
          ...(w !== undefined ? { "--w-m": m.w ?? w } : {}),
          ...(h !== undefined ? { "--h-m": m.h ?? h } : {}),
        }
      : {}),
    ...style,
  } as CSSProperties;

  return (
    <div
      className={cn(
        "ab-item",
        w !== undefined && "ab-w",
        h !== undefined && "ab-h",
        m && "ab-m",
        mobile === "hidden" && "ab-hide-m",
        className,
      )}
      style={vars}
    >
      {children}
    </div>
  );
}
