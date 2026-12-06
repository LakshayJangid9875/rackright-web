"use client";

import {
  useId,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from "react";
import { Icon, type IconName } from "@/components/icons/Icon";
import { cn } from "@/lib/cn";

const boxBase =
  "flex items-center gap-10 rounded-16 border-[1.5px] bg-rose-50 px-16 text-plum transition-colors duration-200 focus-within:border-plum focus-within:bg-white";

const controlBase =
  "h-full min-w-0 flex-1 border-0 bg-transparent text-[15px]/[1.4] text-ink outline-0 placeholder:text-muted/75";

interface FieldShellProps {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}

function FieldShell({ id, label, error, children }: FieldShellProps) {
  return (
    <div className="flex flex-col gap-7">
      <label htmlFor={id} className="text-[13px]/[1.4] font-semibold text-ink">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-[12.5px]/[1.4] font-medium text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  name: string;
  label: string;
  icon: IconName;
  error?: string;
}

export function TextField({ label, icon, error, className, ...input }: TextFieldProps) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} error={error}>
      <div
        className={cn(boxBase, "h-56", error ? "border-danger" : "border-transparent", className)}
      >
        <Icon name={icon} className="size-19" />
        <input
          id={id}
          className={controlBase}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          {...input}
        />
      </div>
    </FieldShell>
  );
}

interface PasswordFieldProps extends Omit<TextFieldProps, "icon" | "type"> {
  showLabel?: string;
  hideLabel?: string;
}

export function PasswordField({
  label,
  error,
  showLabel = "Show password",
  hideLabel = "Hide password",
  ...input
}: PasswordFieldProps) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  return (
    <FieldShell id={id} label={label} error={error}>
      <div className={cn(boxBase, "h-56", error ? "border-danger" : "border-transparent")}>
        <Icon name="appLock" className="size-19 text-mauve" />
        <input
          id={id}
          type={visible ? "text" : "password"}
          className={controlBase}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          {...input}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? hideLabel : showLabel}
          aria-pressed={visible}
          className={cn(
            "-mr-8 grid h-44 w-36 place-items-center",
            visible ? "text-plum" : "text-muted",
          )}
        >
          <Icon name="appEye" className="size-20" />
        </button>
      </div>
    </FieldShell>
  );
}

interface TextAreaFieldProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> {
  name: string;
  label: string;
  error?: string;
}

export function TextAreaField({ label, error, ...textarea }: TextAreaFieldProps) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} error={error}>
      <div
        className={cn(
          boxBase,
          "h-112 items-stretch p-16",
          error ? "border-danger" : "border-transparent",
        )}
      >
        <textarea
          id={id}
          className={cn(controlBase, "resize-none leading-[1.55]")}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          {...textarea}
        />
      </div>
    </FieldShell>
  );
}

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "children"> {
  name: string;
  children: ReactNode;
  error?: string;
}

/** Custom checkbox (legacy .cbx): a native input kept accessible, with a drawn box. */
export function Checkbox({ children, error, className, ...input }: CheckboxProps) {
  const id = useId();
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <label
        htmlFor={id}
        className="inline-flex cursor-pointer items-center gap-8 text-[13px]/[1.4] font-medium text-ink"
      >
        <input
          id={id}
          type="checkbox"
          className="peer sr-only"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          {...input}
        />
        <span
          aria-hidden="true"
          className={cn(
            "grid size-22 flex-none place-items-center rounded-7 border-[1.5px] bg-white text-white transition-colors duration-200 peer-checked:border-transparent peer-checked:bg-grad peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-plum [&>svg]:scale-40 [&>svg]:opacity-0 [&>svg]:transition-[opacity,scale] [&>svg]:duration-200 [&>svg]:ease-pop peer-checked:[&>svg]:scale-100 peer-checked:[&>svg]:opacity-100",
            error ? "border-danger" : "border-line-2",
          )}
        >
          <Icon name="appCheck" className="size-14" />
        </span>
        <span>{children}</span>
      </label>
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-[12.5px]/[1.4] font-medium text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Error banner for a failed submission. */
export function FormError({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <p
      role="alert"
      className="flex items-center gap-10 rounded-16 bg-danger-bg px-14 py-12 text-[13px]/[1.4] font-medium text-danger"
    >
      <Icon name="alert" className="size-18" />
      {message}
    </p>
  );
}
