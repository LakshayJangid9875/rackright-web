type ClassValue = string | false | null | undefined;

/** Joins class names, skipping falsy values. Variants are designed not to conflict. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
