"use client";

/** Throws while rendering so the nearest error boundary (app/error.tsx) shows. */
export function Boom(): never {
  throw new Error("Test error from /error-test");
}
