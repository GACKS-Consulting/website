import { PageHeader } from "@/components/ui/page-header";

const services = [
  {
    name: "Strategy Consulting",
    description: "Placeholder description for strategy consulting.",
  },
  {
    name: "Implementation",
    description: "Placeholder description for implementation services.",
  },
  {
    name: "Ongoing Support",
    description: "Placeholder description for ongoing support.",
  },
];

export function ServicesView() {
  return (
    <div>
      <PageHeader
        title="Services"
        description="Placeholder overview of the services offered by Gacks Consulting."
      />

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.name}
              className="rounded-lg border border-gray-200 p-6"
            >
              <h2 className="text-lg font-medium text-gray-900">
                {service.name}
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
