import { PageHeader } from "@/components/ui/page-header";

const projects = [
  {
    name: "Project Alpha",
    description: "Placeholder description for project alpha.",
  },
  {
    name: "Project Beta",
    description: "Placeholder description for project beta.",
  },
  {
    name: "Project Gamma",
    description: "Placeholder description for project gamma.",
  },
];

export function PortfolioView() {
  return (
    <div>
      <PageHeader
        title="Portfolio"
        description="Placeholder showcase of past work by Gacks Consulting."
      />

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.name}
              className="rounded-lg border border-gray-200 p-6"
            >
              <h2 className="text-lg font-medium text-gray-900">
                {project.name}
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
