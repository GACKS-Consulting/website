import type { CSSProperties, ReactNode } from "react";
import { cx } from "../ui";

// The /design signature: a design-tool selection frame. A blue hairline with
// four square handles and a small size tag, drawn around whatever is "selected".

export function SelectionFrame({
  tag,
  className,
  tagPosition = "bottom",
  style,
  children,
}: {
  tag?: ReactNode;
  className?: string;
  tagPosition?: "top" | "bottom";
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const handle = "absolute size-[7px] rounded-[1px] bg-white ring-1 ring-[#1B46F4]";
  return (
    <span aria-hidden style={style} className={cx("pointer-events-none absolute ring-1 ring-[#1B46F4]", className)}>
      <span className={cx(handle, "-top-[4px] -left-[4px]")} />
      <span className={cx(handle, "-top-[4px] -right-[4px]")} />
      <span className={cx(handle, "-bottom-[4px] -left-[4px]")} />
      <span className={cx(handle, "-right-[4px] -bottom-[4px]")} />
      {tag ? (
        <span
          className={cx(
            "absolute left-1/2 -translate-x-1/2 rounded-[4px] bg-[#1B46F4] px-1.5 py-0.5 font-mono text-[10px] leading-none whitespace-nowrap text-white tabular-nums",
            tagPosition === "bottom" ? "-bottom-7" : "-top-7",
          )}
        >
          {tag}
        </span>
      ) : null}
      {children}
    </span>
  );
}
