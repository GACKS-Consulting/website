import { InvoicePaymentsWorkspace } from "@/components/payments/invoice-payments";
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <InvoicePaymentsWorkspace key={id} id={id} />;
}
