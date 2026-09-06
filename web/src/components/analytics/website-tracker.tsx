"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

type Event = {
  id: string;
  visitor_id: string;
  session_id: string;
  kind: string;
  path: string;
  label: string;
  seconds: number;
  source: string;
  device: string;
};
let visitor = "",
  session = "",
  source = "",
  lastActivity = 0;
let queue: Event[] = [];
let sending = false;
function identity() {
  if (visitor) return;
  visitor = crypto.randomUUID();
  session = crypto.randomUUID();
  try {
    const saved = localStorage.getItem("gacks_visitor");
    if (saved && /^[a-f0-9-]{36}$/.test(saved)) visitor = saved;
    else localStorage.setItem("gacks_visitor", visitor);
    const previous = JSON.parse(
      sessionStorage.getItem("gacks_session") || "null",
    );
    if (previous && Date.now() - previous.at < 1800000) {
      session = previous.id;
      source = previous.source || "";
    }
  } catch {}
  if (!source) {
    source =
      new URLSearchParams(location.search).get("utm_source")?.slice(0, 120) ||
      "";
    if (!source && document.referrer) {
      try {
        const url = new URL(document.referrer);
        if (url.host !== location.host) source = url.hostname;
      } catch {}
    }
  }
}
async function flush(beacon = false) {
  if (!queue.length || sending) return;
  const batch = queue.slice(0, 40);
  const body = JSON.stringify({ events: batch });
  if (
    beacon &&
    navigator.sendBeacon(
      "/api/analytics",
      new Blob([body], { type: "application/json" }),
    )
  ) {
    queue.splice(0, batch.length);
    return;
  }
  sending = true;
  try {
    const r = await fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    });
    if (r.ok || r.status === 400) queue.splice(0, batch.length);
  } catch {
  } finally {
    sending = false;
  }
}
export function WebsiteTracker() {
  const pathname = usePathname();
  useEffect(() => {
    if (
      navigator.doNotTrack === "1" ||
      (navigator as Navigator & { globalPrivacyControl?: boolean })
        .globalPrivacyControl
    )
      return;
    identity();
    lastActivity = Date.now();
    const track = (kind: string, label = "", seconds = 0) => {
      try {
        const previous = JSON.parse(
          sessionStorage.getItem("gacks_session") || "null",
        );
        if (previous && Date.now() - previous.at >= 1800000)
          session = crypto.randomUUID();
        sessionStorage.setItem(
          "gacks_session",
          JSON.stringify({ id: session, at: Date.now(), source }),
        );
      } catch {}
      if (queue.length >= 200) return;
      queue.push({
        id: crypto.randomUUID(),
        visitor_id: visitor,
        session_id: session,
        kind,
        path: pathname,
        label: label.slice(0, 120),
        seconds,
        source,
        device: /Mobi|Android/i.test(navigator.userAgent)
          ? "Mobile"
          : "Desktop",
      });
    };
    // Defer page view so Strict Mode's discarded effect does not count twice.
    const pageTimer = window.setTimeout(() => {
      track("page_view");
      void flush();
    }, 0);
    let lastTick = performance.now();
    let active = 0;
    const tick = () => {
      const now = performance.now();
      if (
        document.visibilityState === "visible" &&
        Date.now() - lastActivity < 60000
      )
        active += Math.min((now - lastTick) / 1000, 5);
      lastTick = now;
    };
    const heartbeat = () => {
      tick();
      if (active >= 1) {
        track("engagement", "", Math.min(active, 30));
        active = 0;
      }
      void flush();
    };
    const activity = () => {
      lastActivity = Date.now();
    };
    const click = (e: MouseEvent) => {
      activity();
      const target =
        e.target instanceof Element
          ? e.target.closest("button,a,[role='button']")
          : null;
      if (!target || target.closest("[data-analytics-ignore]")) return;
      const label =
        target.getAttribute("data-analytics-label") ||
        target.getAttribute("aria-label") ||
        target.textContent?.trim().replace(/\s+/g, " ") ||
        "Unlabelled action";
      track("click", label);
    };
    const seen = new WeakSet<Element>();
    const pending = new Map<Element, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const timer = pending.get(entry.target);
          if (!entry.isIntersecting) {
            if (timer) clearTimeout(timer);
            pending.delete(entry.target);
            continue;
          }
          if (
            seen.has(entry.target) ||
            timer ||
            document.visibilityState !== "visible"
          )
            continue;
          pending.set(
            entry.target,
            window.setTimeout(() => {
              pending.delete(entry.target);
              if (document.visibilityState !== "visible") return;
              seen.add(entry.target);
              const el = entry.target;
              track(
                "section_view",
                el.getAttribute("data-analytics-section") ||
                  el.id ||
                  el.querySelector("h1,h2,h3")?.textContent?.trim() ||
                  "Section",
              );
              observer.unobserve(el);
            }, 1000),
          );
        }
      },
      { threshold: 0.15 },
    );
    const observed = new WeakSet<Element>();
    const discover = () =>
      document
        .querySelectorAll("section,[data-analytics-section]")
        .forEach((el) => {
          if (!observed.has(el) && !el.closest("[data-analytics-ignore]")) {
            observed.add(el);
            observer.observe(el);
          }
        });
    discover();
    const mutations = new MutationObserver(discover);
    mutations.observe(document.body, { childList: true, subtree: true });
    const hide = () => {
      heartbeat();
      if (document.visibilityState === "hidden") {
        for (const timer of pending.values()) clearTimeout(timer);
        pending.clear();
        void flush(true);
      } else {
        lastTick = performance.now();
        observer.disconnect();
        document
          .querySelectorAll("section,[data-analytics-section]")
          .forEach((el) => {
            if (!seen.has(el) && !el.closest("[data-analytics-ignore]"))
              observer.observe(el);
          });
      }
    };
    const unload = () => {
      tick();
      if (active >= 1) {
        track("engagement", "", Math.min(active, 30));
        active = 0;
      }
      void flush(true);
    };
    const ticker = window.setInterval(tick, 1000);
    const interval = window.setInterval(heartbeat, 10000);
    document.addEventListener("click", click);
    document.addEventListener("pointermove", activity, { passive: true });
    document.addEventListener("keydown", activity);
    document.addEventListener("scroll", activity, { passive: true });
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("pagehide", unload);
    return () => {
      clearTimeout(pageTimer);
      clearInterval(ticker);
      clearInterval(interval);
      unload();
      observer.disconnect();
      mutations.disconnect();
      pending.forEach(clearTimeout);
      document.removeEventListener("click", click);
      document.removeEventListener("pointermove", activity);
      document.removeEventListener("keydown", activity);
      document.removeEventListener("scroll", activity);
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("pagehide", unload);
    };
  }, [pathname]);
  return null;
}
