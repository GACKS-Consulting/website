import { taskAPI } from "./tasks";

export const noteAPI = taskAPI;
export const noteTypes = [
  { value: "general", label: "General" },
  { value: "meeting", label: "Meeting" },
  { value: "call", label: "Call" },
  { value: "decision", label: "Decision" },
  { value: "internal", label: "Internal" },
] as const;
export type Note = {
  id: string;
  title: string;
  body: string;
  note_type: typeof noteTypes[number]["value"];
  record_id: string | null;
  record_name: string;
  record_kind: "lead" | "client" | "";
  archived: boolean;
  version: number;
  author_name: string;
  editor_name: string;
  created_at: string;
  updated_at: string;
};
export type NoteInput = Pick<Note,"title"|"body"|"note_type"|"version"> & { record_id: string };
export function noteInput(note: Note): NoteInput {
  return { title: note.title, body: note.body, note_type: note.note_type, record_id: note.record_id || "", version: note.version };
}
