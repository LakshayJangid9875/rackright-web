"use client";

import { useId, useRef, useState, type ClipboardEvent, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";

interface OtpInputProps {
  name: string;
  label: string;
  /** Accessible name per box; "{n}" becomes the digit position. */
  digitLabel: string;
  length?: number;
  error?: string;
}

/**
 * One-time code boxes: digits only, auto-advance, backspace steps back and a pasted code
 * spreads across the boxes. The joined value is submitted through a hidden input.
 */
export function OtpInput({ name, label, digitLabel, length = 6, error }: OtpInputProps) {
  const id = useId();
  const [digits, setDigits] = useState<string[]>(() => Array.from({ length }, () => ""));
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const setDigit = (index: number, value: string) =>
    setDigits((current) => current.map((digit, i) => (i === index ? value : digit)));

  const handleChange = (index: number, raw: string) => {
    const value = raw.replace(/\D/g, "").slice(-1);
    setDigit(index, value);
    if (value) inputs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      event.preventDefault();
      setDigit(index - 1, "");
      inputs.current[index - 1]?.focus();
    } else if (event.key === "ArrowLeft" && index > 0) {
      inputs.current[index - 1]?.focus();
    } else if (event.key === "ArrowRight" && index < length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    if (!pasted) return;
    event.preventDefault();
    setDigits(Array.from({ length }, (_, i) => pasted[i] ?? ""));
    inputs.current[Math.min(pasted.length, length - 1)]?.focus();
  };

  return (
    <div
      role="group"
      aria-labelledby={`${id}-label`}
      data-field={name}
      className="flex flex-col gap-8"
    >
      <span id={`${id}-label`} className="text-[13px]/[1.4] font-semibold text-ink">
        {label}
      </span>
      <div className="flex h-64 gap-6 md:gap-8">
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(node) => {
              inputs.current[index] = node;
            }}
            value={digit}
            onChange={(event) => handleChange(index, event.target.value)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onPaste={handlePaste}
            onFocus={(event) => event.target.select()}
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            maxLength={1}
            aria-label={digitLabel.replace("{n}", String(index + 1))}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
            className={cn(
              "h-64 min-w-0 flex-1 rounded-18 border-2 text-center text-[26px]/[1.4] font-bold text-plum outline-0 transition-colors duration-200 focus:border-plum focus:bg-white",
              digit ? "bg-rose" : "bg-rose-50",
              error ? "border-danger" : "border-transparent",
            )}
          />
        ))}
      </div>
      <input type="hidden" name={name} value={digits.join("")} />
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-[12.5px]/[1.4] font-medium text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
