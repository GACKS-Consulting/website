"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bold,
  IndentIncrease,
  Italic,
  List,
  ListOrdered,
  Outdent,
  Redo2,
  Strikethrough,
  Underline,
  Undo2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const ALLOWED_TAGS = new Set([
  "P", "H1", "H2", "H3", "UL", "OL", "LI", "STRONG", "B", "EM", "I", "U", "S",
  "BLOCKQUOTE", "BR", "HR", "PRE", "CODE",
]);

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

export function noteBodyHtml(value: string) {
  const looksRich = /<(?:p|h[1-3]|ul|ol|li|strong|b|em|i|u|s|blockquote|br|hr|pre|code)(?:\s|>|\/)/i.test(value);
  if (!looksRich) return value.split(/\r?\n/).map(line => `<p>${escapeHtml(line) || "<br>"}</p>`).join("");
  if (typeof window === "undefined") return "";
  const document = new DOMParser().parseFromString(value, "text/html");
  for (const element of Array.from(document.body.querySelectorAll("*"))) {
    if (!ALLOWED_TAGS.has(element.tagName)) {
      if (element.tagName === "SCRIPT" || element.tagName === "STYLE") element.remove();
      else element.replaceWith(...Array.from(element.childNodes));
      continue;
    }
    for (const attribute of Array.from(element.attributes)) element.removeAttribute(attribute.name);
  }
  return document.body.innerHTML;
}

const documentStyles = cn(
  "min-h-72 break-words text-[15px] leading-7 text-foreground outline-none",
  "[&_p]:my-2 [&_p:first-child]:mt-0 [&_p:last-child]:mb-0",
  "[&_h1]:mb-3 [&_h1]:mt-8 [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:leading-tight [&_h1:first-child]:mt-0",
  "[&_h2]:mb-2 [&_h2]:mt-7 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:leading-tight [&_h2:first-child]:mt-0",
  "[&_h3]:mb-2 [&_h3]:mt-5 [&_h3]:text-xl [&_h3]:font-semibold",
  "[&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-7 [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-7",
  "[&_li]:my-1 [&_li>p]:my-0 [&_ul_ul]:my-1 [&_ol_ol]:my-1 [&_ul_ol]:my-1 [&_ol_ul]:my-1",
  "[&_blockquote]:my-4 [&_blockquote]:border-l-2 [&_blockquote]:border-primary/60 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-muted-foreground",
  "[&_pre]:my-4 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-muted [&_pre]:p-4 [&_pre]:font-mono [&_pre]:text-sm",
  "[&_code]:rounded [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-sm",
  "[&_hr]:my-7 [&_hr]:border-border",
);

type CommandButtonProps = {
  label: string;
  onRun: () => void;
  children: React.ReactNode;
  disabled?: boolean;
};

function CommandButton({ label, onRun, children, disabled }: CommandButtonProps) {
  return <Tooltip>
    <TooltipTrigger asChild>
      <Button type="button" variant="ghost" size="icon" className="size-8" aria-label={label} disabled={disabled}
        onMouseDown={event => { event.preventDefault(); onRun(); }}>
        {children}
      </Button>
    </TooltipTrigger>
    <TooltipContent>{label}</TooltipContent>
  </Tooltip>;
}

export function RichTextEditor({ value, onChange, disabled = false }: {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  const editorRef = useRef<HTMLDivElement>(null);
  const lastValueRef = useRef(value);
  const [empty, setEmpty] = useState(true);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    if (value === lastValueRef.current && editor.innerHTML) return;
    const next = noteBodyHtml(value);
    if (editor.innerHTML !== next) editor.innerHTML = next;
    lastValueRef.current = value;
    setEmpty(!editor.innerText.trim());
  }, [value]);

  function run(command: string, argument?: string) {
    if (disabled) return;
    editorRef.current?.focus();
    document.execCommand(command, false, argument);
    const editor = editorRef.current;
    if (!editor) return;
    const next = noteBodyHtml(editor.innerHTML);
    lastValueRef.current = next;
    onChange(next);
    setEmpty(!editor.innerText.trim());
  }

  return <div className="overflow-hidden rounded-xl border bg-background shadow-sm focus-within:ring-2 focus-within:ring-ring/50">
    <TooltipProvider delayDuration={300}>
      <div className="flex flex-wrap items-center gap-1 border-b bg-muted/35 px-2 py-1.5" role="toolbar" aria-label="Text formatting">
        <Button type="button" variant="ghost" size="sm" className="h-8 px-2.5 font-semibold" disabled={disabled}
          onMouseDown={event => { event.preventDefault(); run("formatBlock", "h1"); }}>H1</Button>
        <Button type="button" variant="ghost" size="sm" className="h-8 px-2.5 font-semibold" disabled={disabled}
          onMouseDown={event => { event.preventDefault(); run("formatBlock", "h2"); }}>H2</Button>
        <Button type="button" variant="ghost" size="sm" className="h-8 px-2.5" disabled={disabled}
          onMouseDown={event => { event.preventDefault(); run("formatBlock", "p"); }}>Paragraph</Button>
        <Separator orientation="vertical" className="mx-1 h-6" />
        <CommandButton label="Bold" disabled={disabled} onRun={() => run("bold")}><Bold /></CommandButton>
        <CommandButton label="Italic" disabled={disabled} onRun={() => run("italic")}><Italic /></CommandButton>
        <CommandButton label="Underline" disabled={disabled} onRun={() => run("underline")}><Underline /></CommandButton>
        <CommandButton label="Strikethrough" disabled={disabled} onRun={() => run("strikeThrough")}><Strikethrough /></CommandButton>
        <Separator orientation="vertical" className="mx-1 h-6" />
        <CommandButton label="Bullet list" disabled={disabled} onRun={() => run("insertUnorderedList")}><List /></CommandButton>
        <CommandButton label="Numbered list" disabled={disabled} onRun={() => run("insertOrderedList")}><ListOrdered /></CommandButton>
        <CommandButton label="Decrease indent" disabled={disabled} onRun={() => run("outdent")}><Outdent /></CommandButton>
        <CommandButton label="Increase indent" disabled={disabled} onRun={() => run("indent")}><IndentIncrease /></CommandButton>
        <Separator orientation="vertical" className="mx-1 h-6" />
        <CommandButton label="Undo" disabled={disabled} onRun={() => run("undo")}><Undo2 /></CommandButton>
        <CommandButton label="Redo" disabled={disabled} onRun={() => run("redo")}><Redo2 /></CommandButton>
      </div>
    </TooltipProvider>
    <div className="relative">
      {empty && <span className="pointer-events-none absolute left-6 top-5 text-sm text-muted-foreground">Start writing, or choose a heading style…</span>}
      <div ref={editorRef} contentEditable={!disabled} suppressContentEditableWarning role="textbox" aria-multiline="true"
        aria-label="Note content" className={cn(documentStyles, "max-h-[48svh] overflow-y-auto px-6 py-5")}
        onPaste={event => {
          event.preventDefault();
          const rich = event.clipboardData.getData("text/html");
          run("insertHTML", noteBodyHtml(rich || event.clipboardData.getData("text/plain")));
        }}
        onInput={event => {
          const editor = event.currentTarget;
          const next = noteBodyHtml(editor.innerHTML);
          lastValueRef.current = next;
          onChange(next);
          setEmpty(!editor.innerText.trim());
        }} />
    </div>
  </div>;
}

export function RichTextReader({ value, className }: { value: string; className?: string }) {
  const [html, setHtml] = useState("");
  useEffect(() => setHtml(noteBodyHtml(value)), [value]);
  if (!html) return <div className={cn(documentStyles, className)} />;
  return <div className={cn(documentStyles, className)} dangerouslySetInnerHTML={{ __html: html }} />;
}
