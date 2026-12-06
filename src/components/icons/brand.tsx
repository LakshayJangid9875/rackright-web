import { cn } from "@/lib/cn";
import { crest, ornament, wordmark } from "./brand-data";

interface BrandProps {
  className?: string;
  /** Accessible name. Pass null when a parent element already names it. */
  label?: string | null;
}

/** RackRight wordmark. Uses currentColor (plum in the header, white on plum). */
export function Wordmark({ className, label = "RackRight" }: BrandProps) {
  return (
    <svg
      viewBox={wordmark.viewBox}
      width={121.66}
      height={36}
      className={cn("fill-current", className)}
      role={label ? "img" : undefined}
      aria-label={label ?? undefined}
      aria-hidden={label ? undefined : true}
    >
      <path fillRule="evenodd" clipRule="evenodd" d={wordmark.d} />
    </svg>
  );
}

/** Two-colour RackRight crest used on the get-the-app band. */
export function Crest({ className, label = "RackRight" }: BrandProps) {
  return (
    <svg
      viewBox={crest.viewBox}
      width={110}
      height={92}
      className={className}
      role={label ? "img" : undefined}
      aria-label={label ?? undefined}
      aria-hidden={label ? undefined : true}
    >
      {crest.paths.map((path) => (
        <path key={path.d} fill={path.fill} fillRule="evenodd" d={path.d} />
      ))}
    </svg>
  );
}

/** Decorative jaali ornament drawn behind dark and amber panels. */
export function Ornament({ className }: { className?: string }) {
  return (
    <svg
      viewBox={ornament.viewBox}
      preserveAspectRatio="xMinYMin meet"
      className={cn("pointer-events-none absolute", className)}
      aria-hidden="true"
      focusable="false"
    >
      <path fillRule="evenodd" d={ornament.d} />
    </svg>
  );
}
