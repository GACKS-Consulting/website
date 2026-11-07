"use client";

import { useSyncExternalStore } from "react";

// "It's 14:32 in Port Louis": the team's local time, ticking once a minute.
// Renders nothing on the server so the static HTML never shows a stale time.

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
}

const format = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Indian/Mauritius",
});

export function LocalTime({ className }: { className?: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () => format.format(new Date()),
    () => "",
  );
  if (!time) return <span className={className} aria-hidden />;
  return (
    <span className={className}>
      It&apos;s <span className="font-mono text-fg tabular-nums">{time}</span> in Port Louis
    </span>
  );
}
