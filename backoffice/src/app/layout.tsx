import type { Metadata } from "next";
import { cookies } from "next/headers";
import { ThemeProvider } from "@/components/theme-provider";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/500.css";
import "@fontsource/outfit/600.css";
import "@fontsource/outfit/700.css";
import "@fontsource/outfit/800.css";
import "./globals.css";
export const metadata: Metadata = {
  title: "GACKS · Backoffice",
  robots: { index: false, follow: false },
};
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const dark = (await cookies()).get("gacks_theme")?.value !== "light";
  return (
    <html
      lang="en"
      className={dark ? "dark" : ""}
      style={{ colorScheme: dark ? "dark" : "light" }}
    >
      <body>
        <ThemeProvider initialDark={dark}>{children}</ThemeProvider>
      </body>
    </html>
  );
}
