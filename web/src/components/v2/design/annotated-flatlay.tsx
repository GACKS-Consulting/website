"use client";

import Image from "next/image";
import { useState } from "react";
import { cx } from "../ui";
import { SelectionFrame } from "./selection-frame";

// The Piko identity kit as a flat lay, read like a design review: pick a part
// of the kit and the selection frame jumps to it on the photo.
// Regions are percentages of the 2880 × 1512 image.

const parts = [
  {
    id: "logo",
    title: "Logo & wordmark",
    body: "Sketched, constructed on a grid and tested at every size, down to a favicon.",
    box: { left: "6.2%", top: "2.4%", width: "38.4%", height: "58.6%" },
  },
  {
    id: "colour",
    title: "Brand colours",
    body: "A small palette with exact values for screen and print, so it matches everywhere.",
    box: { left: "62.9%", top: "3.5%", width: "31.5%", height: "34.9%" },
  },
  {
    id: "type",
    tagTop: true,
    title: "Typography system",
    body: "One typeface family, with sizes and weights set for headlines, body and small print.",
    box: { left: "10.7%", top: "64.3%", width: "33.7%", height: "32.2%" },
  },
  {
    id: "guidelines",
    tagTop: true,
    title: "Brand guidelines",
    body: "The rules in one booklet, so anyone making something for you gets it right.",
    box: { left: "63.1%", top: "54.8%", width: "30.7%", height: "41.7%" },
  },
];

export function AnnotatedFlatlay() {
  const [active, setActive] = useState(0);
  const part = parts[active];

  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10">
      <div className="relative self-start overflow-hidden rounded-[16px] ring-1 ring-line">
        <Image
          src="/design/brand-identity-flatlay.png"
          alt="The Piko identity kit: logo sketches and construction, colour swatches, typography sheet and a guidelines booklet"
          width={2880}
          height={1512}
          sizes="(min-width: 1024px) 840px, 100vw"
          className="block w-full select-none"
        />
        <SelectionFrame
          tag={part.title}
          tagPosition={part.tagTop ? "top" : "bottom"}
          style={part.box}
          className="transition-[left,top,width,height] duration-500 ease-[cubic-bezier(0.2,0,0,1)]"
        />
      </div>

      <ol className="grid content-center gap-1">
        {parts.map((p, i) => {
          const on = i === active;
          return (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-pressed={on}
                className={cx(
                  "w-full rounded-[12px] px-4 py-3.5 text-left transition-colors",
                  on ? "bg-surface ring-1 ring-line" : "hover:bg-surface/60",
                )}
              >
                <span className="flex items-baseline gap-3">
                  <span className={cx("font-mono text-xs tabular-nums", on ? "text-brand-text" : "text-faint")}>0{i + 1}</span>
                  <span className={cx("text-[15px] font-medium transition-colors", on ? "text-fg" : "text-muted")}>{p.title}</span>
                </span>
                <span className={cx("block pt-1.5 pl-7 text-sm leading-relaxed transition-colors", on ? "text-muted" : "text-faint")}>{p.body}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
