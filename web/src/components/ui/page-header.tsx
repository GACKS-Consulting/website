type PageHeaderProps = {
  title: string;
  description: string;
};

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="border-b border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <h1 className="text-3xl font-semibold text-gray-900">{title}</h1>
        <p className="mt-3 max-w-2xl text-gray-600">{description}</p>
      </div>
    </div>
  );
}
