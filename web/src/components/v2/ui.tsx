import { Link } from "@/i18n/navigation";
import type { ComponentProps, ReactNode } from "react";
import { Reveal } from "./reveal";

// v2 primitives. Colours come only from theme tokens (globals.css), so every
// component here works in dark and light without a dark: variant.
//
// Craft rules (see the unslop pass): weights 400–500, sentence case, no
// uppercase tracked labels, blue used rarely, depth from surface steps and
// hairlines rather than shadows.

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cx("mx-auto w-full max-w-[1200px] px-4 sm:px-6", className)}>
      {children}
    </div>
  );
}

export function Section({
  id,
  className,
  children,
  bordered = true,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
  bordered?: boolean;
}) {
  return (
    <section
      id={id}
      className={cx(
        "relative py-16 sm:py-24 lg:py-32",
        bordered && "border-t border-line",
        className,
      )}
    >
      {children}
    </section>
  );
}

/**
 * The GACKS signature: the small yellow square from the G mark. It marks
 * section labels and anything new or live, and nothing else.
 */
export function Marker({ className }: { className?: string }) {
  return <span aria-hidden className={cx("inline-block size-1.5 shrink-0 rounded-[1.5px] bg-accent", className)} />;
}

/** Small label above a heading. Sentence case, quiet. */
export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cx("flex items-center gap-2 text-sm text-muted", className)}>
      <Marker />
      {children}
    </p>
  );
}

/**
 * Section heading. `title` is the strong first half; `muted` (optional) is
 * the second half in muted colour: the only emphasis device in v2.
 */
export function SectionHeading({
  label,
  title,
  muted,
  intro,
  action,
  className,
  wide,
}: {
  label?: string;
  title: ReactNode;
  muted?: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <Reveal
      className={cx(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={wide ? "max-w-[960px]" : "max-w-[680px]"}>
        {label ? <Label className="mb-4">{label}</Label> : null}
        <h2 className="text-[32px] leading-[1.1] font-medium tracking-[-0.025em] text-balance text-fg sm:text-[44px]">
          {title}
          {muted ? <span className="text-muted"> {muted}</span> : null}
        </h2>
        {intro ? (
          <p className="mt-5 max-w-[560px] text-[17px] leading-[1.6] text-muted">{intro}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </Reveal>
  );
}

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap transition-[background-color,border-color,color,opacity,transform] duration-150 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const buttonVariants = {
  // Brand blue with white text (6.5:1). Used for the main action in a view.
  primary: "bg-brand text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.16)] hover:bg-brand-hover",
  inverse: "bg-fg text-canvas hover:opacity-90",
  // Yellow on brand-blue surfaces, like the logo.
  accent: "bg-accent text-[#16171a] hover:bg-[#fff06b]",
  // Quiet button on brand-blue surfaces.
  onBrand: "bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/15",
  secondary: "bg-surface-2 text-fg shadow-[var(--highlight)] ring-1 ring-line hover:bg-surface-2/70",
  ghost: "text-muted hover:text-fg",
  // WhatsApp green with a white icon and label.
  whatsapp: "bg-[#128C7E] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.16)] hover:bg-[#0F7A6E]",
} as const;

const buttonSizes = {
  sm: "h-8 px-3 text-[13px]",
  md: "h-10 px-4 text-sm",
  lg: "h-11 px-5 text-[15px]",
} as const;

export type ButtonVariant = keyof typeof buttonVariants;
export type ButtonSize = keyof typeof buttonSizes;

export function buttonClass(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
) {
  return cx(buttonBase, buttonVariants[variant], buttonSizes[size], className);
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: ButtonVariant; size?: ButtonSize }) {
  return <Link className={buttonClass(variant, size, className)} {...props} />;
}

/** Plain text link with a trailing arrow. */
export function ArrowLink({
  className,
  children,
  external,
  ...props
}: ComponentProps<typeof Link> & { external?: boolean }) {
  return (
    <Link
      className={cx(
        "inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors duration-150 hover:text-muted",
        className,
      )}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
      <span aria-hidden className="text-muted">
        {external ? "↗" : "→"}
      </span>
    </Link>
  );
}

/** Quiet meta text, like tags and audiences. Not a pill. */
export function Tag({
  children,
  marker = false,
  className,
}: {
  children: ReactNode;
  /** Prefix with the yellow signature marker (new / live things only). */
  marker?: boolean;
  className?: string;
}) {
  return (
    <span className={cx("inline-flex items-center gap-1.5 text-[13px] whitespace-nowrap text-faint", className)}>
      {marker ? <Marker /> : null}
      {children}
    </span>
  );
}

/** Project tags as small chips with icons. */
export { TagChips as TagLine } from "./tag-chips";

/** Browser chrome around a desktop screenshot or mock. */
export function BrowserFrame({
  url,
  children,
  className,
}: {
  url?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "overflow-hidden rounded-xl bg-surface ring-1 ring-line-strong shadow-[0_16px_40px_-24px_rgb(0_0_0/0.18)] dark:shadow-none",
        className,
      )}
    >
      <div className="flex h-8 items-center gap-2 border-b border-line px-3">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </span>
        {url ? (
          <span className="mx-auto truncate font-mono text-[11px] text-faint">{url}</span>
        ) : null}
      </div>
      {children}
    </div>
  );
}

/** Rounded phone outline for coded mobile screens. */
export function PhoneFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "overflow-hidden rounded-[28px] border-[5px] border-surface-2 bg-canvas ring-1 ring-line-strong",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function PlaceholderMark({ children = "Draft" }: { children?: ReactNode }) {
  return (
    <span className="ml-2 inline-flex rounded-[4px] border border-dashed border-accent/50 px-1.5 align-middle font-mono text-[11px] text-accent">
      {children}
    </span>
  );
}

/**
 * The GACKS logo: the blue tile with the yellow G, plus the name. The name is
 * white on dark and ink on light, so it stays legible in both themes.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-2.5 text-fg", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny first-party SVG */}
      <img src="/GACKS%20Logo.svg" alt="" width={28} height={28} className="size-7" />
      <span className="text-[22px] leading-none font-semibold tracking-[-0.03em]">GACKS</span>
    </span>
  );
}
