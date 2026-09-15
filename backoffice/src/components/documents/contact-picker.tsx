"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Search, UserRound } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
  const [error, setError] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    setLoading(true);
    setError("");
    const timer = setTimeout(() => {
      searchContacts(query, controller.signal)
        .then((contacts) => { if (!controller.signal.aborted) setResults(contacts); })
        .catch((error) => {
          if (!controller.signal.aborted) {
            setResults([]);
            setError(error instanceof Error ? error.message : "Could not load contacts. Try searching again.");
          }
        })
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
        <Button
          type="button"
          variant="outline"
          disabled={disabled}
          onClick={() => {
            setQuery("");
            setOpen(true);
          }}
          className="h-auto w-full justify-between gap-2 px-3 py-2 text-left"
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
        </Button>
      ) : (
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            aria-label="Search leads and clients"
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
            ) : error ? (
              <p role="alert" className="px-2 py-3 text-sm text-destructive">{error}</p>
            ) : results.length ? (
              results.map((contact) => (
                <Button
                  key={contact.id}
                  type="button"
                  variant="ghost"
                  onClick={() => {
                    onChange(contact);
                    setOpen(false);
                  }}
                  className="h-auto w-full justify-start gap-2 rounded-sm px-2 py-1.5 text-left"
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
                </Button>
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
