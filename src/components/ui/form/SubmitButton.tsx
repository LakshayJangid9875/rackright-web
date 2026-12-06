import { Icon, type IconName } from "@/components/icons/Icon";
import { pillArrowClasses, pillClasses, pillIconClasses } from "@/components/ui/button-styles";

interface SubmitButtonProps {
  label: string;
  submitting: boolean;
  /** Icon before the label instead of the trailing arrow. */
  leadingIcon?: IconName;
  className?: string;
}

/** Full-width gradient submit button (legacy .pbtn). Disabled and busy while submitting. */
export function SubmitButton({ label, submitting, leadingIcon, className }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      className={pillClasses("solid", className)}
      disabled={submitting}
      aria-busy={submitting}
    >
      {leadingIcon ? <Icon name={leadingIcon} className={pillIconClasses} /> : null}
      {label}
      {leadingIcon ? null : <Icon name="appArrow" className={pillArrowClasses} />}
    </button>
  );
}
