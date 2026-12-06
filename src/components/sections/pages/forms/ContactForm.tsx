"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { FormError, TextAreaField, TextField } from "@/components/ui/form/fields";
import { SubmitButton } from "@/components/ui/form/SubmitButton";
import { useFormSubmit } from "@/hooks/useFormSubmit";
import type { ContactPageContent } from "@/types/content";

/** Contact form. On success the visitor lands on the thank-you page. */
export function ContactForm({ copy }: { copy: ContactPageContent["form"] }) {
  const router = useRouter();
  const { errors, message, submitting, formProps } = useFormSubmit(
    "contact",
    useCallback(() => router.push("/thank-you"), [router]),
  );

  return (
    <form {...formProps} className="contents">
      <TextField
        name="name"
        label={copy.name.label}
        placeholder={copy.name.placeholder}
        icon="appUser"
        autoComplete="name"
        error={errors.name}
      />
      <TextField
        name="workshop"
        label={copy.workshop.label}
        placeholder={copy.workshop.placeholder}
        icon="appBuilding"
        autoComplete="organization"
        error={errors.workshop}
      />
      <TextField
        name="identifier"
        label={copy.contact.label}
        placeholder={copy.contact.placeholder}
        icon="appMail"
        autoComplete="email"
        error={errors.identifier}
      />
      <TextAreaField
        name="message"
        label={copy.message.label}
        placeholder={copy.message.placeholder}
        error={errors.message}
      />
      <FormError message={message} />
      <SubmitButton label={copy.submit} submitting={submitting} />
    </form>
  );
}
