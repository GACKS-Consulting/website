import { DashboardAuthGuard } from "@/components/dashboard-auth-guard";
import { NotesWorkspace } from "@/components/notes/workspace";

export default async function NotesPage({ searchParams }: { searchParams: Promise<{ note?: string }> }) {
  const { note } = await searchParams;
  return <DashboardAuthGuard retryHref="/dashboard/notes">
    <NotesWorkspace initialNoteId={typeof note === "string" ? note : ""} />
  </DashboardAuthGuard>;
}
