type FieldErrorProps = {
  id?: string;
  children: React.ReactNode;
};

/** Inline validation message shown under a field. Paired with the `error` /
 *  `invalid` props on TextField, TextAreaField and SelectField. */
export function FieldError({ id, children }: FieldErrorProps) {
  return (
    <p id={id} className="text-[11px] leading-tight font-medium text-[#b42318]">
      {children}
    </p>
  );
}
