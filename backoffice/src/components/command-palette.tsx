"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BarChart3,
  Briefcase,
  CornerDownLeft,
  FileText,
  FolderKanban,
  LayoutDashboard,
  ListChecks,
  Loader2,
  PiggyBank,
  Receipt,
  Scale,
  Search,
  UserCheck,
  UserRoundPlus,
  Users,
  WalletCards,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { crmAPI, type CRMRecord } from "@/lib/crm";
import { taskAPI, recordHref, type Task } from "@/lib/tasks";
import { listProjects } from "@/lib/projects";
import {
  invoiceAPI,
  quotationAPI,
  type InvoiceList,
  type QuotationList,
} from "@/lib/documents";

type Icon = typeof Search;
type Item = {
  id: string;
  label: string;
  hint?: string;
  icon: Icon;
  href: string;
  group: string;
};

const modules: Item[] = [
  { id: "m-overview", label: "Overview", icon: LayoutDashboard, href: "/dashboard", group: "Go to" },
  { id: "m-projects", label: "Projects", icon: FolderKanban, href: "/dashboard/projects", group: "Go to" },
  { id: "m-tasks", label: "Tasks", icon: ListChecks, href: "/dashboard/tasks", group: "Go to" },
  { id: "m-leads", label: "Leads", icon: UserRoundPlus, href: "/dashboard/crm/leads", group: "Go to" },
  { id: "m-clients", label: "Clients", icon: UserCheck, href: "/dashboard/crm/clients", group: "Go to" },
  { id: "m-quotations", label: "Quotations", icon: FileText, href: "/dashboard/quotations", group: "Go to" },
  { id: "m-invoices", label: "Invoices", icon: Receipt, href: "/dashboard/invoices", group: "Go to" },
  { id: "m-payments", label: "Payments", icon: WalletCards, href: "/dashboard/payments", group: "Go to" },
  { id: "m-finance", label: "Money in & out", icon: Scale, href: "/dashboard/finance", group: "Go to" },
  { id: "m-budgets", label: "Budget pots", icon: PiggyBank, href: "/dashboard/finance/budgets", group: "Go to" },
  { id: "m-analytics", label: "Analytics", icon: BarChart3, href: "/dashboard/analytics", group: "Go to" },
  { id: "m-users", label: "Users", icon: Users, href: "/dashboard/users", group: "Go to" },
];

const actions: Item[] = [
  { id: "a-project", label: "New project", icon: FolderKanban, href: "/dashboard/projects", group: "Create" },
  { id: "a-quotation", label: "New quotation", icon: FileText, href: "/dashboard/quotations/new", group: "Create" },
  { id: "a-invoice", label: "New invoice", icon: Receipt, href: "/dashboard/invoices/new", group: "Create" },
];

/** Typing "/client acme" searches only clients. */
const commands = [
  { key: "client", label: "Search clients", icon: UserCheck },
  { key: "lead", label: "Search leads", icon: UserRoundPlus },
  { key: "project", label: "Search projects", icon: FolderKanban },
  { key: "invoice", label: "Search invoices", icon: Receipt },
  { key: "quotation", label: "Search quotations", icon: FileText },
  { key: "task", label: "Search tasks", icon: ListChecks },
] as const;
type CommandKey = (typeof commands)[number]["key"];

function parse(query: string) {
  const match = /^\/(\w*)\s*(.*)$/.exec(query);
  if (!match) return { command: "" as CommandKey | "", term: query.trim(), partial: "" };
  const [, word, rest] = match;
  const command = commands.find((c) => c.key === word)?.key;
  if (!command) return { command: "" as const, term: "", partial: word };
  return { command, term: rest.trim(), partial: "" };
}

async function search(
  command: CommandKey,
  term: string,
  signal: AbortSignal,
): Promise<Item[]> {
  if (command === "client" || command === "lead") {
    const params = new URLSearchParams({ q: term, page: "1", due: "false", kind: command });
    const result = await crmAPI<{ records: CRMRecord[] }>(`?${params}`, undefined, signal);
    return result.records.slice(0, 8).map((record) => ({
      id: record.id,
      label: record.name,
      hint: record.company || record.email,
      icon: command === "client" ? UserCheck : UserRoundPlus,
      href: recordHref(record.kind, record.id),
      group: command === "client" ? "Clients" : "Leads",
    }));
  }
  if (command === "project") {
    const result = await listProjects({ q: term, page: 1 }, signal);
    return result.projects.slice(0, 8).map((project) => ({
      id: project.id,
      label: project.name,
      hint: `${project.record_name || "Internal"} · ${project.percent_done}% done`,
      icon: FolderKanban,
      href: `/dashboard/projects/${project.id}`,
      group: "Projects",
    }));
  }
  if (command === "invoice") {
    const params = new URLSearchParams({ q: term, page: "1", due: "false" });
    const result = await invoiceAPI<InvoiceList>(`?${params}`, undefined, signal);
    return result.records.slice(0, 8).map((record) => ({
      id: record.id,
      label: record.invoice_no,
      hint: record.record_name,
      icon: Receipt,
      href: `/dashboard/invoices/${record.id}`,
      group: "Invoices",
    }));
  }
  if (command === "quotation") {
    const params = new URLSearchParams({ q: term, page: "1", due: "false" });
    const result = await quotationAPI<QuotationList>(`?${params}`, undefined, signal);
    return result.records.slice(0, 8).map((record) => ({
      id: record.id,
      label: record.quotation_no,
      hint: record.record_name,
      icon: FileText,
      href: `/dashboard/quotations/${record.id}`,
      group: "Quotations",
    }));
  }
  const params = new URLSearchParams({ q: term, page: "1" });
  const result = await taskAPI<{ tasks: Task[] }>(`tasks?${params}`, undefined, signal);
  return result.tasks.slice(0, 8).map((task) => ({
    id: task.id,
    label: task.title,
    hint: task.project_name || task.record_name || "General task",
    icon: ListChecks,
    href: `/dashboard/tasks?task=${task.id}`,
    group: "Tasks",
  }));
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setResults([]);
      setActive(0);
    }
  }, [open]);

  const { command, term, partial } = useMemo(() => parse(query), [query]);

  useEffect(() => {
    if (!open || !command) {
      setResults([]);
      setLoading(false);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    const timer = setTimeout(() => {
      search(command, term, controller.signal)
        .then((items) => {
          setResults(items);
          setActive(0);
        })
        .catch(() => {
          if (!controller.signal.aborted) setResults([]);
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false);
        });
    }, 180);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [open, command, term]);

  // Without a command, filter the static module and action lists.
  const items = useMemo(() => {
    if (command) return results;
    const needle = query.trim().toLowerCase();
    if (partial) {
      return commands
        .filter((c) => c.key.startsWith(partial))
        .map((c) => ({
          id: `c-${c.key}`,
          label: `/${c.key}`,
          hint: c.label,
          icon: c.icon as Icon,
          href: "",
          group: "Commands",
        }));
    }
    const all = [...modules, ...actions];
    if (!needle) return all;
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(needle) ||
        item.group.toLowerCase().includes(needle),
    );
  }, [command, results, query, partial]);

  const choose = useCallback(
    (item: Item) => {
      if (!item.href) {
        // A command suggestion: complete it rather than navigating.
        setQuery(`${item.label} `);
        return;
      }
      setOpen(false);
      router.push(item.href);
    },
    [router],
  );

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowDown" || (event.key === "n" && event.ctrlKey)) {
      event.preventDefault();
      setActive((value) => (items.length ? (value + 1) % items.length : 0));
    } else if (event.key === "ArrowUp" || (event.key === "p" && event.ctrlKey)) {
      event.preventDefault();
      setActive((value) => (items.length ? (value - 1 + items.length) % items.length : 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const item = items[active];
      if (item) choose(item);
    }
  }

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>('[data-active="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [active, items]);

  let lastGroup = "";

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="top-[12%] max-h-[70svh] translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-xl"
        onKeyDown={onKeyDown}
      >
        <DialogTitle className="sr-only">Quick switcher</DialogTitle>
        <div className="flex items-center gap-3 border-b px-4">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Jump to a module, or type / for commands…"
            aria-label="Quick switcher"
            className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          {loading && <Loader2 className="size-4 shrink-0 animate-spin text-muted-foreground" />}
        </div>

        <div ref={listRef} className="max-h-[50svh] overflow-y-auto p-2">
          {!items.length ? (
            <p className="px-3 py-8 text-center text-sm text-muted-foreground">
              {command
                ? loading
                  ? "Searching…"
                  : `No ${command}s match “${term}”.`
                : "Nothing matches."}
            </p>
          ) : (
            items.map((item, index) => {
              const header = item.group !== lastGroup ? item.group : "";
              lastGroup = item.group;
              const Icon = item.icon;
              return (
                <div key={item.id}>
                  {header && (
                    <p className="px-3 pb-1 pt-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                      {header}
                    </p>
                  )}
                  <button
                    type="button"
                    data-active={index === active}
                    onMouseEnter={() => setActive(index)}
                    onClick={() => choose(item)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                      index === active ? "bg-accent text-accent-foreground" : ""
                    }`}
                  >
                    <Icon className="size-4 shrink-0 text-muted-foreground" />
                    <span className="min-w-0 flex-1 truncate">{item.label}</span>
                    {item.hint && (
                      <span className="max-w-56 truncate text-xs text-muted-foreground">
                        {item.hint}
                      </span>
                    )}
                    {index === active && (
                      <CornerDownLeft className="size-3.5 shrink-0 text-muted-foreground" />
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t px-4 py-2 text-[11px] text-muted-foreground">
          <Badge variant="outline" className="font-mono">↑↓</Badge>
          <span>navigate</span>
          <Badge variant="outline" className="font-mono">↵</Badge>
          <span>open</span>
          <Badge variant="outline" className="font-mono">esc</Badge>
          <span>close</span>
          <span className="ml-auto flex items-center gap-1">
            <Briefcase className="size-3" />
            {commands.map((c) => `/${c.key}`).join("  ")}
          </span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
