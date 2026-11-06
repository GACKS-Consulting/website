import { ContactPage } from "@/components/v2/contact/contact-page";
import { Faq } from "@/components/v2/home/sections";

export function ContactView() {
  return <ContactPage faq={<Faq />} />;
}
