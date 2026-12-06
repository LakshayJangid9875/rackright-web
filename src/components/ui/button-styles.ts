import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "light" | "ghost";
export type ButtonSize = "md" | "nav" | "help";

const base =
  "group inline-flex items-center justify-center gap-10 rounded-pill font-semibold whitespace-nowrap transition-[background-color,border-color,box-shadow,scale] duration-200 ease-in-out active:scale-98";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-plum text-white hover:bg-plum-700 hover:shadow-btn",
  secondary: "border-[1.5px] border-line-2 bg-white text-plum hover:border-plum hover:bg-rose-50",
  light: "bg-white text-plum hover:bg-rose-50 hover:shadow-btn-light",
  ghost: "border-[1.5px] border-pink-2 bg-white/10 text-white hover:border-white hover:bg-white/24",
};

const sizes: Record<ButtonSize, string> = {
  md: "px-28 py-16 text-[16px]/[24px]",
  nav: "px-16 py-9 text-[13.5px]/[20px] md:px-22 md:py-12 md:text-[16px]/[24px]",
  help: "px-18 py-11 text-[14px]/[21px]",
};

/** Classes for the rounded site buttons (legacy .btn), shared by links and buttons. */
export function buttonClasses(variant: ButtonVariant, size: ButtonSize = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

/** Arrow icon inside a button: nudges right on hover. */
export const buttonIconClasses =
  "size-20 transition-transform duration-200 group-hover:translate-x-4";

export type PillVariant = "solid" | "line" | "text";

const pillVariants: Record<PillVariant, string> = {
  solid:
    "h-58 rounded-18 bg-grad bg-size-[140%_140%] text-[15.5px]/[1.4] text-white shadow-pbtn hover:bg-position-[100%_100%] hover:shadow-pbtn-hover",
  line: "h-56 rounded-18 border-[1.5px] border-pink-2 bg-white text-[15px]/[1.4] text-plum hover:border-plum hover:bg-rose-50",
  text: "h-44 text-[14.5px]/[1.4] text-plum hover:underline",
};

/** Classes for the full-width form buttons (legacy .pbtn). */
export function pillClasses(variant: PillVariant = "solid", className?: string) {
  return cn(
    "group flex w-full items-center justify-center gap-8 font-semibold transition-[box-shadow,scale,background-position,background-color,border-color] duration-250 active:scale-[.985] disabled:cursor-wait disabled:opacity-80",
    pillVariants[variant],
    className,
  );
}

export const pillIconClasses = "size-19";
export const pillArrowClasses =
  "size-19 transition-transform duration-200 group-hover:translate-x-3";
