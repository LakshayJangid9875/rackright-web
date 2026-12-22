"use client";

import { useCallback, useState } from "react";
import { pillClasses } from "@/components/ui/button-styles";
import { Checkbox, FormError, TextField } from "@/components/ui/form/fields";
import { OtpInput } from "@/components/ui/form/OtpInput";
import { RichText } from "@/components/ui/RichText";
import { SubmitButton } from "@/components/ui/form/SubmitButton";
import { formatSeconds, useCountdown } from "@/hooks/useCountdown";
import { useFormSubmit, type Submitter } from "@/hooks/useFormSubmit";
import { maskMobile, toE164 } from "@/lib/validators";
import { requestOtp, verifyOtp, type OtpChallenge } from "@/services/auth";
import type { ModalsContent } from "@/types/content";
import { MODAL_TITLE_ID, useModal } from "../modal-context";
import { Footnote, LinkRow, ModalHeader, ModalPanel, ModalTitle } from "../modal-parts";

interface ViewProps<K extends keyof ModalsContent> {
  copy: ModalsContent[K];
  closeLabel: string;
}

const GENERIC_ERROR = "Something went wrong. Please try again in a moment.";

function MobileField({
  copy,
  countryCode,
  defaultValue,
  error,
}: {
  copy: { label: string; placeholder: string };
  countryCode: string;
  defaultValue?: string;
  error?: string;
}) {
  return (
    <TextField
      name="mobile"
      type="tel"
      inputMode="tel"
      autoComplete="tel-national"
      maxLength={16}
      label={copy.label}
      placeholder={copy.placeholder}
      icon="appPhone"
      prefix={countryCode}
      defaultValue={defaultValue}
      error={error}
    />
  );
}

export function SignInView({ copy, closeLabel }: ViewProps<"signin">) {
  const id = MODAL_TITLE_ID;
  const { open, pendingAuth, setPendingAuth } = useModal();

  const submit = useCallback<Submitter<"signin", OtpChallenge>>(
    ({ mobile }) => requestOtp(toE164(mobile)),
    [],
  );
  const onSuccess = useCallback(
    (_values: unknown, _form: HTMLFormElement, challenge: OtpChallenge) => {
      setPendingAuth(challenge);
      open("otp");
    },
    [open, setPendingAuth],
  );
  const { errors, message, submitting, formProps } = useFormSubmit("signin", onSuccess, submit);

  return (
    <ModalPanel labelledBy={id}>
      <ModalHeader closeLabel={closeLabel} />
      <ModalTitle id={id} kicker={copy.kicker} title={copy.title}>
        {copy.body}
      </ModalTitle>
      <form {...formProps} className="contents">
        <MobileField
          copy={copy.mobile}
          countryCode={copy.countryCode}
          // After "Change number", start from the number used last time.
          defaultValue={pendingAuth?.mobile.replace(/^\+91/, "")}
          error={errors.mobile}
        />
        <FormError message={message} />
        <SubmitButton label={copy.submit} submitting={submitting} />
      </form>
      <LinkRow>
        {copy.signupPrompt}{" "}
        <button type="button" onClick={() => open("signup")}>
          {copy.signupLink}
        </button>
      </LinkRow>
      <Footnote>{copy.footnote}</Footnote>
    </ModalPanel>
  );
}

/** Countdown until a new code may be sent, then the resend button. Remounted per challenge. */
function ResendTimer({
  copy,
  seconds,
  resent,
  onResend,
}: {
  copy: ModalsContent["otp"];
  seconds: number;
  resent: boolean;
  onResend: () => Promise<string | null>;
}) {
  const { left, done } = useCountdown(seconds);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resend = async () => {
    setSending(true);
    setError(null);
    const failure = await onResend();
    // On success this component is replaced (new challenge), so only failures land here.
    if (failure) {
      setError(failure);
      setSending(false);
    }
  };

  return (
    <div
      className="flex min-h-44 items-center justify-between gap-12 rounded-16 bg-rose-50 px-14 py-12 text-[13px]/[1.4] text-muted"
      aria-live="polite"
    >
      <span className={error ? "text-danger" : undefined}>
        {error ?? (done ? copy.resendPrompt : resent ? copy.resent : copy.resendIn)}
      </span>
      {done ? (
        <button
          type="button"
          onClick={resend}
          disabled={sending}
          aria-busy={sending}
          className="text-[14px] font-semibold whitespace-nowrap text-plum hover:underline disabled:opacity-60"
        >
          {copy.resend}
        </button>
      ) : (
        <b className="text-[14px] font-semibold text-plum" aria-label={`${left} seconds`}>
          {formatSeconds(left)}
        </b>
      )}
    </div>
  );
}

export function OtpView({ copy, closeLabel }: ViewProps<"otp">) {
  const id = MODAL_TITLE_ID;
  const { open, pendingAuth, setPendingAuth } = useModal();
  const [redirecting, setRedirecting] = useState(false);
  const [resent, setResent] = useState(false);

  const submit = useCallback<Submitter<"otp", { redirectUrl: string }>>(
    async ({ code }) => {
      if (!pendingAuth) return { ok: false, message: GENERIC_ERROR };
      const result = await verifyOtp(pendingAuth.challengeId, code);
      if (result.ok && !result.data.redirectUrl) return { ok: false, message: GENERIC_ERROR };
      return result;
    },
    [pendingAuth],
  );

  const onSuccess = useCallback(
    (_values: unknown, _form: HTMLFormElement, { redirectUrl }: { redirectUrl: string }) => {
      setRedirecting(true);
      window.location.assign(redirectUrl);
    },
    [],
  );

  const { errors, message, submitting, formProps } = useFormSubmit("otp", onSuccess, submit);

  // A new code cancels the earlier one, so the new challenge replaces the old.
  const resend = useCallback(async () => {
    if (!pendingAuth) return GENERIC_ERROR;
    const result = await requestOtp(pendingAuth.mobile);
    if (!result.ok) return result.message;
    setResent(true);
    setPendingAuth(result.data);
    return null;
  }, [pendingAuth, setPendingAuth]);

  // Opened without a pending code (should not happen): ask for the number again.
  if (!pendingAuth) {
    return (
      <ModalPanel labelledBy={id} size="spacious">
        <ModalHeader closeLabel={closeLabel} />
        <ModalTitle id={id} kicker={copy.kicker} title={copy.title} />
        <button type="button" onClick={() => open("signin")} className={pillClasses("solid")}>
          {copy.changeNumber}
        </button>
      </ModalPanel>
    );
  }

  const [before, after] = copy.body.split("{mobile}");

  return (
    <ModalPanel labelledBy={id} size="spacious">
      <ModalHeader closeLabel={closeLabel} />
      <ModalTitle id={id} kicker={copy.kicker} title={copy.title}>
        {before}
        <span className="font-semibold whitespace-nowrap text-ink">
          {pendingAuth.maskedAddress || maskMobile(pendingAuth.mobile)}
        </span>
        {after}
      </ModalTitle>
      <form {...formProps} className="contents">
        <div className="flex flex-col gap-8">
          <OtpInput
            name="code"
            label={copy.codeLabel}
            digitLabel={copy.digitLabel}
            error={errors.code}
          />
          <ResendTimer
            key={pendingAuth.challengeId}
            copy={copy}
            seconds={pendingAuth.resendAfterSeconds ?? copy.resendSeconds}
            resent={resent}
            onResend={resend}
          />
        </div>
        <FormError message={message} />
        <SubmitButton
          label={redirecting ? copy.redirecting : copy.submit}
          submitting={submitting || redirecting}
        />
      </form>
      <button
        type="button"
        onClick={() => open("signin")}
        className={pillClasses("text")}
        disabled={redirecting}
      >
        {copy.changeNumber}
      </button>
    </ModalPanel>
  );
}

/**
 * Accounts are created by a company admin, never from the website, so "sign up" is a request
 * for access sent to the RackRight team (forms service), not a sign-in.
 */
export function SignUpView({ copy, closeLabel }: ViewProps<"signup">) {
  const id = MODAL_TITLE_ID;
  const { open } = useModal();
  const { errors, message, submitting, formProps } = useFormSubmit(
    "signup",
    useCallback(() => open("thanks"), [open]),
  );

  return (
    <ModalPanel labelledBy={id} size="compact">
      <ModalHeader closeLabel={closeLabel} />
      <ModalTitle id={id} title={copy.title}>
        {copy.body}
      </ModalTitle>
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
        <MobileField copy={copy.mobile} countryCode={copy.countryCode} error={errors.mobile} />
        <Checkbox name="consent" defaultChecked error={errors.consent}>
          <RichText text={copy.consent} />
        </Checkbox>
        <FormError message={message} />
        <SubmitButton label={copy.submit} submitting={submitting} />
      </form>
      <LinkRow>
        {copy.signinPrompt}{" "}
        <button type="button" onClick={() => open("signin")}>
          {copy.signinLink}
        </button>
      </LinkRow>
    </ModalPanel>
  );
}
