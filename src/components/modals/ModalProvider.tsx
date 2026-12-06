"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { ModalView, ModalsContent } from "@/types/content";
import { MODAL_TITLE_ID, ModalContext, type ModalContextValue } from "./modal-context";
import { ForgotView, OtpView, SentView, SignInView, SignUpView } from "./views/AuthViews";
import { DemoView, GetAppView, MarketView, ThanksView } from "./views/LeadViews";

const CLOSE_MS = 250;
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([type="hidden"]):not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function ActiveView({ view, content }: { view: ModalView; content: ModalsContent }) {
  const closeLabel = content.closeLabel;
  switch (view) {
    case "signin":
      return <SignInView copy={content.signin} closeLabel={closeLabel} />;
    case "forgot":
      return <ForgotView copy={content.forgot} closeLabel={closeLabel} />;
    case "sent":
      return <SentView copy={content.sent} closeLabel={closeLabel} />;
    case "otp":
      return <OtpView copy={content.otp} closeLabel={closeLabel} />;
    case "signup":
      return <SignUpView copy={content.signup} closeLabel={closeLabel} />;
    case "demo":
      return <DemoView copy={content.demo} closeLabel={closeLabel} />;
    case "getapp":
      return <GetAppView copy={content.getapp} closeLabel={closeLabel} />;
    case "thanks":
      return <ThanksView copy={content.thanks} closeLabel={closeLabel} />;
    case "market":
      return <MarketView copy={content.market} closeLabel={closeLabel} />;
  }
}

/**
 * Hosts every site popup in one native <dialog>: the browser provides Escape handling, an inert
 * page behind and focus return to the opener; Tab is kept inside. Views switch inside the open
 * dialog (sign in → forgot password → link sent, and so on).
 */
export function ModalProvider({
  content,
  children,
}: {
  content: ModalsContent;
  children: ReactNode;
}) {
  const [view, setView] = useState<ModalView | null>(null);
  const [closing, setClosing] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const pathname = usePathname();

  const open = useCallback((next: ModalView) => {
    window.clearTimeout(closeTimer.current);
    setClosing(false);
    setView(next);
  }, []);

  const close = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog?.open) return;
    setClosing(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    closeTimer.current = window.setTimeout(() => dialog.close(), reduce ? 0 : CLOSE_MS);
  }, []);

  // Open the dialog and move focus to the first field of the current view.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !view) return;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    const frame = window.requestAnimationFrame(() => {
      // querySelector with a selector list returns the first match in document order (the
      // close button), so try each target in order of preference instead.
      const targets = [
        'input:not([type="hidden"]):not([type="checkbox"])',
        'section button[type="submit"]',
        // Primary link or button of views without fields; skips the icon-only close button.
        "section a, section button:not([aria-label])",
        "section button",
      ];
      for (const selector of targets) {
        const element = dialog.querySelector<HTMLElement>(selector);
        if (element) {
          element.focus({ preventScroll: true });
          break;
        }
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [view]);

  // Close when the route changes (e.g. a terms link inside a popup).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
  }, [pathname]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const value = useMemo<ModalContextValue>(
    () => ({ view, open, close, sentTo, setSentTo }),
    [view, open, close, sentTo],
  );

  return (
    <ModalContext.Provider value={value}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby={MODAL_TITLE_ID}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClose={() => {
          setView(null);
          setClosing(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onKeyDown={(event) => {
          // Keep Tab cycling inside the popup instead of leaving for the browser toolbar.
          if (event.key !== "Tab") return;
          const focusable = Array.from(
            event.currentTarget.querySelectorAll<HTMLElement>(FOCUSABLE),
          ).filter((element) => element.offsetParent !== null);
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (!first || !last) return;
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }}
        className={cn(
          "fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-ink/55 p-16 text-ink backdrop:bg-transparent open:grid open:animate-[photoFade_.25s_ease_both] open:grid-cols-[minmax(0,1fr)] open:place-items-center md:p-24",
          "transition-opacity duration-250",
          closing && "opacity-0",
        )}
      >
        {view ? <ActiveView key={view} view={view} content={content} /> : null}
      </dialog>
    </ModalContext.Provider>
  );
}
