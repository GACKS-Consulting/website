"use client";

// Last resort for errors in the root layout itself, when the header, footer,
// fonts and theme are unavailable. Plain inline styles on purpose.

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#0c0d10",
          color: "#f3f4f6",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          textAlign: "center",
          padding: 24,
        }}
      >
        <div>
          <p style={{ fontSize: 40, fontWeight: 500, letterSpacing: "-0.03em", margin: 0 }}>
            A wave knocked this page <span style={{ color: "#4d74ff" }}>over</span>
          </p>
          <p style={{ color: "#9ca3af", marginTop: 16 }}>Something broke on our side. Please try again.</p>
          <div style={{ marginTop: 28, display: "flex", gap: 12, justifyContent: "center" }}>
            <button
              type="button"
              onClick={reset}
              style={{ height: 44, padding: "0 20px", borderRadius: 8, border: 0, background: "#1B46F4", color: "#fff", fontSize: 15, cursor: "pointer" }}
            >
              Try again
            </button>
            {/* A full reload on purpose: the root layout is what failed. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              style={{ height: 44, padding: "0 20px", borderRadius: 8, background: "#1a1b20", color: "#f3f4f6", fontSize: 15, display: "inline-flex", alignItems: "center", textDecoration: "none" }}
            >
              Back to home
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
