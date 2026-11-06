// Client quotes. Placeholders render (marked) in development only. In
// production they are hidden, and the section disappears if none are real.

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  placeholder: boolean;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Placeholder: a sentence from Chill Travel & Tours about bookings or enquiries since the new site went live.",
    name: "Client name",
    role: "Role",
    company: "Chill Travel & Tours",
    placeholder: true,
  },
  {
    quote:
      "Placeholder: a sentence from Star Candle & Soap about selling online.",
    name: "Client name",
    role: "Founder",
    company: "Star Candle & Soap",
    placeholder: true,
  },
  {
    quote:
      "Placeholder: a sentence from the Fishly team about running operations on one platform.",
    name: "Client name",
    role: "Operations",
    company: "Fishly",
    placeholder: true,
  },
];

const isProduction = process.env.NODE_ENV === "production";

export function visibleTestimonials() {
  return testimonials.filter((t) => !(isProduction && t.placeholder));
}
