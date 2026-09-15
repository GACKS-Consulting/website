import { RecordProfile } from "@/components/crm/record-profile";
export default async function ClientProfile({ params }: { params: Promise<{id: string}> }) {
  const { id } = await params;
  return <RecordProfile key={id} id={id} kind="client" />;
}
