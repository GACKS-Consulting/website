"use client";

import Link from "next/link";

type ProposalActionsProps = {
  client: string;
  uuid: string;
};

export function ProposalActions({ client, uuid }: ProposalActionsProps) {
  const message = encodeURIComponent(
    `Hi GACKS Consulting, we'd like to move forward with proposal ${uuid} for ${client}.`,
  );

  return (
    <div className="proposal-actions flex flex-col gap-3 sm:flex-row">
      <Link
        href={`https://wa.me/23058018214?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-14 items-center justify-center rounded-full bg-[#ffe733] px-7 font-geist text-base font-bold text-[#111] transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffe733] focus-visible:ring-offset-4 focus-visible:ring-offset-[#111]"
      >
        Approve &amp; get started
        <span aria-hidden className="ml-3 text-xl">
          ↗
        </span>
      </Link>
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/25 px-7 font-geist text-base font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        Save as PDF
      </button>
    </div>
  );
}
