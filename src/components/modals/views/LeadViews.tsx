"use client";

import Image from "next/image";
import { useCallback } from "react";
import { Icon } from "@/components/icons/Icon";
import {
  buttonClasses,
  buttonIconClasses,
  pillArrowClasses,
  pillClasses,
} from "@/components/ui/button-styles";
import { CheckList } from "@/components/ui/CheckList";
import { FormError, TextField } from "@/components/ui/form/fields";
import { SmartLink } from "@/components/ui/SmartLink";
import { SubmitButton } from "@/components/ui/form/SubmitButton";
import { useFormSubmit } from "@/hooks/useFormSubmit";
import type { ModalsContent } from "@/types/content";
import { MODAL_TITLE_ID, useModal } from "../modal-context";
import {
  CloseButton,
  Footnote,
  ModalHeader,
  ModalPanel,
  ModalTitle,
  SuccessTick,
} from "../modal-parts";

interface ViewProps<K extends keyof ModalsContent> {
  copy: ModalsContent[K];
  closeLabel: string;
}

export function DemoView({ copy, closeLabel }: ViewProps<"demo">) {
  const id = MODAL_TITLE_ID;
  const { open } = useModal();
  const { errors, message, submitting, formProps } = useFormSubmit(
    "demo",
    useCallback(() => open("thanks"), [open]),
  );

  return (
    <ModalPanel labelledBy={id}>
      <ModalHeader closeLabel={closeLabel} />
      <ModalTitle id={id} kicker={copy.kicker} title={copy.title}>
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
          name="mobile"
          type="tel"
          label={copy.mobile.label}
          placeholder={copy.mobile.placeholder}
          icon="appPhone"
          autoComplete="tel"
          error={errors.mobile}
        />
        <FormError message={message} />
        <SubmitButton label={copy.submit} submitting={submitting} />
      </form>
    </ModalPanel>
  );
}

export function GetAppView({ copy, closeLabel }: ViewProps<"getapp">) {
  const id = MODAL_TITLE_ID;
  const { open } = useModal();
  const { errors, message, submitting, formProps } = useFormSubmit(
    "getapp",
    useCallback(() => open("thanks"), [open]),
  );

  return (
    <ModalPanel labelledBy={id}>
      <ModalHeader closeLabel={closeLabel} />
      <ModalTitle id={id} kicker={copy.kicker} title={copy.title}>
        {copy.body}
      </ModalTitle>
      <form {...formProps} className="contents">
        <TextField
          name="mobile"
          type="tel"
          label={copy.mobile.label}
          placeholder={copy.mobile.placeholder}
          icon="appPhone"
          autoComplete="tel"
          error={errors.mobile}
        />
        <FormError message={message} />
        <SubmitButton label={copy.submit} submitting={submitting} />
      </form>
      <Footnote>{copy.footnote}</Footnote>
    </ModalPanel>
  );
}

export function ThanksView({ copy, closeLabel }: ViewProps<"thanks">) {
  const id = MODAL_TITLE_ID;
  const { close } = useModal();
  return (
    <ModalPanel labelledBy={id}>
      <ModalHeader closeLabel={closeLabel} />
      <SuccessTick />
      <ModalTitle id={id} title={copy.title}>
        {copy.body}
      </ModalTitle>
      <button type="button" onClick={close} className={pillClasses("solid")}>
        {copy.close}
        <Icon name="appArrow" className={pillArrowClasses} />
      </button>
    </ModalPanel>
  );
}

export function MarketView({ copy, closeLabel }: ViewProps<"market">) {
  const id = MODAL_TITLE_ID;
  const { open } = useModal();
  const cta = copy.cta;

  return (
    <section
      role="document"
      aria-labelledby={id}
      className="flex w-811 max-w-full animate-pop-in flex-col items-stretch gap-28 overflow-hidden rounded-28 bg-white px-22 pt-24 shadow-pop md:flex-row md:items-center md:gap-48 md:overflow-visible md:rounded-36 md:px-48 md:py-40"
    >
      <div className="flex min-w-0 flex-col items-start gap-20 md:flex-[0_1_380px]">
        <div className="flex w-full items-center justify-between">
          <span className="inline-flex items-center gap-8 rounded-pill bg-rose px-14 py-7 text-[13px]/[20px] font-semibold whitespace-nowrap text-plum">
            {copy.eyebrow}
          </span>
          <CloseButton label={closeLabel} />
        </div>
        <h2 id={id} className="text-[28px]/[1.18] font-bold tracking-[-0.015em] md:text-[34px]">
          {copy.title}
        </h2>
        <p className="text-[16px]/[1.65] text-muted">{copy.body}</p>
        <CheckList items={copy.checks} gapClassName="gap-10" itemClassName="text-[15px]/[1.6]" />
        <p className="text-[14px]/[21px] font-medium text-muted">{copy.hint}</p>
        {"modal" in cta ? (
          <button
            type="button"
            onClick={() => open(cta.modal)}
            className={buttonClasses("primary")}
          >
            {cta.label}
            <Icon name="arrowRight" className={buttonIconClasses} />
          </button>
        ) : (
          <SmartLink href={cta.href} className={buttonClasses("primary")}>
            {cta.label}
            <Icon name="arrowRight" className={buttonIconClasses} />
          </SmartLink>
        )}
      </div>
      <div className="relative h-300 w-287 flex-none self-center md:h-[604.8px]">
        <Image
          src={copy.phone.src}
          alt={copy.phone.alt}
          width={copy.phone.width}
          height={copy.phone.height}
          sizes="391px"
          className="absolute top-[-26.1px] left-[-51.8px] h-705 w-[390.6px] max-w-none"
        />
      </div>
    </section>
  );
}
