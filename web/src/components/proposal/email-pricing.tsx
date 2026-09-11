"use client";

import { useState } from "react";

const plans = [
  { name: "Launch", included: 1, storage: 5, aliases: "10", firstYear: 1188, renewal: 1488, extra: 888 },
  { name: "Expand", included: 3, storage: 10, aliases: "50", firstYear: 3144, renewal: 4188, extra: 2588 },
  { name: "Scale", included: 5, storage: 15, aliases: "Unlimited", firstYear: 4988, renewal: 7188, extra: 3988 },
] as const;

const money = (cents: number) => `US$${(cents / 100).toFixed(2)}`;

export function EmailPricing() {
  const [mailboxes, setMailboxes] = useState(1);
  const [renewal, setRenewal] = useState(false);

  return (
    <div className="mt-16 border border-black/10 bg-[#f4f4f1] p-6 sm:p-10">
      <p className="text-xs font-bold tracking-[0.16em] text-[#1b46f4] uppercase">Optional · Domain email</p>
      <h3 className="mt-5 font-serif text-4xl tracking-[-0.035em] sm:text-5xl">Your store. Your email address.</h3>
      <p className="mt-5 max-w-3xl text-base leading-7 text-[#555]">Use addresses such as info@yourstore.com or sales@yourstore.com with Namecheap Private Email. Email is a separate subscription, in addition to domain registration and the GACKS monthly website service.</p>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-6 print:hidden">
        <div>
          <p id="email-mailbox-label" className="text-sm font-bold">How many separate inboxes do you need?</p>
          <div className="mt-3 inline-flex items-center border border-black/20 bg-white">
            <button type="button" aria-label="Remove one mailbox" disabled={mailboxes === 1} onClick={() => setMailboxes((count) => count - 1)} className="size-11 text-xl hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-[#1b46f4] disabled:opacity-30">−</button>
            <output aria-labelledby="email-mailbox-label" className="min-w-14 text-center font-bold tabular-nums">{mailboxes}</output>
            <button type="button" aria-label="Add one mailbox" disabled={mailboxes === 50} onClick={() => setMailboxes((count) => count + 1)} className="size-11 text-xl hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-[#1b46f4] disabled:opacity-30">+</button>
          </div>
          <p className="mt-2 text-xs text-[#666]">Up to 50 inboxes here; larger teams need a custom quote.</p>
        </div>
        <div role="group" aria-label="Email pricing period" className="flex flex-wrap gap-1 border border-black/15 bg-white p-1">
          {[false, true].map((value) => (
            <button key={String(value)} type="button" aria-pressed={renewal === value} onClick={() => setRenewal(value)} className={`px-4 py-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-[#1b46f4] ${renewal === value ? "bg-[#111] text-white" : "text-[#555] hover:bg-black/5"}`}>
              {value ? "Annual renewal" : "First year · MAILDEAL"}
            </button>
          ))}
        </div>
      </div>

      <div aria-live="polite" aria-atomic="true">
        <p className="mt-7 text-sm text-[#555]">Estimate for {mailboxes} separate {mailboxes === 1 ? "inbox" : "inboxes"} · {renewal ? "Annual renewal" : "First year with MAILDEAL"} · billed annually in USD</p>
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => {
            const extras = Math.max(0, mailboxes - plan.included);
            const total = (renewal ? plan.renewal : plan.firstYear) + extras * plan.extra;
            const renewalTotal = plan.renewal + extras * plan.extra;
            return (
              <div key={plan.name} className="border border-black/10 bg-white p-6">
                <h4 className="text-xl font-bold">{plan.name}</h4>
                <p className="mt-2 text-sm text-[#666]">{plan.included} {plan.included === 1 ? "mailbox" : "mailboxes"} included</p>
                <p className="mt-7 text-3xl font-bold tracking-[-0.035em]">{money(total)}<span className="text-sm font-normal tracking-normal text-[#666]"> / year</span></p>
                <p className="mt-2 text-sm text-[#666]">About {money(total / 12)} / month, paid yearly</p>
                <div className="mt-6 space-y-2 border-y border-black/10 py-4 text-sm text-[#555]">
                  <p className="flex justify-between gap-3"><span>Base plan</span><span>{money(renewal ? plan.renewal : plan.firstYear)}</span></p>
                  <p className="flex justify-between gap-3"><span>{extras} extra {extras === 1 ? "mailbox" : "mailboxes"}</span><span>{money(extras * plan.extra)}</span></p>
                </div>
                <ul className="mt-5 space-y-3 text-sm text-[#555]">
                  <li><strong className="text-[#111]">{Math.max(mailboxes, plan.included)}</strong> total mailboxes</li>
                  <li><strong className="text-[#111]">{plan.storage} GB</strong> storage per mailbox</li>
                  <li><strong className="text-[#111]">{plan.aliases}</strong> aliases per mailbox</li>
                  <li>Extra mailbox: {money(plan.extra)} / year</li>
                </ul>
                <p className="mt-6 border-l-2 border-[#1b46f4] pl-3 text-sm font-semibold">Annual renewal: {money(renewalTotal)}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-7 grid gap-6 text-sm leading-6 text-[#555] md:grid-cols-2">
        <p><strong className="text-[#111]">Mailbox or alias?</strong> A mailbox has its own inbox and login. An alias is another address delivering to the same inbox, so info@ and sales@ can share one mailbox if the same person handles both.</p>
        <p><strong className="text-[#111]">Setup with your domain.</strong> GACKS can help connect Namecheap email to your ecommerce domain and configure the agreed addresses. Your website and email can use the same domain while being hosted separately.</p>
      </div>
      <p className="mt-6 text-xs leading-5 text-[#666]">Indicative annual prices checked 11 September 2026. First-year base prices use MAILDEAL for eligible new purchases; extra mailboxes are full price. Promotions do not apply to renewals or after a free trial. Taxes and currency conversion are excluded. Namecheap pricing may change; final charges are confirmed before purchase. This calculator does not place an order or save a selection.</p>
      <a href="https://www.namecheap.com/hosting/email/" target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm font-bold text-[#1b46f4] underline underline-offset-4">View current Namecheap plans ↗</a>
    </div>
  );
}
