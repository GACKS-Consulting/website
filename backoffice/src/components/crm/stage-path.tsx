"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { Check, Loader2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { stages } from "@/lib/crm";

const ARROW = 16; // px depth of the chevron notch/point
const RADIUS = 8; // px corner rounding applied to every vertex
const GAP = 3; // px of white space between adjacent chevrons

type Point = [number, number];

function dist(a: Point, b: Point) {
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
}
function pointToward(from: Point, to: Point, distance: number): Point {
  const length = dist(from, to) || 1;
  const t = distance / length;
  return [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t];
}
// Rounds every vertex of a closed polygon by pulling back `radius` px along each
// adjacent edge and joining the two points with a quadratic curve whose control
// point is the original sharp vertex.
function roundedPolygonPath(points: Point[], radius: number) {
  const n = points.length;
  const parts: string[] = [];
  for (let i = 0; i < n; i++) {
    const prev = points[(i - 1 + n) % n];
    const curr = points[i];
    const next = points[(i + 1) % n];
    const r = Math.min(radius, dist(curr, prev) / 2, dist(curr, next) / 2);
    const start = pointToward(curr, prev, r);
    const end = pointToward(curr, next, r);
    parts.push(`${i === 0 ? "M" : "L"} ${start[0]} ${start[1]}`);
    parts.push(`Q ${curr[0]} ${curr[1]} ${end[0]} ${end[1]}`);
  }
  return `${parts.join(" ")} Z`;
}
function segmentPoints(
  width: number,
  height: number,
  isFirst: boolean,
  isLast: boolean,
): Point[] {
  const half = height / 2;
  if (isLast) {
    return [
      [0, 0],
      [width, 0],
      [width, height],
      [0, height],
      [ARROW, half],
    ];
  }
  if (isFirst) {
    return [
      [0, 0],
      [width - ARROW, 0],
      [width, half],
      [width - ARROW, height],
      [0, height],
    ];
  }
  return [
    [0, 0],
    [width - ARROW, 0],
    [width, half],
    [width - ARROW, height],
    [0, height],
    [ARROW, half],
  ];
}
// Straight-edged fallback until the first measurement lands, so there is never
// an unclipped flash of a plain rectangle.
function straightClipPath(isFirst: boolean, isLast: boolean) {
  return isLast
    ? `polygon(0 0, 100% 0, 100% 100%, 0 100%, ${ARROW}px 50%)`
    : isFirst
      ? `polygon(0 0, calc(100% - ${ARROW}px) 0, 100% 50%, calc(100% - ${ARROW}px) 100%, 0 100%)`
      : `polygon(0 0, calc(100% - ${ARROW}px) 0, 100% 50%, calc(100% - ${ARROW}px) 100%, 0 100%, ${ARROW}px 50%)`;
}

/**
 * Connected chevrons showing how far a lead has travelled, each one clickable
 * to set the stage. "Failed" sits at the end of the path but is never offered
 * as the next step — losing a lead is a decision, not progress.
 */
export function StagePath({
  stage,
  busy,
  disabled,
  onSelect,
}: {
  stage: string;
  busy?: boolean;
  disabled?: boolean;
  onSelect: (stage: string) => void;
}) {
  const currentIndex = stages.findIndex((item) => item.value === stage);
  const nextStage = stages[currentIndex + 1];
  const next =
    currentIndex >= 0 && nextStage && nextStage.value !== "lost"
      ? nextStage
      : undefined;
  const lost = stage === "lost";

  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [sizes, setSizes] = useState<Array<{ width: number; height: number }>>([]);

  useLayoutEffect(() => {
    const elements = buttonRefs.current.filter(
      (el): el is HTMLButtonElement => el != null,
    );
    if (!elements.length) return;
    const measure = () =>
      setSizes(
        elements.map((el) => ({ width: el.offsetWidth, height: el.offsetHeight })),
      );
    measure();
    const observer = new ResizeObserver(measure);
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex min-w-0 flex-1" style={{ gap: GAP }}>
        {stages.map((item, index) => {
          const isFirst = index === 0;
          const isLast = index === stages.length - 1;
          const isLostStep = item.value === "lost";
          // A failed lead shows only the failure, not a trail of completed work.
          const state =
            index === currentIndex
              ? "current"
              : !lost && index < currentIndex
                ? "done"
                : "todo";
          const size = sizes[index];
          const clipPath =
            size && size.width > 0
              ? `path('${roundedPolygonPath(
                  segmentPoints(size.width, size.height, isFirst, isLast),
                  RADIUS,
                )}')`
              : straightClipPath(isFirst, isLast);

          return (
            <button
              key={item.value}
              ref={(el) => {
                buttonRefs.current[index] = el;
              }}
              type="button"
              disabled={disabled || busy}
              aria-current={state === "current" ? "step" : undefined}
              aria-label={`Set stage to ${item.label}`}
              onClick={() => onSelect(item.value)}
              style={{ clipPath, paddingLeft: isFirst ? 16 : 16 + ARROW }}
              className={cn(
                "relative flex h-10 flex-1 items-center justify-center truncate px-4 text-xs font-medium transition-colors sm:text-sm",
                !disabled && !busy && "cursor-pointer",
                state === "done" && "bg-primary/15 text-primary hover:bg-primary/25",
                state === "current" &&
                  (isLostStep
                    ? "bg-destructive text-destructive-foreground"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"),
                state === "todo" &&
                  "bg-muted text-muted-foreground hover:bg-muted-foreground/15",
                (disabled || busy) && "cursor-default",
              )}
            >
              <span className="flex items-center gap-1.5 truncate">
                {state === "done" && <Check className="size-3.5 shrink-0" />}
                {state === "current" && isLostStep && (
                  <XCircle className="size-3.5 shrink-0" />
                )}
                <span className="truncate">{item.label}</span>
              </span>
            </button>
          );
        })}
      </div>

      {!disabled && next && (
        <Button
          size="sm"
          className="shrink-0 rounded-full"
          disabled={busy}
          onClick={() => onSelect(next.value)}
        >
          {busy ? <Loader2 className="animate-spin" /> : <Check />}
          Mark as {next.label}
        </Button>
      )}
    </div>
  );
}
