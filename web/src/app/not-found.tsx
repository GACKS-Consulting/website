// Only reached for requests that never go through the language router.
// Everything else is handled by app/[locale]/not-found.tsx.
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#0c0d10", color: "#f3f4f6", fontFamily: "system-ui, sans-serif" }}>
        <p>404 - This page could not be found.</p>
      </body>
    </html>
  );
}
