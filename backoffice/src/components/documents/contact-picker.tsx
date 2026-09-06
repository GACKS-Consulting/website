"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Search, UserRound } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { searchContacts, type ContactOption } from "@/lib/documents";

export type BillToContact = {
  id: string;
  name: string;
  company: string;
  phone: string;
  email: string;
};

export function ContactPicker({
  value,
  onChange,
  disabled,
}: {
  value: BillToContact | null;
  onChange: (contact: ContactOption) => void;
  disabled?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [results, setResults] = useState<ContactOption[]>([]);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    setLoading(true);
    const timer = setTimeout(() => {
      searchContacts(query, controller.signal)
        .then(setResults)
        .catch(() => {})
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false);
        });
    }, 200);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, open]);

  useEffect(() => {
    function onClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {value && !open ? (
        <button
          type="button"
          disabled={disabled}
          onClick={() => {
            setQuery("");
            setOpen(true);
          }}
          className="flex w-full items-center justify-between gap-2 rounded-md border border-input bg-transparent px-3 py-2 text-left text-sm shadow-sm disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span className="min-w-0">
            <span className="block truncate font-medium">{value.name}</span>
            {value.company && (
              <span className="block truncate text-xs text-muted-foreground">
                {value.company}
              </span>
            )}
          </span>
          <Badge variant="outline" className="shrink-0">
            Change
          </Badge>
        </button>
      ) : (
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Search leads and clients…"
            value={query}
            disabled={disabled}
            onFocus={() => setOpen(true)}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      )}
      {open && (
        <div className="absolute z-20 mt-1 w-full overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md">
          <div className="max-h-64 overflow-y-auto p-1">
            {loading ? (
              <p className="px-2 py-3 text-center text-xs text-muted-foreground">
                Searching…
              </p>
            ) : results.length ? (
              results.map((contact) => (
                <button
                  key={contact.id}
                  type="button"
                  onClick={() => {
                    onChange(contact);
                    setOpen(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent hover:text-accent-foreground"
                >
                  <UserRound className="size-3.5 shrink-0 text-muted-foreground" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate">{contact.name}</span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {[contact.company, contact.phone, contact.email]
                        .filter(Boolean)
                        .join(" · ") || contact.kind}
                    </span>
                  </span>
                  {value?.id === contact.id && (
                    <Check className="size-3.5 shrink-0 text-primary" />
                  )}
                </button>
              ))
            ) : (
              <p className="px-2 py-3 text-center text-xs text-muted-foreground">
                No leads or clients match “{query}”.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
