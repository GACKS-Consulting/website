"use client";

import { Suspense, useEffect, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { makeT, useT } from "@/lib/i18n";
import { organization, whatsappUrl } from "@/lib/site";
import { ProjectForm } from "../project-form";
import { getServiceOptions, serviceIds, WhatsAppIcon, type ServiceId } from "../start-project";
import { Container, Label, buttonClass, cx } from "../ui";

// v2 Contact page: ways to reach us on the left, the enquiry form on the
// right. Links like /contact?service=asteli pre-select the service.

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[18px] text-faint"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

/** Follows ?service= in the URL, including when a link changes it while the
 *  page is already open. In Suspense so the page itself stays static. */
// Asteli and Reservli are products with their own demo flow, so they are not
// offered as tags. A link like ?service=asteli still selects and shows its tag.
const productIds: ServiceId[] = ["asteli", "reservli"];

function ServiceFromUrl({ onService }: { onService: (id: ServiceId) => void }) {
  const requested = useSearchParams().get("service");
  useEffect(() => {
    const match = serviceIds.find((id) => id === requested);
    if (match) onService(match);
  }, [requested, onService]);
  return null;
}

export function ContactPage({ faq }: { faq: ReactNode }) {
  const t = useT();
  const serviceOptions = getServiceOptions(t);
  const [service, setService] = useState<ServiceId>("unsure");
  const [sentTo, setSentTo] = useState<string | null>(null);

  const selected = serviceOptions.find((option) => option.id === service)!;
  // The leads sheet is read in English whatever language the visitor used.
  const selectedLabelEn = getServiceOptions(makeT("en")).find((option) => option.id === service)!.label;
  const phone = organization.telephone.replace(/^\+230(\d{4})(\d{4})$/, "+230 $1 $2");

  const methods = [
    {
      label: "E-mail",
      value: organization.email,
      href: `mailto:${organization.email}`,
      icon: (
        <Icon>
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </Icon>
      ),
    },
    {
      label: t("Phone", "Téléphone"),
      value: phone,
      href: `tel:${organization.telephone}`,
      icon: (
        <Icon>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </Icon>
      ),
    },
    {
      label: t("Where we are", "Où nous trouver"),
      value: t("Based in Mauritius. Our team can come and meet you in person.", "Basés à Maurice. Notre équipe peut venir vous rencontrer en personne."),
      icon: (
        <Icon>
          <path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0" />
          <circle cx="12" cy="10" r="3" />
        </Icon>
      ),
    },
  ];

  return (
    <div data-v2 className="bg-canvas text-fg">
      <Suspense fallback={null}>
        <ServiceFromUrl onService={setService} />
      </Suspense>
      <section className="pt-28 pb-20 sm:pt-32 sm:pb-28">
        <Container className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_560px] lg:gap-16">
          <div>
            <Label className="rise">Contact</Label>
            <h1
              className="rise mt-6 text-[40px] leading-[1.05] font-medium tracking-[-0.03em] text-balance text-fg sm:text-[56px]"
              style={{ animationDelay: "40ms" }}
            >
              {t("Let’s talk about your", "Parlons de votre")} <span className="text-brand-display">{t("project", "projet")}</span>
            </h1>
            <p
              className="rise mt-6 max-w-[480px] text-[17px] leading-[1.6] text-muted sm:text-lg dark:text-fg/80"
              style={{ animationDelay: "80ms" }}
            >
              {t("Tell us what you need. We usually reply the same working day, in English, Creole or French.", "Dites-nous ce dont vous avez besoin. Nous répondons en général le jour ouvré même, en anglais, en créole ou en français.")}
            </p>

            <div className="rise mt-8" style={{ animationDelay: "120ms" }}>
              <a
                href={whatsappUrl(selected.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-label="whatsapp_click:contact-page"
                className={buttonClass("whatsapp", "lg")}
              >
                <WhatsAppIcon className="size-[18px] text-white" />
                {t("Message us on WhatsApp", "Écrivez-nous sur WhatsApp")}
              </a>
            </div>

            <ul className="rise mt-12 max-w-[480px] border-t border-line" style={{ animationDelay: "160ms" }}>
              {methods.map((method) => (
                <li key={method.label} className="grid grid-cols-[18px_minmax(0,1fr)] gap-4 border-b border-line py-5">
                  <span className="pt-0.5">{method.icon}</span>
                  <div>
                    <p className="text-[13px] text-faint">{method.label}</p>
                    {method.href ? (
                      <a href={method.href} className="mt-1 block text-[15px] text-fg transition-colors duration-150 hover:text-brand-text">
                        {method.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-[15px] text-fg">{method.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rise rounded-[20px] bg-surface p-6 ring-1 ring-line sm:p-8" style={{ animationDelay: "120ms" }}>
            {sentTo === null ? (
              <>
                <h2 className="text-[22px] font-medium tracking-[-0.02em] text-fg">{t("Send us a short brief", "Envoyez-nous un court message")}</h2>
                <fieldset className="mt-6">
                  <legend className="text-sm text-muted">{t("What do you need?", "De quoi avez-vous besoin ?")}</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {serviceOptions
                      .filter((option) => !productIds.includes(option.id) || option.id === service)
                      .map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={service === option.id}
                        onClick={() => setService(option.id)}
                        className={cx(
                          "h-8 rounded-md border px-3 text-[13px] transition-colors duration-150",
                          service === option.id
                            ? "border-fg bg-fg text-canvas"
                            : "border-line-strong text-muted hover:text-fg",
                        )}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <ProjectForm
                  className="mt-6"
                  serviceId={service}
                  serviceLabel={selectedLabelEn}
                  source="contact-page"
                  submitLabel={t("Send brief", "Envoyer le message")}
                  onSent={(firstName) => setSentTo(firstName)}
                />
              </>
            ) : (
              <div role="status">
                <h2 className="text-[22px] font-medium tracking-[-0.02em] text-fg">{t("Message sent", "Message envoyé")}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  {t("Thanks", "Merci")}{sentTo ? `, ${sentTo}` : ""}. {t("We’ll get back to you within one working day.", "Nous vous répondrons sous un jour ouvré.")}
                </p>
                <button
                  type="button"
                  onClick={() => setSentTo(null)}
                  className={buttonClass("secondary", "md", "mt-8")}
                >
                  {t("Send another message", "Envoyer un autre message")}
                </button>
              </div>
            )}
          </div>
        </Container>
      </section>

      {faq}
    </div>
  );
}
