"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { useT } from "@/lib/i18n";
import { StartProjectButton } from "../start-project";

export function AsteliComingSoon() {
  const t = useT();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [open]);

  const features = [
    t("Manage products, stock and orders", "Gérez vos produits, stocks et commandes"),
    t("Sell online with a connected ecommerce store", "Vendez en ligne avec une boutique e-commerce connectée"),
  ];

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-controls={id}
        onClick={() => { dialog.current?.showModal(); setOpen(true); }}
        className="rise inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-lg bg-surface/60 px-3 py-1.5 text-sm text-muted ring-1 ring-line backdrop-blur-sm transition-[color,box-shadow] duration-150 hover:text-fg hover:ring-line-strong dark:text-fg/75"
      >
        <Image src="/v2/asteli-icon.svg" alt="" width={20} height={20} className="size-5 rounded-[5px]" />
        <span>{t("Astel: coming soon!", "Astel : bientôt disponible !")}</span>
        <svg aria-hidden viewBox="0 0 20 20" fill="none" stroke="currentColor" className="ml-1 size-4">
          <circle cx="10" cy="10" r="7" /><path d="M10 9v5m0-8v1" strokeWidth="1.5" />
        </svg>
      </button>

      <dialog
        ref={dialog}
        id={id}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-description`}
        onClose={() => setOpen(false)}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-3xl border border-line-strong bg-surface p-0 text-fg shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      >
        <div className="relative grid sm:grid-cols-[1.2fr_1fr]">
          <button
            type="button"
            autoFocus
            aria-label={t("Close", "Fermer")}
            onClick={() => dialog.current?.close()}
            className="absolute right-4 top-4 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-surface hover:text-fg"
          >
            <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-5"><path d="m6 6 12 12M6 18 18 6" /></svg>
          </button>
          <div className="px-6 pb-7 pt-16 sm:p-9">
          <p className="text-sm font-medium text-brand-text">{t("Coming soon", "Bientôt disponible")}</p>
          <h2 id={`${id}-title`} className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">
            {t("Asteli is coming soon.", "Asteli arrive bientôt.")}
          </h2>
          <p id={`${id}-description`} className="mt-4 text-base leading-relaxed text-muted">
            {t("Your shop and ecommerce, together in one software.", "Votre boutique et votre e-commerce réunis dans un seul logiciel.")}
          </p>
          <ul className="my-6 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-brand-text">
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <StartProjectButton location="hero-asteli-coming-soon" service="asteli" className="w-full">
            {t("Ask us about Asteli", "Parlons d’Asteli")}
          </StartProjectButton>
          </div>
          <div className="flex items-center justify-center border-t border-line bg-surface-2 px-8 py-10 sm:border-l sm:border-t-0 sm:px-7">
            <Image src="/v2/asteli-icon.svg" alt="Asteli" width={240} height={240} sizes="(min-width: 640px) 240px, 160px" className="size-40 object-contain sm:h-auto sm:w-full sm:max-w-60" />
          </div>
        </div>
      </dialog>
    </>
  );
}
