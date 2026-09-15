import { RecordProfile } from "@/components/crm/record-profile";
export default async function LeadProfile({ params }: { params: Promise<{id: string}> }) {
  const { id } = await params;
  return <RecordProfile key={id} id={id} kind="lead" />;
}
