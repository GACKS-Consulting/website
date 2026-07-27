import type { ComponentProps } from "react";

const containerClass =
  "flex w-full flex-col gap-1 rounded-lg border border-[#cfd3d4] px-3.5 py-2 transition-colors focus-within:border-gray-900";

const labelClass = "text-[11px] leading-none text-[#5e6366]";

const controlClass =
  "w-full bg-transparent text-sm text-[#111] outline-none placeholder:text-[#abafb1]";

type TextFieldProps = {
  label: string;
  className?: string;
} & ComponentProps<"input">;

export function TextField({ label, className, id, ...props }: TextFieldProps) {
  const fieldId = id ?? props.name;

  return (
    <label htmlFor={fieldId} className={`${containerClass} ${className ?? ""}`}>
      <span className={labelClass}>{label}</span>
      <input id={fieldId} className={controlClass} {...props} />
    </label>
  );
}

type TextAreaFieldProps = {
  label: string;
  className?: string;
} & ComponentProps<"textarea">;

export function TextAreaField({
  label,
  className,
  id,
  ...props
}: TextAreaFieldProps) {
  const fieldId = id ?? props.name;

  return (
    <label htmlFor={fieldId} className={`${containerClass} ${className ?? ""}`}>
      <span className={labelClass}>{label}</span>
      <textarea id={fieldId} className={`${controlClass} resize-none`} {...props} />
    </label>
  );
}
