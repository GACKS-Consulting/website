export type Row = Record<string, string | number>;
export type Report = {
  totals: Row[];
  series: Row[];
  pages: Row[];
  sources: Row[];
  countries: Row[];
  devices: Row[];
  clicks: Row[];
  sections: Row[];
  visitors: Row[];
  generated_at: string;
};
export const duration = (seconds: number) =>
  `${Math.floor(Math.round(seconds) / 60)}m ${Math.round(seconds) % 60}s`;
export function country(value: string | number) {
  try {
    return (
      new Intl.DisplayNames(["en"], { type: "region" }).of(String(value)) ||
      "Unknown"
    );
  } catch {
    return "Unknown";
  }
}
