import type { CSSProperties } from "react";
import { Icon } from "@/components/icons/Icon";
import { ModalTrigger } from "@/components/modals/ModalTrigger";
import type { Action } from "@/types/content";
import {
  buttonClasses,
  buttonIconClasses,
  type ButtonSize,
  type ButtonVariant,
} from "./button-styles";
import { reveal } from "./primitives";
import { SmartLink } from "./SmartLink";

interface ActionButtonProps {
  action: Action;
  variant: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
  className?: string;
  style?: CSSProperties;
  /** Reveal on scroll with this stagger index. */
  revealIndex?: number;
}

/** Renders a content action as a link (href) or as a popup trigger (modal). */
export function ActionButton({
  action,
  variant,
  size = "md",
  arrow = false,
  className,
  style,
  revealIndex,
}: ActionButtonProps) {
  const classes = buttonClasses(variant, size, className);
  const motion =
    revealIndex === undefined
      ? { style }
      : { ...reveal(revealIndex), style: { ...reveal(revealIndex).style, ...style } };
  const content = (
    <>
      {action.label}
      {arrow ? <Icon name="arrowRight" className={buttonIconClasses} /> : null}
    </>
  );
  if ("modal" in action) {
    return (
      <ModalTrigger view={action.modal} className={classes} {...motion}>
        {content}
      </ModalTrigger>
    );
  }
  return (
    <SmartLink href={action.href} className={classes} {...motion}>
      {content}
    </SmartLink>
  );
}
