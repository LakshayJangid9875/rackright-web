"use client";

import { useEffect } from "react";
import { buttonClasses } from "@/components/ui/button-styles";

/**
 * Last-resort boundary for unexpected render errors (for example malformed remote content).
 * Copy is fixed here because content cannot be loaded once rendering has failed.
 */
export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[70vh] flex-col items-start justify-center gap-20 px-page pt-136 pb-88">
      <h1 className="text-[38px]/[1.12] font-bold tracking-[-0.02em] md:text-[48px]">
        Something went wrong.
      </h1>
      <p className="max-w-560 text-[16px]/[1.65] text-muted md:text-[18px]">
        This page could not be shown. Please try again in a moment.
      </p>
      <button type="button" onClick={reset} className={buttonClasses("primary")}>
        Try again
      </button>
    </section>
  );
}
