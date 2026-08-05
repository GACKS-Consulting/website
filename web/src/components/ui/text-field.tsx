import type { ComponentProps } from "react";
import { FieldError } from "./field-error";

const containerClass =
  "flex w-full flex-col gap-1 rounded-lg border px-3.5 py-2 transition-colors";

const restingClass = "border-[#cfd3d4] focus-within:border-gray-900";
const invalidClass = "border-[#d92d20] focus-within:border-[#d92d20]";

const labelClass = "text-[11px] leading-none text-[#5e6366]";

const controlClass =
  "w-full bg-transparent text-sm text-[#111] outline-none placeholder:text-[#abafb1]";

/** `error` styles the field and renders the message under it.
 *  `invalid` only styles it — for when the caller renders the message itself
 *  (e.g. one message covering a country-code + phone row). */
type ValidationProps = {
  error?: string;
  invalid?: boolean;
};

type TextFieldProps = {
  label: string;
  className?: string;
} & ValidationProps &
  ComponentProps<"input">;

export function TextField({
  label,
  className,
  id,
  error,
  invalid,
  ...props
}: TextFieldProps) {
  const fieldId = id ?? props.name;
  const hasError = Boolean(error) || Boolean(invalid);
  const errorId = error && fieldId ? `${fieldId}-error` : undefined;

  return (
    <div className={`flex w-full flex-col gap-1.5 ${className ?? ""}`}>
      <label
        htmlFor={fieldId}
        className={`${containerClass} ${hasError ? invalidClass : restingClass}`}
      >
        <span className={labelClass}>{label}</span>
        <input
          id={fieldId}
          className={controlClass}
          aria-invalid={hasError || undefined}
          aria-describedby={errorId}
          {...props}
        />
      </label>
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </div>
  );
}

type TextAreaFieldProps = {
  label: string;
  className?: string;
} & ValidationProps &
  ComponentProps<"textarea">;

export function TextAreaField({
  label,
  className,
  id,
  error,
  invalid,
  ...props
}: TextAreaFieldProps) {
  const fieldId = id ?? props.name;
  const hasError = Boolean(error) || Boolean(invalid);
  const errorId = error && fieldId ? `${fieldId}-error` : undefined;

  return (
    <div className={`flex w-full flex-col gap-1.5 ${className ?? ""}`}>
      <label
        htmlFor={fieldId}
        className={`${containerClass} ${hasError ? invalidClass : restingClass}`}
      >
        <span className={labelClass}>{label}</span>
        <textarea
          id={fieldId}
          className={`${controlClass} resize-none`}
          aria-invalid={hasError || undefined}
          aria-describedby={errorId}
          {...props}
        />
      </label>
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </div>
  );
}
