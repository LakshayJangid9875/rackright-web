"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { Checkbox, FormError, TextAreaField, TextField } from "@/components/ui/form/fields";
import { SubmitButton } from "@/components/ui/form/SubmitButton";
import { useFormSubmit } from "@/hooks/useFormSubmit";
import type { DeleteAccountPageContent } from "@/types/content";

/** Account deletion request. Requires the "cannot be undone" confirmation. */
export function DeleteAccountForm({ copy }: { copy: DeleteAccountPageContent["form"] }) {
  const router = useRouter();
  const { errors, message, submitting, formProps } = useFormSubmit(
    "deleteAccount",
    useCallback(() => router.push("/thank-you"), [router]),
  );

  return (
    <form {...formProps} className="contents">
      <TextField
        name="identifier"
        label={copy.contact.label}
        placeholder={copy.contact.placeholder}
        icon="appMail"
        autoComplete="username"
        error={errors.identifier}
      />
      <TextField
        name="workshop"
        label={copy.workshop.label}
        placeholder={copy.workshop.placeholder}
        icon="appBuilding"
        autoComplete="organization"
        error={errors.workshop}
      />
      <TextAreaField
        name="reason"
        label={copy.reason.label}
        placeholder={copy.reason.placeholder}
        error={errors.reason}
      />
      <Checkbox name="confirm" error={errors.confirm}>
        {copy.confirm}
      </Checkbox>
      <FormError message={message} />
      <SubmitButton label={copy.submit} submitting={submitting} />
    </form>
  );
}
