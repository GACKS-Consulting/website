import type { ComponentProps } from "react";
import { FieldError } from "./field-error";

// Native <select> wearing the same shell as TextField, so mixed forms line up.
// Native rather than a custom listbox on purpose: this sits inside a booking
// form where a phone keyboard's wheel picker beats anything we'd rebuild.

const restingClass =
  "border-[#cfd3d4] hover:border-[#aeb4b6] focus-within:border-[#1B46F4] focus-within:shadow-[0_0_0_3px_rgba(27,70,244,0.10)]";

const invalidClass =
  "border-[#d92d20] hover:border-[#d92d20] focus-within:border-[#d92d20] focus-within:shadow-[0_0_0_3px_rgba(217,45,32,0.10)]";

type SelectFieldProps = {
  label: string;
  className?: string;
  options: { value: string; label: string }[];
  error?: string;
  invalid?: boolean;
} & ComponentProps<"select">;

export function SelectField({
  label,
  className,
  options,
  id,
  error,
  invalid,
  ...props
}: SelectFieldProps) {
  const fieldId = id ?? props.name;
  const hasError = Boolean(error) || Boolean(invalid);
  const errorId = error && fieldId ? `${fieldId}-error` : undefined;

  return (
    <div className={`flex w-full flex-col gap-1.5 ${className ?? ""}`}>
      <label
        htmlFor={fieldId}
        className={`relative flex w-full flex-col gap-1 rounded-xl border bg-[#fcfcfc] px-3.5 py-2.5 transition-[border-color,box-shadow] ${
          hasError ? invalidClass : restingClass
        }`}
      >
        <span className="text-[11px] leading-none font-medium text-[#5e6366]">{label}</span>
        <select
          id={fieldId}
          className="w-full appearance-none bg-transparent pr-6 text-sm font-medium text-[#111] outline-none"
          aria-invalid={hasError || undefined}
          aria-describedby={errorId}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className={`pointer-events-none absolute right-3.5 bottom-3.5 size-3.5 ${
            hasError ? "text-[#d92d20]" : "text-[#1B46F4]"
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </label>
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </div>
  );
}
