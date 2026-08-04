import type { ComponentProps } from "react";

// Native <select> wearing the same shell as TextField, so mixed forms line up.
// Native rather than a custom listbox on purpose: this sits inside a booking
// form where a phone keyboard's wheel picker beats anything we'd rebuild.

type SelectFieldProps = {
  label: string;
  className?: string;
  options: { value: string; label: string }[];
} & ComponentProps<"select">;

export function SelectField({
  label,
  className,
  options,
  id,
  ...props
}: SelectFieldProps) {
  const fieldId = id ?? props.name;

  return (
    <label
      htmlFor={fieldId}
      className={`relative flex w-full flex-col gap-1 rounded-lg border border-[#cfd3d4] px-3.5 py-2 transition-colors focus-within:border-gray-900 ${className ?? ""}`}
    >
      <span className="text-[11px] leading-none text-[#5e6366]">{label}</span>
      <select
        id={fieldId}
        className="w-full appearance-none bg-transparent pr-6 text-sm text-[#111] outline-none"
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
        className="pointer-events-none absolute right-3.5 bottom-3 size-3.5 text-[#5e6366]"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </label>
  );
}
