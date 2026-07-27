"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { countries, type Country } from "@/lib/countries";
import { easeOut } from "@/lib/motion";

const DEFAULT_ISO = "mu";

type CountryCodeSelectProps = {
  /** Hidden input name so the selected dial code is submitted with the form. */
  name?: string;
};

export function CountryCodeSelect({
  name = "countryCode",
}: CountryCodeSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Country>(
    () => countries.find((c) => c.iso2 === DEFAULT_ISO) ?? countries[0],
  );
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return countries;
    return countries.filter(
      (c) => c.name.toLowerCase().includes(q) || c.dial.includes(q),
    );
  }, [query]);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={rootRef} className="relative">
        <input type="hidden" name={name} value={selected.dial} />

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={`Country code: ${selected.name} ${selected.dial}`}
          className="flex h-full items-center gap-2 rounded-lg border border-[#cfd3d4] px-3.5 py-2 transition-colors duration-150 ease-out hover:border-[#abafb1] focus:border-gray-900 focus:outline-none"
        >
          <Flag country={selected} />
          <span className="text-sm text-[#5e6366]">{selected.dial}</span>
          <ChevronDownIcon open={open} />
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -4 }}
              transition={{ duration: 0.18, ease: easeOut }}
              style={{ transformOrigin: "top left" }}
              role="listbox"
              className="absolute top-[calc(100%+6px)] left-0 z-50 w-64 overflow-hidden rounded-lg border border-[#dde2e5] bg-white shadow-[0px_8px_24px_rgba(0,0,0,0.10)]"
            >
              <div className="border-b border-[#eef1f2] p-2">
                <input
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search country"
                  className="w-full rounded-md bg-[#f6f7f8] px-3 py-2 text-sm text-[#111] outline-none placeholder:text-[#abafb1]"
                />
              </div>

              <ul className="max-h-56 overflow-y-auto py-1">
                {filtered.map((country) => (
                  <li key={country.iso2}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelected(country);
                        setOpen(false);
                        setQuery("");
                      }}
                      className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm transition-colors duration-150 ease-out hover:bg-[#f6f7f8]"
                    >
                      <Flag country={country} />
                      <span className="flex-1 truncate text-[#111]">
                        {country.name}
                      </span>
                      <span className="text-[#abafb1]">{country.dial}</span>
                    </button>
                  </li>
                ))}
                {filtered.length === 0 && (
                  <li className="px-3 py-6 text-center text-sm text-[#abafb1]">
                    No matches
                  </li>
                )}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

function Flag({ country }: { country: Country }) {
  return (
    // Free, keyless flag CDN — no next/image config needed.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/24x18/${country.iso2}.png`}
      srcSet={`https://flagcdn.com/48x36/${country.iso2}.png 2x`}
      width={24}
      height={18}
      alt=""
      loading="lazy"
      className="h-[18px] w-[24px] shrink-0 rounded-[2px] object-cover"
    />
  );
}

function ChevronDownIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-3.5 w-3.5 text-[#5e6366] transition-transform duration-200 ease-out ${
        open ? "rotate-180" : ""
      }`}
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
