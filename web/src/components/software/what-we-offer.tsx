import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";

type Offer = {
  title: string;
  body: string;
  src: string;
  alt: string;
};

const offers: Offer[] = [
  {
    title: "ERP & Operations",
    body: "Inventory, procurement, batches and deliveries in one connected view — built for how your business actually runs.",
    src: "/software/offer-erp.png",
    alt: "Operations dashboard connecting inventory, orders and deliveries",
  },
  {
    title: "CRM & Sales",
    body: "Track every lead and customer, forecast revenue and close deals faster with a pipeline built around your sales cycle.",
    src: "/software/offer-crm.png",
    alt: "Sales team reviewing revenue and pipeline analytics",
  },
  {
    title: "E-Commerce",
    body: "Sell online with a storefront fully connected to your backoffice — stock, pricing and orders always in sync.",
    src: "/software/offer-ecommerce.png",
    alt: "Online storefront with shopping and order management",
  },
  {
    title: "Custom Systems",
    body: "Something specific to your industry that off-the-shelf software can't do? We design and build it from scratch.",
    src: "/software/offer-custom.png",
    alt: "Team building interconnected custom software modules",
  },
];

export function WhatWeOffer() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <Reveal className="text-center">
        <p className="font-sans text-xs font-bold tracking-[0.16em] text-[#111]/45 uppercase">
          What we offer
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl font-sans text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-medium tracking-[-0.03em] text-[#111]">
          The same quality. <span className="text-[#1B46F4]">Any sector.</span>
        </h2>
      </Reveal>

      <div className="mt-10 flex flex-col gap-6 sm:gap-8">
        {offers.map((offer, index) => (
          <Reveal
            key={offer.title}
            className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16"
          >
            {/* Figma leads with the illustration: ERP and E-Commerce put the
                image on the left, CRM and Custom Systems on the right. */}
            <div className={index % 2 === 0 ? "lg:order-2" : ""}>
              <div className="max-w-md border-t border-gray-200 pt-6">
                <h3 className="font-sans text-[clamp(1.75rem,3vw,2.75rem)] font-medium tracking-[-0.03em] text-[#111]">
                  {offer.title}
                </h3>
                <p className="mt-5 font-geist text-xl leading-[1.5] tracking-[-0.02em] text-[#111]/[0.78]">
                  {offer.body}
                </p>
              </div>
            </div>
            <div
              className={`relative aspect-4/3 w-full ${
                index % 2 === 0 ? "lg:order-1" : ""
              }`}
            >
              <Image
                src={offer.src}
                alt={offer.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 512px"
                className="object-contain"
              />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
