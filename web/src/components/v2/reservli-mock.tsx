import { cx } from "./ui";

// Reservli isn't public yet, so this is a coded concept of the customer
// booking flow (service → time → confirm), not a product screenshot.
// TODO: replace with real Reservli screens and logo (plan §10).

export function ReservliMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cx(
        "grid place-items-center rounded-lg bg-surface-2 text-[15px] font-medium text-fg ring-1 ring-line-strong",
        className,
      )}
    >
      R
    </span>
  );
}

const services = [
  ["Haircut & beard", "45 min", "Rs 600"],
  ["Skin fade", "40 min", "Rs 500"],
  ["Colour & style", "90 min", "Rs 1,800"],
];

const slots = ["09:30", "10:15", "11:00", "13:30", "14:15", "16:00"];

export function ReservliPhone({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cx("bg-canvas px-4 pt-4 pb-5 text-left text-fg select-none", className)}>
      <div className="flex items-center justify-between font-mono text-[11px] text-faint">
        <span>9:41</span>
        <span>Book online</span>
      </div>
      <div className="mt-5 flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-full bg-surface-2 text-xs font-medium ring-1 ring-line">SK</span>
        <div>
          <p className="text-sm font-medium">Studio Kaya</p>
          <p className="text-xs text-faint">Barber and salon, Rose Hill</p>
        </div>
      </div>

      <p className="mt-6 text-xs text-muted">Choose a service</p>
      <div className="mt-2 grid gap-1.5">
        {services.map(([name, time, price], i) => (
          <div
            key={name}
            className={cx(
              "flex h-12 items-center justify-between rounded-[10px] px-3",
              i === 0 ? "bg-surface-2 ring-1 ring-brand" : "ring-1 ring-line",
            )}
          >
            <div>
              <p className="text-[13px]">{name}</p>
              <p className="text-[11px] text-faint">{time}</p>
            </div>
            <span className="text-xs tabular-nums">{price}</span>
          </div>
        ))}
      </div>

      <p className="mt-5 text-xs text-muted">Saturday 14 November</p>
      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {slots.map((slot, i) => (
          <span
            key={slot}
            className={cx(
              "rounded-md py-2 text-center font-mono text-xs",
              i === 1 ? "bg-fg text-canvas" : i === 3 ? "text-faint line-through ring-1 ring-line" : "ring-1 ring-line",
            )}
          >
            {slot}
          </span>
        ))}
      </div>

      <div className="mt-5 flex h-10 items-center justify-center rounded-[10px] bg-brand text-[13px] font-medium text-white">
        Book 10:15 · Rs 600
      </div>
    </div>
  );
}
