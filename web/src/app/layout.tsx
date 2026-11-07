// The real root layout (html, body, fonts) lives in app/[locale]/layout.tsx so
// the document language follows the URL. This one just passes children through.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
