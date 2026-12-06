"use client";

import { createContext, useContext } from "react";
import type { ModalView } from "@/types/content";

export interface ModalContextValue {
  view: ModalView | null;
  open: (view: ModalView) => void;
  close: () => void;
  /** Address the visitor typed in "forgot password", shown on the "sent" view. */
  sentTo: string | null;
  setSentTo: (address: string | null) => void;
}

export const ModalContext = createContext<ModalContextValue | null>(null);

export function useModal(): ModalContextValue {
  const context = useContext(ModalContext);
  if (!context) throw new Error("useModal must be used inside <ModalProvider>");
  return context;
}

/** Only one popup is open at a time, so its heading can carry a fixed id for the dialog's name. */
export const MODAL_TITLE_ID = "modal-title";
