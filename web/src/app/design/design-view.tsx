import { PageHeader } from "@/components/ui/page-header";

const categories = [
  {
    id: "branding",
    name: "Branding",
    description: "Placeholder description for branding services.",
  },
  {
    id: "business-materials",
    name: "Business Materials",
    description: "Placeholder description for business materials.",
  },
  {
    id: "digital-print",
    name: "Digital & Print",
    description: "Placeholder description for digital & print design.",
  },
];

export function DesignView() {
  return (
    <div>
      <PageHeader
        title="Design"
        description="Placeholder overview of the design services offered by Gacks Consulting."
      />

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {categories.map((category) => (
            <div
              key={category.id}
              id={category.id}
              className="scroll-mt-24 rounded-lg border border-gray-200 p-6"
            >
              <h2 className="text-lg font-medium text-gray-900">
                {category.name}
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                {category.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
