"use client";

import type { ButtonHTMLAttributes, MouseEvent } from "react";
import type { ModalView } from "@/types/content";
import { useModal } from "./modal-context";

interface ModalTriggerProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  view: ModalView;
}

/** A button that opens one of the site popups (sign in, get the app, book a demo…). */
export function ModalTrigger({ view, onClick, children, ...rest }: ModalTriggerProps) {
  const { open } = useModal();
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={(event: MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        open(view);
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
