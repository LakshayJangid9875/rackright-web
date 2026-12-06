"use client";

import { useCallback } from "react";
import { Icon } from "@/components/icons/Icon";
import { pillArrowClasses, pillClasses, pillIconClasses } from "@/components/ui/button-styles";
import { Checkbox, FormError, PasswordField, TextField } from "@/components/ui/form/fields";
import { OtpInput } from "@/components/ui/form/OtpInput";
import { RichText } from "@/components/ui/RichText";
import { formatSeconds, useCountdown } from "@/hooks/useCountdown";
import { SubmitButton } from "@/components/ui/form/SubmitButton";
import { useFormSubmit } from "@/hooks/useFormSubmit";
import type { ModalsContent } from "@/types/content";
import { MODAL_TITLE_ID, useModal } from "../modal-context";
import {
  Footnote,
  LinkRow,
  ModalHeader,
  ModalPanel,
  ModalTitle,
  SuccessTick,
} from "../modal-parts";

interface ViewProps<K extends keyof ModalsContent> {
  copy: ModalsContent[K];
  closeLabel: string;
}

export function SignInView({ copy, closeLabel }: ViewProps<"signin">) {
  const id = MODAL_TITLE_ID;
  const { open, close } = useModal();
  const { errors, message, submitting, formProps } = useFormSubmit(
    "signin",
    useCallback(() => close(), [close]),
  );

  return (
    <ModalPanel labelledBy={id}>
      <ModalHeader closeLabel={closeLabel} />
      <ModalTitle id={id} kicker={copy.kicker} title={copy.title}>
        {copy.body}
      </ModalTitle>
      <form {...formProps} className="contents">
        <TextField
          name="identifier"
          label={copy.identifier.label}
          placeholder={copy.identifier.placeholder}
          icon="appMail"
          autoComplete="username"
          error={errors.identifier}
        />
        <PasswordField
          name="password"
          label={copy.password.label}
          placeholder={copy.password.placeholder}
          autoComplete="current-password"
          error={errors.password}
        />
        <div className="flex items-center justify-between gap-12">
          <Checkbox name="remember" defaultChecked>
            {copy.remember}
          </Checkbox>
          <button
            type="button"
            onClick={() => open("forgot")}
            className="text-[13.5px]/[1.4] font-semibold text-plum hover:underline"
          >
            {copy.forgot}
          </button>
        </div>
        <FormError message={message} />
        <SubmitButton label={copy.submit} submitting={submitting} />
      </form>
      <div className="flex items-center gap-10 text-[12.5px]/[1.4] text-muted before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">
        {copy.divider}
      </div>
      <button type="button" onClick={() => open("otp")} className={pillClasses("line")}>
        <Icon name="appPhone" className={pillIconClasses} />
        {copy.otp}
      </button>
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

export function ForgotView({ copy, closeLabel }: ViewProps<"forgot">) {
  const id = MODAL_TITLE_ID;
  const { open, setSentTo } = useModal();
  const onSuccess = useCallback(
    (values: { identifier: string }) => {
      setSentTo(values.identifier);
      open("sent");
    },
    [open, setSentTo],
  );
  const { errors, message, submitting, formProps } = useFormSubmit("forgot", onSuccess);

  return (
    <ModalPanel labelledBy={id} size="spacious">
      <ModalHeader closeLabel={closeLabel} />
      <ModalTitle id={id} kicker={copy.kicker} title={copy.title}>
        {copy.body}
      </ModalTitle>
      <form {...formProps} className="contents">
        <TextField
          name="identifier"
          label={copy.identifier.label}
          placeholder={copy.identifier.placeholder}
          icon="appMail"
          autoComplete="username"
          error={errors.identifier}
        />
        <FormError message={message} />
        <SubmitButton label={copy.submit} submitting={submitting} leadingIcon="appMail" />
      </form>
      <p className="flex gap-10 rounded-16 bg-rose px-14 py-12 text-[13px]/[1.4] font-medium text-plum">
        <Icon name="appUsers" className="size-18" />
        <span>{copy.note}</span>
      </p>
      <button type="button" onClick={() => open("signin")} className={pillClasses("text")}>
        {copy.back}
      </button>
    </ModalPanel>
  );
}

export function SentView({ copy, closeLabel }: ViewProps<"sent">) {
  const id = MODAL_TITLE_ID;
  const { open, sentTo } = useModal();
  const [before, after] = copy.body.split("{address}");

  return (
    <ModalPanel labelledBy={id} size="spacious">
      <ModalHeader closeLabel={closeLabel} />
      <SuccessTick />
      <ModalTitle id={id} title={copy.title}>
        {before}
        <span className="break-all">{sentTo || copy.fallbackAddress}</span>
        {after}
      </ModalTitle>
      <button type="button" onClick={() => open("signin")} className={pillClasses("solid")}>
        {copy.back}
        <Icon name="appArrow" className={pillArrowClasses} />
      </button>
    </ModalPanel>
  );
}

function ResendTimer({ copy }: { copy: ModalsContent["otp"] }) {
  const { left, done, restart } = useCountdown(copy.resendSeconds);
  return (
    <div
      className="flex h-44 items-center justify-between rounded-16 bg-rose-50 px-14 py-12 text-[13px]/[1.4] text-muted"
      aria-live="polite"
    >
      <span>{done ? copy.resendPrompt : copy.resendIn}</span>
      {done ? (
        <button
          type="button"
          onClick={restart}
          className="text-[14px] font-semibold text-plum hover:underline"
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
  const { open, close } = useModal();
  const { errors, message, submitting, formProps } = useFormSubmit(
    "otp",
    useCallback(() => close(), [close]),
  );

  return (
    <ModalPanel labelledBy={id} size="spacious">
      <ModalHeader closeLabel={closeLabel} />
      <ModalTitle id={id} kicker={copy.kicker} title={copy.title}>
        {copy.body}
      </ModalTitle>
      <form {...formProps} className="contents">
        <div className="flex flex-col gap-8">
          <OtpInput
            name="code"
            label={copy.codeLabel}
            digitLabel={copy.digitLabel}
            error={errors.code}
          />
          <ResendTimer copy={copy} />
        </div>
        <FormError message={message} />
        <SubmitButton label={copy.submit} submitting={submitting} />
      </form>
      <button type="button" onClick={() => open("signin")} className={pillClasses("text")}>
        {copy.usePassword}
      </button>
    </ModalPanel>
  );
}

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
        <TextField
          name="identifier"
          label={copy.identifier.label}
          placeholder={copy.identifier.placeholder}
          icon="appMail"
          autoComplete="username"
          error={errors.identifier}
        />
        <PasswordField
          name="password"
          label={copy.password.label}
          placeholder={copy.password.placeholder}
          autoComplete="new-password"
          error={errors.password}
        />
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
