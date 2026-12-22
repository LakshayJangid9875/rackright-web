"use client";

import { useCallback, useState, type FormEvent } from "react";
import { submitForm } from "@/services/forms";
import { validateForm, type FieldErrors, type FormName, type FormValues } from "@/lib/validators";

type Status = "idle" | "submitting" | "error";

type SubmitOutcome<D> = { ok: true; data?: D } | { ok: false; message: string };
export type Submitter<F extends FormName, D> = (values: FormValues<F>) => Promise<SubmitOutcome<D>>;

/** Reads every named control of a form; checkboxes become booleans. */
function readForm(form: HTMLFormElement): Record<string, unknown> {
  const values: Record<string, unknown> = {};
  for (const element of Array.from(form.elements)) {
    if (!(element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement)) continue;
    if (!element.name) continue;
    values[element.name] =
      element instanceof HTMLInputElement && element.type === "checkbox"
        ? element.checked
        : element.value;
  }
  return values;
}

/**
 * Validation, submission and status for one form. Inputs stay uncontrolled; errors are shown
 * per field and the first invalid field receives focus.
 */
export function useFormSubmit<F extends FormName, D = undefined>(
  form: F,
  onSuccess: (values: FormValues<F>, element: HTMLFormElement, data: D) => void,
  /** Sends the values somewhere other than the forms endpoint (e.g. the auth service). */
  submit?: Submitter<F, D>,
) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const element = event.currentTarget;
      const result = validateForm(form, readForm(element));

      if (!result.ok) {
        setErrors(result.errors);
        setStatus("idle");
        const first = Object.keys(result.errors)[0];
        const target = first
          ? element.querySelector<HTMLElement>(
              `[name="${first}"]:not([type="hidden"]), [data-field="${first}"] input:not([type="hidden"])`,
            )
          : null;
        target?.focus();
        return;
      }

      setErrors({});
      setMessage(null);
      setStatus("submitting");
      const response = submit
        ? await submit(result.data)
        : ((await submitForm(form, result.data)) as SubmitOutcome<D>);
      if (response.ok) {
        setStatus("idle");
        onSuccess(result.data, element, response.data as D);
      } else {
        setStatus("error");
        setMessage(response.message);
      }
    },
    [form, onSuccess, submit],
  );

  /** Clears a field's error as soon as the visitor edits it. */
  const clearError = useCallback((event: FormEvent<HTMLFormElement>) => {
    const target = event.target as HTMLInputElement;
    const name = target.name || target.closest<HTMLElement>("[data-field]")?.dataset.field;
    if (name) setErrors((current) => (current[name] ? { ...current, [name]: undefined } : current));
  }, []);

  const reset = useCallback(() => {
    setErrors({});
    setStatus("idle");
    setMessage(null);
  }, []);

  return {
    errors,
    message,
    submitting: status === "submitting",
    formProps: { onSubmit: handleSubmit, onInput: clearError, noValidate: true },
    reset,
  };
}
