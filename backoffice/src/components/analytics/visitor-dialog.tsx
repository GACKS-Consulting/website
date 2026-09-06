"use client";
import { AlertCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { NoActivity } from "./report-panels";
import { duration, type Row } from "@/lib/analytics";
export function VisitorDialog({
  selected,
  onClose,
  onReturnFocus,
  journey,
  error,
}: {
  selected: string;
  onClose: () => void;
  onReturnFocus: () => void;
  journey: Row[] | null;
  error: string;
}) {
  return (
    <Dialog
      open={Boolean(selected)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-w-[calc(100%_-_2rem)] sm:max-w-xl" onCloseAutoFocus={(event) => { event.preventDefault(); onReturnFocus(); }}>
        <DialogHeader>
          <DialogTitle>Visitor journey · {selected.slice(0, 8)}</DialogTitle>
          <DialogDescription>
            Latest 500 events · newest first
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-[min(60vh,36rem)] pr-4">
          {error ? (
            <Alert variant="destructive">
              <AlertCircle />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : journey === null ? (
            <div
              role="status"
              aria-label="Loading visitor journey"
              className="space-y-4"
            >
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-20 w-full" />
              ))}
            </div>
          ) : journey.length === 0 ? (
            <NoActivity title="No events found" />
          ) : (
            journey.map((event, index) => (
              <div key={index}>
                <article className="space-y-2 py-4">
                  <Badge variant="secondary" className="capitalize">
                    {String(event.kind).replaceAll("_", " ")}
                  </Badge>
                  <p className="break-words text-sm">
                    {event.label || event.path}
                    {event.kind === "engagement"
                      ? ` · ${duration(Number(event.seconds))}`
                      : ""}
                  </p>
                  <p className="break-all text-xs text-muted-foreground">
                    {event.path} · {new Date(event.at).toLocaleString()}
                  </p>
                </article>
                {index < journey.length - 1 && <Separator />}
              </div>
            ))
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
