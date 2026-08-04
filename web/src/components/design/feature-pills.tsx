import type { ComponentType } from "react";

export type FeaturePill = {
  label: string;
  Icon: ComponentType<{ className?: string }>;
};

/**
 * The inline icon + label row that sits under the brand-identity and
 * business-materials headings. Figma: 18px blue icon, 8px gap, Geist Medium
 * 16/-0.48 at 75% ink, 24px between pills.
 */
export function FeaturePills({ pills }: { pills: FeaturePill[] }) {
  return (
    <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
      {pills.map((pill) => (
        <li key={pill.label} className="flex items-center gap-2">
          <pill.Icon className="size-[18px] shrink-0 text-[#1B46F4]" />
          <span className="font-geist text-base font-medium tracking-[-0.03em] text-[#111]/75">
            {pill.label}
          </span>
        </li>
      ))}
    </ul>
  );
}
