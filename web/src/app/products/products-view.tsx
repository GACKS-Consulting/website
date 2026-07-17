import { PageHeader } from "@/components/ui/page-header";

const products = [
  {
    name: "Product One",
    description: "Placeholder description for product one.",
  },
  {
    name: "Product Two",
    description: "Placeholder description for product two.",
  },
  {
    name: "Product Three",
    description: "Placeholder description for product three.",
  },
];

export function ProductsView() {
  return (
    <div>
      <PageHeader
        title="Products"
        description="Placeholder overview of the products offered by Gacks Consulting."
      />

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {products.map((product) => (
            <div
              key={product.name}
              className="rounded-lg border border-gray-200 p-6"
            >
              <h2 className="text-lg font-medium text-gray-900">
                {product.name}
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                {product.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
