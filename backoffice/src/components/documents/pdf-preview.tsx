"use client";
import { useEffect, useRef, useState } from "react";

export function PdfPreview({ blob, title }: { blob: Blob | null; title: string }) {
  const [urls, setUrls] = useState<[string, string]>(["", ""]);
  const [active, setActive] = useState<0 | 1>(0);
  const urlsRef = useRef(urls);
  urlsRef.current = urls;

  useEffect(() => {
    if (!blob) return;
    let cancelled = false;
    const nextSlot: 0 | 1 = active === 0 ? 1 : 0;
    const url = URL.createObjectURL(blob);
    const frame = document.getElementById(
      `pdf-preview-frame-${nextSlot}`,
    ) as HTMLIFrameElement | null;
    if (!frame) {
      URL.revokeObjectURL(url);
      return;
    }
    const onLoad = () => {
      if (cancelled) return;
      setUrls((current) => {
        const previous = current[nextSlot];
        const next: [string, string] = [...current] as [string, string];
        next[nextSlot] = url;
        if (previous) URL.revokeObjectURL(previous);
        return next;
      });
      setActive(nextSlot);
      frame.removeEventListener("load", onLoad);
    };
    frame.addEventListener("load", onLoad);
    frame.src = url;
    return () => {
      cancelled = true;
      frame.removeEventListener("load", onLoad);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blob]);

  useEffect(() => {
    return () => {
      urlsRef.current.forEach((url) => url && URL.revokeObjectURL(url));
    };
  }, []);

  return (
    <div className="relative aspect-[210/297] w-full overflow-hidden rounded-lg border bg-muted">
      {!blob && (
        <div className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
          Add line items to preview the PDF
        </div>
      )}
      {[0, 1].map((slot) => (
        <iframe
          key={slot}
          id={`pdf-preview-frame-${slot}`}
          title={`${title} preview ${slot}`}
          className="absolute inset-0 h-full w-full border-0 transition-opacity duration-200"
          style={{
            opacity: active === slot && urls[slot] ? 1 : 0,
            zIndex: active === slot ? 1 : 0,
          }}
        />
      ))}
    </div>
  );
}
