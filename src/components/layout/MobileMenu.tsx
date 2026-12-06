"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/icons/Icon";
import { ModalTrigger } from "@/components/modals/ModalTrigger";
import { cn } from "@/lib/cn";
import type { NavLink } from "@/types/content";

interface MobileMenuProps {
  links: NavLink[];
  signIn: string;
  menuLabel: string;
}

/** Menu button and drop-down panel used below 1100px. */
export function MobileMenu({ links, signIn, menuLabel }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Close after client-side navigation (reset during render, no effect needed).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div ref={rootRef} className="lg:hidden">
      <button
        type="button"
        aria-label={menuLabel}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="grid size-40 place-items-center rounded-full border border-line bg-white text-plum"
      >
        <Icon name="menu" className="size-20" />
      </button>
      <nav
        id={panelId}
        aria-label={menuLabel}
        inert={!open}
        className={cn(
          "absolute inset-x-0 top-full flex flex-col border-b border-line bg-[rgba(255,251,253,0.98)] px-page pt-8 pb-20 shadow-panel transition-[opacity,translate,visibility] duration-250 ease-in-out",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-8 opacity-0",
        )}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={close}
            className="border-b border-line py-13 text-[16px]/[24px] font-medium text-ink"
          >
            {link.label}
          </Link>
        ))}
        <ModalTrigger
          view="signin"
          onClick={close}
          className="py-13 text-left text-[16px]/[24px] font-semibold text-plum"
        >
          {signIn}
        </ModalTrigger>
      </nav>
    </div>
  );
}
