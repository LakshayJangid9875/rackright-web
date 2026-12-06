"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { Icon } from "@/components/icons/Icon";
import { Wordmark } from "@/components/icons/brand";
import { cn } from "@/lib/cn";
import { useModal } from "./modal-context";

export function CloseButton({ label }: { label: string }) {
  const { close } = useModal();
  return (
    <button
      type="button"
      onClick={close}
      aria-label={label}
      className="grid size-38 flex-none place-items-center rounded-full bg-rose text-plum transition-[background-color,rotate] duration-300 hover:rotate-90 hover:bg-line"
    >
      <Icon name="close" className="size-18" />
    </button>
  );
}

/** Logo and close button across the top of a popup. */
export function ModalHeader({ closeLabel }: { closeLabel: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-plum">
        <Wordmark className="h-28 w-[94.6px]" />
      </span>
      <CloseButton label={closeLabel} />
    </div>
  );
}

interface ModalTitleProps {
  id: string;
  kicker?: string;
  title: string;
  children?: ReactNode;
}

export function ModalTitle({ id, kicker, title, children }: ModalTitleProps) {
  return (
    <div className="flex flex-col gap-6 pt-4">
      {kicker ? (
        <span className="text-[13.5px]/[20px] font-semibold text-plum">{kicker}</span>
      ) : null}
      <h2 id={id} className="text-[24px]/[1.2] font-bold tracking-[-0.015em] md:text-[28px]">
        {title}
      </h2>
      {children ? <p className="text-[15px]/[1.6] text-muted">{children}</p> : null}
    </div>
  );
}

type PanelSize = "default" | "spacious" | "compact";

const panelSpacing: Record<PanelSize, string> = {
  default: "gap-18 pt-24 pb-26 md:pt-32 md:pb-36",
  spacious: "gap-20 pt-24 pb-26 md:pt-32 md:pb-36",
  compact: "gap-16 pt-24 pb-26 md:py-28",
};

/** The white popup card (legacy .pop). */
export function ModalPanel({
  labelledBy,
  size = "default",
  children,
}: {
  labelledBy: string;
  size?: PanelSize;
  children: ReactNode;
}) {
  return (
    <section
      role="document"
      aria-labelledby={labelledBy}
      className={cn(
        "flex w-430 max-w-full animate-pop-in flex-col rounded-28 bg-white px-22 shadow-pop md:rounded-32 md:px-40",
        panelSpacing[size],
      )}
    >
      {children}
    </section>
  );
}

/** Green circle whose tick draws itself in; when revealed on scroll it draws on entry. */
export function SuccessTick({
  large = false,
  ...rest
}: { large?: boolean } & Omit<HTMLAttributes<HTMLDivElement>, "className" | "children">) {
  return (
    <div
      {...rest}
      className={cn(
        "tick-draw grid place-items-center rounded-full bg-green-bg text-green",
        large ? "size-76 [&>svg]:size-34" : "size-64 [&>svg]:size-28",
      )}
    >
      <Icon name="check" />
    </div>
  );
}

export function LinkRow({ children }: { children: ReactNode }) {
  return (
    <p className="flex justify-center gap-6 text-[14px]/[21px] text-muted [&_a]:font-semibold [&_a]:text-plum [&_button]:font-semibold [&_button]:text-plum">
      {children}
    </p>
  );
}

export function Footnote({ children }: { children: ReactNode }) {
  return <p className="text-center text-[12.5px]/[1.6] text-muted">{children}</p>;
}
