import type { SVGProps } from "react";
import { cn } from "@/lib/cn";
import { iconDefinitions, type IconName } from "./icon-data";

export type { IconName };

interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
  /** Accessible label. Without it the icon is decorative and hidden from assistive tech. */
  label?: string;
}

/**
 * Stroke icon from the RackRight icon set. Size defaults to 24px through the width/height
 * attributes, which any size-* class overrides.
 */
export function Icon({ name, label, className, ...rest }: IconProps) {
  const icon = iconDefinitions[name];
  return (
    <svg
      viewBox={icon.viewBox}
      strokeWidth={icon.strokeWidth}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      width={24}
      height={24}
      className={cn("flex-none", className)}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      {...rest}
    >
      {icon.paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
