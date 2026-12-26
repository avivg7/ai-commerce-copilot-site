"use client";

import { useEffect } from "react";

/**
 * Release A: the run-time half of the /get-started/ redirect page (src/components/pages/JourneyRedirect.tsx). One read of the live sign-up status (the same GET the self-service builds use); when sign-up is open, on a
 * waitlist, paused or closed the visitor is forwarded to the existing Control Plane sign-up page (which renders that truthful state), carrying only a validated `?plan=`. "off" or ANY failure: stay on the page, which says
 * registration is not open yet. It is an effect, not an inline script, so it also runs when the page is reached by a client-side navigation (the header and Product "Get started" buttons are soft links).
 * No cookies, no storage, no credentials sent. Renders nothing.
 */
export function JourneyForward({ target, statusPath, plans }: { target: string; statusPath: string; plans: readonly string[] }) {
  useEffect(() => {
    let alive = true;
    const ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = window.setTimeout(() => ctl?.abort(), 5000);
    (async () => {
      try {
        const res = await fetch(statusPath, { method: "GET", credentials: "omit", cache: "no-store", headers: { Accept: "application/json" }, signal: ctl?.signal });
        if (!res.ok) return;
        const body = (await res.json()) as { mode?: unknown } | null;
        const mode = body && typeof body === "object" ? body.mode : null;
        if (!alive || !(mode === "open" || mode === "waitlist" || mode === "paused" || mode === "closed_cutoff")) return;
        const plan = new URLSearchParams(window.location.search).get("plan");
        const url = plan && plans.includes(plan) ? `${target}${target.includes("?") ? "&" : "?"}plan=${plan}` : target;
        window.location.replace(url);
      } catch {
        /* any failure: stay on the honest page */
      } finally {
        window.clearTimeout(timer);
      }
    })();
    return () => { alive = false; ctl?.abort(); window.clearTimeout(timer); };
  }, [target, statusPath, plans]);
  return null;
}
