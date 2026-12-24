"use client";

import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";
import { useT } from "@/lib/i18n";
import { cx } from "../ui";

// Right side of the closing CTA: what happens after you get in touch. A short
// enquiry thread plays in once when it scrolls into view, answering with the
// free first call. Static with reduced motion.

const ease = [0.2, 0, 0, 1] as const;

function Bubble({
  from,
  time,
  delay,
  children,
}: {
  from: "client" | "gacks";
  time: string;
  delay: number;
  children: React.ReactNode;
}) {
  const client = from === "client";
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.35, ease, delay }}
      className={cx("flex max-w-[90%] flex-col", client ? "items-end self-end" : "items-start self-start")}
    >
      <p
        className={cx(
          "rounded-[14px] px-3.5 py-2 text-sm leading-snug",
          client ? "rounded-br-[4px] bg-surface-2 text-fg ring-1 ring-line" : "rounded-bl-[4px] bg-brand text-white",
        )}
      >
        {children}
      </p>
      <span className="mt-1 flex items-center gap-1 px-1 font-mono text-[10px] text-faint tabular-nums">
        {time}
        {client ? (
          <svg viewBox="0 0 16 10" className="h-2.5 w-4 text-brand-text" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="m1 5 3 3 6-7M7 8l1 1 6-8" />
          </svg>
        ) : null}
      </span>
    </motion.div>
  );
}

export function ReplyThread() {
  const t = useT();
  return (
    <MotionConfig reducedMotion="user">
      <div aria-hidden className="relative hidden self-center lg:block">
        <div className="overflow-hidden rounded-[16px] bg-canvas ring-1 ring-line">
          {/* Thread header */}
          <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
            <span className="grid size-8 place-items-center rounded-full bg-brand">
              <Image src="/GACKS Logo.svg" alt="" width={18} height={18} className="size-[18px]" />
            </span>
            <span className="text-sm font-medium text-fg">GACKS</span>
            <span className="ml-auto font-mono text-[11px] text-faint">{t("Today", "Aujourd’hui")}</span>
          </div>

          {/* Messages */}
          <div className="flex flex-col gap-3 p-4">
            <Bubble from="client" time="09:12" delay={0.1}>
              {t("Hi, we have a project in mind. Where do we start?", "Bonjour, nous avons un projet en tête. Par où commencer ?")}
            </Bubble>
            <Bubble from="gacks" time="09:31" delay={0.7}>
              {t(
                "With a free call. Tell us how you work today and we’ll suggest a first step",
                "Par un appel gratuit. Dites-nous comment vous travaillez aujourd’hui et nous vous proposerons une première étape",
              )}
            </Bubble>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
