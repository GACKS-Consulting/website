import { DocumentEditor } from "@/components/documents/editor";
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <DocumentEditor key={id} kind="quotation" id={id} />;
}
