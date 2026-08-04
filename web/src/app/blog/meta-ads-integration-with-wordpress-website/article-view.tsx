import Link from "next/link";
import { ArticleHero } from "@/components/blog/article-hero";
import { ArticleImage } from "@/components/blog/article-image";
import { ArticleFigure } from "@/components/blog/article-figure";
import { IntegrationTicker } from "@/components/blog/integration-ticker";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { DemoFab } from "@/components/blog/demo-fab";
import { StatBand } from "@/components/blog/stat-band";
import { TableOfContents } from "@/components/blog/table-of-contents";
import { DemoCta } from "@/components/blog/demo-cta";
import {
  Callout,
  FaqList,
  H2,
  H3,
  KeyTakeaways,
  LI,
  Lede,
  NumberedLI,
  OL,
  P,
  Strong,
  Table,
  UL,
} from "@/components/blog/prose";
import { getArticle } from "@/lib/blog";
import { faqs, toc } from "./content";

const article = getArticle("meta-ads-integration-with-wordpress-website")!;

// Every figure in this section is a real capture from the live account, so the
// numbers in the prose and the numbers on screen are the same numbers.
const RESULTS = [
  {
    value: "$13.49",
    label: "Total ad spend",
    sub: "7 Jul – 3 Aug 2026, one ad set",
    accent: true,
  },
  { value: "392", label: "Clicks (all)", sub: "2.86% click-through rate" },
  { value: "$0.03", label: "Cost per click", sub: "≈ $0.98 CPM" },
  { value: "225", label: "Add to cart events", sub: "≈ $0.06 per add to cart" },
];

export function ArticleView() {
  return (
    <div>
      <ReadingProgress targetId="article-body" />
      <DemoFab />

      <ArticleHero article={article}>
        Meta Ads Integration with a{" "}
        <span className="font-serif font-normal italic tracking-normal">
          WordPress
        </span>{" "}
        Website
      </ArticleHero>

      <IntegrationTicker />

      <div className="mx-auto max-w-[1240px] px-6 pt-14 pb-8 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-16">
          <article id="article-body" className="min-w-0 max-w-[760px]">
            <Lede>
              Most businesses think their Meta Ads are underperforming because of
              the creative. Usually it is the plumbing. If the Meta Pixel and the
              Conversions API are not both reporting into a properly configured
              Events Manager dataset, the algorithm is optimising against
              guesswork — and you are paying retail prices for reach you should be
              getting cheap. This is what a correct integration looks like on
              WordPress, WooCommerce and PrestaShop, and what it produced on a
              budget most people would not bother switching on.
            </Lede>

            <KeyTakeaways
              points={[
                "USD 13.49 of spend returned 392 clicks at a $0.03 CPC and fed a funnel that recorded 225 add-to-carts in the same window.",
                "The Meta Pixel alone loses events to ad blockers and browser privacy settings. The Conversions API recovers them server-side — run both, deduplicated on a shared event_id.",
                "Event Match Quality is the number that quietly controls your cost per result. Most WooCommerce and PrestaShop stores ship with it far lower than it needs to be.",
                "Add to cart is the event worth optimising toward first: frequent enough to exit the learning phase, close enough to revenue to be worth something.",
                "Leads only pay you once they reach a CRM. Push form fills and Lead Ads into a pipeline, then send closed-won deals back to Meta as offline conversions.",
              ]}
            />

            <H2 id="the-13-dollar-test">What USD 13.49 actually bought</H2>
            <P>
              Below is the Events Manager overview for a live e-commerce dataset
              we run. Two integrations are attached to it — the{" "}
              <Strong>Meta Pixel</Strong> and the{" "}
              <Strong>Conversions API</Strong> — feeding a single dataset that
              covers three websites, a mobile app and one connected catalogue.
            </P>

            <ArticleImage
              src="/blogs/scs-ads.png"
              alt="Meta Events Manager overview for a live dataset showing PageView, View content, Add to cart and Initiate checkout events with event match quality scores, alongside Conversions API and Meta pixel integrations"
              width={1195}
              height={828}
              priority
              wide
              caption="Events Manager, 8 Jul – 4 Aug 2026. Four standard events active, both integrations connected, and every event carrying an Event Match Quality score."
            />

            <P>
              Over the matching window the ad account spent <Strong>USD 13.49</Strong>{" "}
              on a single ad set. That is the entire media budget behind the
              numbers below.
            </P>

            <StatBand stats={RESULTS} />

            <Callout label="Read this honestly">
              Events Manager counts <em>every</em> event on the site, not only
              the ones Meta attributes to an ad. The 225 add-to-carts are total
              dataset events in that window, and organic and returning traffic
              are in there too. What the $13.49 genuinely bought is the top of
              that funnel — 4,635 people reached, 13,721 impressions and 392
              clicks — at a cost per click most accounts never see. Anyone
              quoting you a clean ROAS off a screenshot like this is selling you
              something.
            </Callout>

            <P>
              The point is not the specific figures. It is that a $13 test
              produced a readable funnel at all — PageView down to View content,
              Add to cart and Initiate checkout, each with a match quality score
              you can act on. Run the same test on a store with a broken Pixel
              and you get a flat line and no idea why.
            </P>

            <H2 id="why-plumbing-decides-cost">
              Why the plumbing decides your CPC
            </H2>
            <P>
              Meta&apos;s delivery system is an auction, but it is not a pure
              price auction. Your ad competes on{" "}
              <Strong>bid × estimated action rate × ad quality</Strong>. The
              middle term — how likely Meta thinks this specific person is to do
              the thing you asked for — is the one you influence most, and it is
              built entirely from the conversion events you send back.
            </P>
            <P>
              Send clean, well-matched, high-volume events and Meta gets
              confident fast, finds the right people, and charges you less for
              them. Send sparse or unmatched events and it stays uncertain,
              spreads your budget across a broad audience and charges you more
              for worse traffic. Two accounts with identical creative and
              identical budgets routinely land three to five times apart on cost
              per result for this reason alone.
            </P>

            <Callout>
              A useful diagnostic: if your cost per result climbs every time you
              raise the budget, the problem is almost never the creative. It is
              that the algorithm never had enough matched signal to build an
              audience model, so more money simply buys more of the wrong people.
            </Callout>

            <H2 id="meta-apis">
              Pixel, Conversions API, Events Manager, Marketing API
            </H2>
            <P>
              These four names get used interchangeably and they are not
              interchangeable. Getting them straight is most of the battle.
            </P>

            <Table
              caption="The four Meta components and what each one is responsible for"
              head={["Component", "Where it runs", "What it is for"]}
              rows={[
                [
                  "Meta Pixel",
                  "Browser (JavaScript)",
                  "Fires standard events — PageView, ViewContent, AddToCart, InitiateCheckout, Purchase, Lead — as the visitor moves through your site. Blocked by ad blockers and browser privacy settings.",
                ],
                [
                  "Conversions API (CAPI)",
                  "Your server",
                  "Sends the same events server-to-server from WordPress, WooCommerce or PrestaShop, with hashed customer data. Invisible to blockers, so it recovers the events the Pixel loses.",
                ],
                [
                  "Events Manager",
                  "Meta's interface",
                  "Where the dataset lives. Connect integrations, set priority events, inspect Event Match Quality, run the Test Events tool and check deduplication.",
                ],
                [
                  "Marketing API",
                  "Programmatic",
                  "Creates and manages campaigns, ad sets, creatives and budgets, and pulls reporting out into your own dashboards or CRM. Deals with the ads, not the website.",
                ],
              ]}
            />

            <P>
              A complete integration uses all four: the Pixel and the Conversions
              API to report what happened, Events Manager to configure and verify
              it, and the Marketing API to act on it and get the results back out
              where the rest of the business can see them.
            </P>

            <H2 id="events-manager-setup">Setting up the dataset</H2>
            <P>
              In Events Manager, a <Strong>dataset</Strong> is the container
              everything hangs off. One dataset can cover multiple websites, an
              app and a catalogue — which is exactly what you want if you sell
              the same products through more than one storefront, because the
              signal pools instead of fragmenting.
            </P>

            <ArticleImage
              src="/blogs/integration-meta.png"
              alt="Meta Events Manager integrations panel showing the Meta pixel and Conversions API both connected and verified against one dataset, which is used by one ad set, zero audiences and one catalogue"
              width={951}
              height={251}
              caption="Both integrations green against a single dataset. This screen is the first thing to check when results look wrong — one missing tick explains most 'the ads just stopped working' reports."
            />

            <OL>
              <NumberedLI step={1} title="Create the dataset and verify the domain.">
                {" "}
                Domain verification in Business Manager is what lets you control
                event priority under Aggregated Event Measurement. Skip it and
                Meta decides for you.
              </NumberedLI>
              <NumberedLI step={2} title="Connect the Pixel.">
                {" "}
                Base code in the site head, standard events on the actions that
                matter. On WordPress this belongs in Google Tag Manager or a
                maintained plugin — never pasted into a theme file that the next
                theme update will overwrite.
              </NumberedLI>
              <NumberedLI step={3} title="Connect the Conversions API.">
                {" "}
                Server-side, from your own host or through a partner integration.
                Send the same event names with the same <code>event_id</code> the
                Pixel used.
              </NumberedLI>
              <NumberedLI step={4} title="Set your eight priority events.">
                {" "}
                Aggregated Event Measurement caps you at eight per verified
                domain, ranked. Purchase first, then Initiate checkout, Add to
                cart, Lead, and so on down.
              </NumberedLI>
              <NumberedLI step={5} title="Verify with Test Events, then wait.">
                {" "}
                Walk the funnel yourself with the Test Events tool open. Confirm
                each event fires once, not twice, and that the deduplication
                column shows the Pixel and server events pairing up.
              </NumberedLI>
            </OL>

            <H2 id="platform-setup">
              WordPress, WooCommerce and PrestaShop
            </H2>
            <P>
              The concepts are identical across platforms; the wiring is not.
            </P>

            <H3>WordPress (lead generation sites)</H3>
            <P>
              A brochure or service site has no cart, so the events that matter
              are <Strong>Lead</Strong>, <Strong>Contact</Strong> and{" "}
              <Strong>CompleteRegistration</Strong>. The common failure is firing
              Lead on page load of the contact page rather than on successful
              form submission, which teaches Meta that everyone converts and
              destroys the model. Fire it on the form&apos;s success callback —
              Gravity Forms, WPForms, Contact Form 7 and Elementor Forms all
              expose one — and mirror it server-side through the Conversions API
              with the hashed email the visitor just typed.
            </P>

            <H3>WooCommerce</H3>
            <P>
              WooCommerce already knows everything Meta wants: the product ID,
              the value, the currency, the customer&apos;s email and phone, and
              the order status. The work is passing it correctly —{" "}
              <code>content_ids</code>{" "}
              matching the catalogue&apos;s item IDs exactly, <code>value</code> and <code>currency</code> on every
              commerce event, and the customer parameters hashed before they
              leave the server. Mismatched <code>content_ids</code> is the single
              most common reason Advantage+ catalogue ads underperform: the ad
              cannot retarget a product it cannot identify.
            </P>

            <H3>PrestaShop</H3>
            <P>
              PrestaShop stores are common across Mauritius, Réunion, North
              Africa and francophone West Africa, and they are frequently the
              worst-tracked. Older modules ship browser-side events only, so
              nothing survives an ad blocker. Add the Conversions API alongside
              the existing module, hook it into the order-confirmation and
              cart-update controllers, and pass the same{" "}
              <code>event_id</code> so the two streams deduplicate instead of
              double-counting your Purchase volume.
            </P>

            <ArticleFigure
              brief="Three-panel comparison: the same AddToCart event as it appears in a WooCommerce hook, a PrestaShop controller, and the Test Events tool confirming deduplication."
              alt="Side-by-side view of an AddToCart event configured in WooCommerce and PrestaShop with the Meta Test Events tool confirming Pixel and server event deduplication"
              caption="Placeholder — implementation walkthrough across both storefront platforms."
            />

            <H2 id="add-to-cart">
              Add to cart: the event that trains the algorithm
            </H2>
            <P>
              Purchase is the event you care about. It is rarely the event you
              should optimise toward on day one. Meta needs roughly{" "}
              <Strong>50 conversions per ad set per week</Strong> to exit the
              learning phase, and a store doing ten orders a week will never
              reach that on Purchase — the ad set stays in learning indefinitely
              and delivery never stabilises.
            </P>
            <P>
              Add to cart sits in the sweet spot. In the dataset above it fired
              225 times against 49 Initiate checkouts — roughly 4.6× the volume,
              and far more than Purchase. That is enough density to exit
              learning, while still being a genuine signal of intent rather than
              a page view. Optimise toward Add to cart while volume is thin, then
              move down the funnel to Initiate checkout and Purchase as the
              numbers support it.
            </P>

            <Callout label="Sequence that works">
              Start on Add to cart. Once an ad set holds 50+ per week
              consistently, duplicate it optimising for Initiate checkout. Once
              that clears the same bar, move to Purchase. Each step down costs
              more per event and buys better buyers — skipping straight to the
              bottom just keeps you in learning.
            </Callout>

            <H2 id="event-match-quality">
              Event Match Quality and deduplication
            </H2>
            <P>
              Every event in that first screenshot carries a score out of ten.
              PageView and View content sit at 6.1, Add to cart at 6.7, Initiate
              checkout at 5.2 — and Meta flags all four with{" "}
              <em>&ldquo;update recommended&rdquo;</em>, which is exactly right.
              These are workable scores, not good ones.
            </P>
            <P>
              Event Match Quality measures how confidently Meta can tie an event
              to a real person. It rises with every additional hashed parameter
              you send:
            </P>
            <UL>
              <LI>
                <Strong>Email and phone</Strong> — the heaviest signals by a
                distance. Hash with SHA-256 before sending; never send raw.
              </LI>
              <LI>
                <Strong>First name, last name, city, state, ZIP, country</Strong>{" "}
                — cheap to add at checkout, and each one lifts the score.
              </LI>
              <LI>
                <Strong>
                  <code>external_id</code>
                </Strong>{" "}
                — your own customer or user ID, stable across sessions and
                devices. Underused and disproportionately valuable.
              </LI>
              <LI>
                <Strong>
                  <code>fbp</code> and <code>fbc</code>
                </Strong>{" "}
                — the browser cookies Meta sets. Read them server-side and attach
                them to every Conversions API call, or your server events arrive
                orphaned.
              </LI>
            </UL>
            <P>
              Then there is <Strong>deduplication</Strong>. Because you are
              deliberately sending each event twice — once from the browser, once
              from the server — both copies must carry the same{" "}
              <code>event_id</code> and the same <code>event_name</code>. Get it
              right and Meta keeps whichever arrives and discards the twin. Get
              it wrong and your Purchase count doubles, your reported ROAS
              doubles, and you scale a campaign that is actually losing money.
            </P>

            <ArticleFigure
              brief="Before/after of an Event Match Quality score climbing from 5.2 to 8.4 after adding hashed email, phone, external_id and fbc parameters, with the parameter checklist beside it."
              alt="Meta Event Match Quality score improving from 5.2 to 8.4 after adding hashed customer parameters to Conversions API events"
              caption="Placeholder — the match quality lift from a full parameter set."
            />

            <H2 id="leads-and-crm">From add to cart to CRM</H2>
            <P>
              For service businesses the funnel ends in a conversation, not a
              checkout — and that is where most Meta budgets quietly die. The ad
              works, the form submits, the notification lands in a shared inbox,
              and nobody calls back for four days. Meta gets told nothing about
              which of those leads was worth having, so it keeps finding you more
              of the cheap ones.
            </P>
            <P>The fix is three connections, in this order:</P>
            <OL>
              <NumberedLI step={1} title="Every form and Lead Ad into one CRM.">
                {" "}
                WordPress form submissions and Meta Lead Ads both land in the
                same pipeline, carrying campaign, ad set and ad name as fields so
                you can see which ad produced which deal.
              </NumberedLI>
              <NumberedLI step={2} title="Instant follow-up, automatically.">
                {" "}
                A WhatsApp or email reply inside five minutes, before the lead
                has moved on. Speed to first contact beats almost every other
                variable in these markets.
              </NumberedLI>
              <NumberedLI step={3} title="Closed-won deals back to Meta.">
                {" "}
                Push revenue back through the Conversions API as offline
                conversions. Now the algorithm optimises toward customers who
                actually paid, not toward whoever fills in forms most readily.
              </NumberedLI>
            </OL>
            <P>
              That third step is the one almost nobody does, and it is the one
              that changes the economics. Without it you are optimising for lead
              volume; with it you are optimising for revenue.
            </P>

            <H2 id="reading-the-numbers">Reading the numbers honestly</H2>
            <P>
              Here is the same campaign from the Ads Manager side, as a pivot
              table down to ad level.
            </P>

            <ArticleImage
              src="/blogs/meta-pivot.png"
              alt="Meta Ads Manager pivot table showing a single sales campaign with 4,635 reach, 13,721 impressions, 392 clicks, $0.03 cost per click and $13.49 total amount spent over 28 days"
              width={1517}
              height={387}
              wide
              caption="Ads Manager, last 28 days. One campaign, one ad set, one ad — $13.49 spent, 392 clicks, $0.03 CPC."
            />

            <P>What is worth pulling out of it:</P>
            <UL>
              <LI>
                <Strong>Frequency of 2.96</Strong> — 13,721 impressions across
                4,635 people. Healthy for a month; past about 3.5 on a cold
                audience you are wearing out the creative.
              </LI>
              <LI>
                <Strong>CPM under a dollar</Strong> — $13.49 for 13,721
                impressions is roughly $0.98 per thousand. This is the structural
                advantage of advertising in Mauritius, East and West Africa and
                parts of the Gulf, and it is why tracking accuracy matters more
                here than budget does.
              </LI>
              <LI>
                <Strong>2.86% click-through rate</Strong> — 392 clicks on 13,721
                impressions. Above the general e-commerce benchmark, which says
                the creative and the audience are matched.
              </LI>
              <LI>
                <Strong>One ad set, one ad</Strong> — no budget split across
                fifteen half-learning ad sets. At this spend level consolidation
                is the whole strategy.
              </LI>
            </UL>

            <Callout label="What this does not prove">
              Cheap clicks are not the goal; profitable customers are. A $0.03
              CPC with a 0.4% checkout rate is worse than a $0.30 CPC with a 6%
              one. Read the funnel end to end — and get Purchase events reporting
              accurately — before deciding anything is working.
            </Callout>

            <H2 id="mauritius-uae-africa">Mauritius, the UAE and Africa</H2>
            <P>
              We build these integrations for businesses across three markets
              that behave quite differently, and the differences change the
              setup.
            </P>

            <Table
              caption="How Meta Ads integration priorities differ across our three core markets"
              head={["Market", "What shapes the setup", "Where the work goes"]}
              rows={[
                [
                  "Mauritius",
                  "Small addressable audience, very low CPMs, bilingual English/French buyers, heavy WhatsApp use.",
                  "Frequency control, WhatsApp-first lead routing, MUR/EUR multi-currency handling on WooCommerce and PrestaShop.",
                ],
                [
                  "UAE",
                  "High competition and high CPMs, Arabic and English audiences, expat segments, strong mobile-first checkout.",
                  "Event Match Quality above 8, accurate Purchase values, catalogue ads with clean content_ids, AED currency and RTL landing pages.",
                ],
                [
                  "Africa (Kenya, Nigeria, South Africa, Ghana)",
                  "Cheap reach, patchy connectivity, mobile money and cash on delivery, high cart abandonment.",
                  "Server-side events that survive weak connections, offline conversion upload for COD orders, aggressive Add to cart retargeting.",
                ],
              ]}
            />

            <P>
              The common thread is that all three are markets where media is
              cheap relative to Europe or North America. That is an advantage
              only if your measurement is good enough to tell you what the cheap
              media is actually doing. Businesses here lose far more money to bad
              tracking than to bad targeting.
            </P>

            <ArticleFigure
              brief="Map graphic covering Mauritius, the UAE and sub-Saharan Africa with representative CPM ranges and the storefront platform most common in each region."
              alt="Map of Mauritius, the UAE and sub-Saharan Africa annotated with typical Meta Ads CPM ranges and common e-commerce platforms"
              aspect="aspect-[21/9]"
              caption="Placeholder — regional CPM and platform mix."
            />

            <H2 id="rollout-plan">A 30-day rollout plan</H2>
            <P>
              This is the sequence we actually run, and it is deliberately slow
              at the start. Nothing after week one works if week one is wrong.
            </P>
            <OL>
              <NumberedLI step={1} title="Week 1 — Audit and foundations.">
                {" "}
                Domain verification, dataset created or cleaned up, Pixel audited
                for duplicate and misfiring events, Google Tag Manager container
                tidied. Baseline the current Event Match Quality so you can prove
                the lift later.
              </NumberedLI>
              <NumberedLI step={2} title="Week 2 — Conversions API and parameters.">
                {" "}
                Server-side events live from WordPress, WooCommerce or
                PrestaShop, full hashed parameter set attached, deduplication
                verified in Test Events, priority events ranked.
              </NumberedLI>
              <NumberedLI step={3} title="Week 3 — Funnel and CRM.">
                {" "}
                Forms and Lead Ads wired into the CRM with campaign attribution,
                automated first response switched on, catalogue synced and
                content_ids matched.
              </NumberedLI>
              <NumberedLI step={4} title="Week 4 — Spend, read, iterate.">
                {" "}
                A small consolidated test optimising for Add to cart. Read the
                funnel, fix what leaks, then scale budget against numbers you can
                now trust.
              </NumberedLI>
            </OL>

            <Callout label="One thing to take away">
              You cannot optimise what you cannot measure, and you cannot measure
              Meta Ads properly with a browser Pixel alone in 2026. Fix the
              measurement first. The budget conversation gets much easier
              afterwards.
            </Callout>

            <H2 id="faq">Frequently asked questions</H2>
            <FaqList faqs={faqs} />

            <div className="mt-16 rounded-2xl border border-[#e6e9ec] bg-[#f6f7f8] p-6 sm:p-8">
              <p className="font-geist text-sm leading-relaxed text-[#111]/65">
                <Strong>Written by the GACKS Consulting growth engineering team.</Strong>{" "}
                We build websites, storefronts and the tracking behind them for
                businesses in Mauritius, the UAE and across Africa. The
                screenshots in this article are from a live client account,
                published with permission.{" "}
                <Link
                  href="/websites"
                  className="font-semibold text-[#1B46F4] underline underline-offset-4 hover:text-[#111]"
                >
                  See how we build websites
                </Link>{" "}
                or{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-[#1B46F4] underline underline-offset-4 hover:text-[#111]"
                >
                  get in touch
                </Link>
                .
              </p>
            </div>
          </article>

          <aside className="hidden lg:block">
            <TableOfContents items={toc} />
          </aside>
        </div>
      </div>

      <DemoCta
        source="blog-meta-ads-demo"
        topic="Meta Ads × WordPress"
        promises={[
          "A screen-share audit of your Meta Pixel and Conversions API setup",
          "Where your WordPress forms are dropping leads — and the fix",
          "What a CRM would actually change for your follow-up speed",
          "A straight answer on cost and timeline before you spend anything",
        ]}
        formBlurb="No pitch deck. We look at your site and your ad account, show you exactly where leads are leaking, and tell you what it takes to fix it. If we're not the right fit, we'll say so."
        focusOptions={[
          "Running Meta Ads but leads aren't tracked",
          "Leads arrive by email and get lost",
          "No CRM yet — need one set up",
          "WordPress site needs rebuilding for conversions",
          "Not advertising yet — starting from zero",
        ]}
      />
    </div>
  );
}
