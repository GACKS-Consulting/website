import { PageHeader } from "@/components/ui/page-header";

const contactDetails = [
  { label: "Email", value: "hello@example.com" },
  { label: "Phone", value: "(555) 123-4567" },
  { label: "Address", value: "123 Placeholder St, Sample City" },
];

export function ContactView() {
  return (
    <div>
      <PageHeader
        title="Contact Us"
        description="Placeholder contact details for Gacks Consulting."
      />

      <section className="mx-auto max-w-5xl px-6 py-16">
        <dl className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {contactDetails.map((detail) => (
            <div
              key={detail.label}
              className="rounded-lg border border-gray-200 p-6"
            >
              <dt className="text-sm font-medium text-gray-500">
                {detail.label}
              </dt>
              <dd className="mt-1 text-gray-900">{detail.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
