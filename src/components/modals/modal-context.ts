"use client";

import { createContext, useContext } from "react";
import type { OtpChallenge } from "@/services/auth";
import type { ModalView } from "@/types/content";

export interface ModalContextValue {
  view: ModalView | null;
  open: (view: ModalView) => void;
  close: () => void;
  /** The code just sent (number and challenge), carried from sign in to the code view. */
  pendingAuth: OtpChallenge | null;
  setPendingAuth: (challenge: OtpChallenge | null) => void;
}

export const ModalContext = createContext<ModalContextValue | null>(null);

export function useModal(): ModalContextValue {
  const context = useContext(ModalContext);
  if (!context) throw new Error("useModal must be used inside <ModalProvider>");
  return context;
}

/** Only one popup is open at a time, so its heading can carry a fixed id for the dialog's name. */
export const MODAL_TITLE_ID = "modal-title";
