import { Link } from "@/i18n/navigation";
import type { ReactNode } from "react";
import { H2, LI, P, Strong, Table, UL } from "@/components/blog/prose";
import { organization } from "@/lib/site";
import { Container, Label } from "../ui";

// v2 privacy policy, drafted against the Mauritius Data Protection Act 2017.
// DRAFT: every <Fill> below is a detail only GACKS can supply. Fill them in
// and have the text reviewed before relying on it. It describes what the site
// actually does today: the contact form (to a Google Sheet via Apps Script),
// first-party analytics, Google Analytics 4 and WhatsApp links.

export const PRIVACY_UPDATED = "7 November 2026";

/** A detail still to be supplied. Highlighted so it can't be missed. */
function Fill({ children }: { children: ReactNode }) {
  return <mark className="rounded-[4px] bg-accent/25 px-1 text-fg">[{children}]</mark>;
}

const sections = [
  { id: "who-we-are", title: "Who we are" },
  { id: "what-we-collect", title: "What we collect" },
  { id: "why", title: "Why we use it" },
  { id: "sharing", title: "Who we share it with" },
  { id: "transfers", title: "Transfers outside Mauritius" },
  { id: "retention", title: "How long we keep it" },
  { id: "storage", title: "Cookies and browser storage" },
  { id: "security", title: "How we protect it" },
  { id: "rights", title: "Your rights" },
  { id: "breaches", title: "If something goes wrong" },
  { id: "children", title: "Children" },
  { id: "complaints", title: "Complaints" },
  { id: "changes", title: "Changes to this policy" },
];

export function PrivacyPage() {
  const email = organization.email;
  const mail = (
    <a href={`mailto:${email}`} className="text-brand-text underline decoration-line-strong underline-offset-4 hover:decoration-current">
      {email}
    </a>
  );

  return (
    <div data-v2 className="bg-canvas text-fg">
      <section className="pt-28 pb-12 sm:pt-32 sm:pb-16">
        <Container>
          <Label className="rise">Legal</Label>
          <h1
            className="rise mt-6 text-[40px] leading-[1.05] font-medium tracking-[-0.03em] text-fg sm:text-[56px]"
            style={{ animationDelay: "40ms" }}
          >
            Privacy policy
          </h1>
          <p className="rise mt-4 text-sm text-faint" style={{ animationDelay: "60ms" }}>
            Last updated {PRIVACY_UPDATED}
          </p>

          {/* The short version */}
          <div className="rise mt-10 max-w-[760px] rounded-[16px] bg-surface p-6 ring-1 ring-line sm:p-8" style={{ animationDelay: "100ms" }}>
            <p className="text-[15px] font-medium text-fg">The short version</p>
            <ul className="mt-4 grid gap-2.5 text-[15px] leading-relaxed text-muted">
              {[
                "We only collect what you send us and basic, anonymous information about how the site is used.",
                "We use your details to reply to you and to work with you, never to sell or rent them.",
                "We follow the Mauritius Data Protection Act 2017, and you can ask us to see, correct or delete your data at any time.",
              ].map((t) => (
                <li key={t} className="relative pl-5">
                  <span aria-hidden className="absolute top-[0.6em] left-0 size-1.5 rounded-[1.5px] bg-accent" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="pb-24 sm:pb-32">
        <Container className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
          {/* Contents */}
          <nav aria-label="Contents" className="hidden lg:block">
            <div className="sticky top-24">
              <p className="text-[13px] text-faint">On this page</p>
              <ol className="mt-3 grid gap-1.5 text-sm">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-muted transition-colors hover:text-fg">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <article className="min-w-0 max-w-[720px] [&>h2:first-child]:mt-0">
            <H2 id="who-we-are">Who we are</H2>
            <P>
              This website is run by the GACKS team (&ldquo;GACKS&rdquo;, &ldquo;we&rdquo;), based in Mauritius. We are
              responsible for the personal data described here, which means we decide how and why it is used.
            </P>
            <P>
              GACKS is in the process of being registered as a business. Once that is done, we will add our registered
              company details here and register with the Data Protection Office as the Act requires. For anything about
              your data, write to {mail} or call{" "}
              <a href={`tel:${organization.telephone}`} className="text-brand-text">
                {organization.telephone.replace(/^\+230(\d{4})(\d{4})$/, "+230 $1 $2")}
              </a>
              .
            </P>

            <H2 id="what-we-collect">What we collect</H2>
            <P>
              <Strong>When you contact us through the website.</Strong> Your name, your phone number or email address, and,
              if you choose to add them, your company, budget, the service you are interested in and your message. We also
              record the page you sent the form from and your browser type, to spot problems with the form. The same
              applies when you request a demo.
            </P>
            <P>
              <Strong>When you message, email or call us.</Strong> Whatever you send us, and your contact details. If you
              use WhatsApp, the conversation also passes through WhatsApp, which is run by Meta under its own privacy
              policy.
            </P>
            <P>
              <Strong>When you browse the site.</Strong> We measure how the site is used so we can improve it:
            </P>
            <UL>
              <LI>
                Our own analytics records the pages you view, the buttons you click, how long you stay, the site that sent
                you here, your type of device and your country. It is tied to a random identifier stored in your browser,
                not to your name.
              </LI>
              <LI>
                Google Analytics uses cookies to do something similar and processes your IP address to work out an
                approximate location.
              </LI>
            </UL>
            <P>
              <Strong>When you become a client.</Strong> The details we need to run the project and to bill you, such as
              billing contacts, invoices and project correspondence.
            </P>
            <P>We do not ask for sensitive data, such as health information, and we ask you not to send it to us.</P>

            <H2 id="why">Why we use it</H2>
            <P>The Act only allows us to use personal data when we have a lawful reason. Ours are:</P>
            <Table
              caption="How we use personal data and our lawful reason for each use"
              head={["What we do", "Our lawful reason"]}
              rows={[
                ["Reply to your enquiry and prepare a quote", "You asked us to, before entering into a contract, and your consent when you send us the form"],
                ["Deliver and support the work we agree on", "Performing our contract with you"],
                ["Keep invoices and accounting records", "Our legal obligations, including tax law"],
                ["Measure and improve the website", "Our legitimate interest in running a useful site, or your consent where it is needed for cookies"],
                ["Keep the site and our systems secure", "Our legitimate interest in protecting the site and your data"],
              ]}
            />
            <P>
              We do not sell or rent your data, and we do not use it to make decisions about you by automated means alone.
              We only send you marketing messages if you have agreed to receive them, and you can stop them at any time.
            </P>

            <H2 id="sharing">Who we share it with</H2>
            <P>We share data only with the service providers that help us run GACKS, and only what they need:</P>
            <UL>
              <LI>
                <Strong>Google</Strong>, which stores contact form submissions in a Google Sheet (through Google Apps
                Script) and provides Google Analytics.
              </LI>
              <LI>
                <Strong>Our hosting provider</Strong>, <Fill>hosting provider and server location</Fill>, which runs the
                website and our analytics server.
              </LI>
              <LI>
                <Strong>Meta</Strong>, when you choose to contact us on WhatsApp.
              </LI>
            </UL>
            <P>
              We may also disclose data when the law requires it, for example to a court or a public authority with the
              power to ask for it.
            </P>

            <H2 id="transfers">Transfers outside Mauritius</H2>
            <P>
              Some of our providers, such as Google and Meta, may store or process data outside Mauritius. When that
              happens we rely on the safeguards the Act requires, such as the provider&apos;s contractual commitments to
              protect personal data, and we only use providers that offer them.
            </P>

            <H2 id="retention">How long we keep it</H2>
            <P>We keep personal data only as long as we need it:</P>
            <Table
              caption="How long each type of personal data is kept"
              head={["Data", "How long"]}
              rows={[
                ["Enquiries that do not become projects", "24 months after our last contact, then deleted"],
                ["Client and project records", "For the length of our work together, then 5 years to meet accounting and tax rules"],
                ["Our own analytics", "24 months"],
                ["Google Analytics", "14 months, as set in our Google Analytics account"],
              ]}
            />

            <H2 id="storage">Cookies and browser storage</H2>
            <P>The site stores a few small items in your browser:</P>
            <Table
              caption="Items the site stores in your browser"
              head={["Name", "What it does", "How long"]}
              rows={[
                [<code key="t" className="font-mono text-sm">gacks-theme</code>, "Remembers whether you chose the light or dark theme", "Until you clear it"],
                [<code key="v" className="font-mono text-sm">gacks_visitor</code>, "Random identifier for our own analytics", "Until you clear it"],
                [<code key="s" className="font-mono text-sm">gacks_session</code>, "Groups the pages of one visit for our own analytics", "Until you close the tab"],
                [<code key="g" className="font-mono text-sm">_ga, _ga_*</code>, "Google Analytics cookies that tell visits apart", "Up to 2 years"],
              ]}
            />
            <P>
              You can clear or block these in your browser settings, and Google offers a browser add-on to opt out of
              Google Analytics. The site keeps working without them.
            </P>

            <H2 id="security">How we protect it</H2>
            <P>
              The site is served over an encrypted connection. Form submissions go through our own server, so the keys to
              our systems never reach your browser. Access to enquiries and client data is limited to the members of our
              team who need it, and we review our providers&apos; security before using them.
            </P>

            <H2 id="rights">Your rights</H2>
            <P>Under the Data Protection Act 2017 you can ask us to:</P>
            <UL>
              <LI>tell you whether we hold data about you and give you a copy of it</LI>
              <LI>correct data that is wrong or incomplete</LI>
              <LI>delete your data, or stop using it while a question about it is settled</LI>
              <LI>stop using your data for a purpose you object to, including marketing</LI>
              <LI>withdraw a consent you gave, without affecting what we did before you withdrew it</LI>
            </UL>
            <P>
              You also have the right not to be subject to a decision based only on automated processing. To use any of
              these rights, write to {mail}. We may ask you to confirm your identity, and we reply within one month. It
              costs nothing.
            </P>

            <H2 id="breaches">If something goes wrong</H2>
            <P>
              If a security incident puts personal data at risk, we notify the Data Protection Commissioner within 72
              hours of becoming aware of it, and we tell the people affected without undue delay when the risk to them is
              high.
            </P>

            <H2 id="children">Children</H2>
            <P>
              This site is meant for businesses, not children. We do not knowingly collect data from anyone under 16. If
              you think a child has sent us their details, contact us and we will delete them.
            </P>

            <H2 id="complaints">Complaints</H2>
            <P>
              If you are unhappy with how we handle your data, please talk to us first at {mail} and we will try to put it
              right. You can also complain to the Data Protection Office, the authority that oversees the Act in
              Mauritius:{" "}
              <a
                href="https://dataprotection.govmu.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-text underline decoration-line-strong underline-offset-4 hover:decoration-current"
              >
                dataprotection.govmu.org
              </a>
              .
            </P>

            <H2 id="changes">Changes to this policy</H2>
            <P>
              We update this page when our practices change, and the date at the top always shows the latest version. If a
              change affects how we use data you have already given us, we will tell you.
            </P>

            <p className="mt-14 border-t border-line pt-6 text-sm text-faint">
              Questions about this policy? <Link href="/contact" className="text-fg hover:text-brand-text">Contact us</Link>.
            </p>
          </article>
        </Container>
      </section>
    </div>
  );
}
