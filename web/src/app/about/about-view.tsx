import { PageHeader } from "@/components/ui/page-header";

export function AboutView() {
  return (
    <div>
      <PageHeader
        title="About"
        description="Placeholder information about Gacks Consulting and its mission."
      />

      <section className="mx-auto max-w-5xl px-6 py-16">
        <p className="max-w-2xl text-gray-600">
          Placeholder company history and background copy goes here. Replace
          with real information about the team, mission, and values.
        </p>
      </section>
    </div>
  );
}
