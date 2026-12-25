"use client";
import { useState } from "react";
import { FormField, Badge } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import { PLANS } from "@/data/plans";
import { COMMERCE_OPEN, TRIAL_SIGNUP_OPEN, planUrl } from "@/lib/site";
import type { Locale } from "@/i18n/config";

export interface PlanFinderStrings {
  label: string;
  hint: string;
  error: string;
  many: string;
  empty: string;
  suggestion: string;
  results: { solo: string; growth: string; scale: string };
  names: { solo: string; growth: string; scale: string };
  choose: string; // already contains the plan name placeholder {plan}
  soon: string; // "Purchases open soon": shown instead of the button while commercial checkout is closed
  trial?: string; // "Start free trial ({plan})": the real sign-up link, passed only by a build that publishes the trial sign-up
  trialHrefs?: Record<"solo" | "growth" | "scale", string>; // the sign-up URLs, computed on the server (this client component must not import the sign-up URL module)
}

/** Tiny helper: how many stores -> which plan. Validates on blur/submit, error tied to the field with aria-describedby. */
export function PlanFinder({ s, locale, lang, dir }: { s: PlanFinderStrings; locale: Locale; lang?: string; dir?: "ltr" | "rtl" }) {
  const [raw, setRaw] = useState("");
  const [touched, setTouched] = useState(false);
  const n = /^\d+$/.test(raw.trim()) ? Number(raw.trim()) : NaN;
  const valid = Number.isInteger(n) && n >= 1 && n <= 10;
  // Invalid input is reported as soon as it is typed (not only after the field loses focus); more than 10 stores gets its own path to support.
  const tooMany = /^\d+$/.test(raw.trim()) && n > 10;
  const error = raw.trim() !== "" && !valid ? (tooMany ? s.many : s.error) : touched && raw.trim() === "" ? s.error : undefined; // "touched" now means "submitted": tabbing through the empty field is not an error
  const plan = valid ? PLANS.find((p) => n <= p.stores)! : null;

  return (
    <form
      className="aicc-card"
      lang={lang}
      dir={dir}
      onSubmit={(e) => {
        e.preventDefault();
        setTouched(true);
      }}
      noValidate
    >
      <div style={{ display: "grid", gap: "1rem" }}>
        <FormField id="plan-stores" label={s.label} hint={s.hint} error={error}>
          {(a) => (
            <input
              {...a}
              type="text"
              inputMode="numeric"
              autoComplete="off"
              value={raw}
              onChange={(e) => setRaw(e.target.value)}
            />
          )}
        </FormField>
        <div aria-live="polite" style={{ minBlockSize: "3.5rem" }}>
          {plan ? (
            <div style={{ display: "grid", gap: "0.75rem", justifyItems: "start" }}>
              <p>
                <Badge tone="success">{s.suggestion}</Badge>{" "}
                <strong>{s.results[plan.id]}</strong>
              </p>
              {TRIAL_SIGNUP_OPEN && s.trial && s.trialHrefs ? (
                <Button href={s.trialHrefs[plan.id]} variant="primary">{s.trial.replace("{plan}", s.names[plan.id])}</Button>
              ) : null}
              {COMMERCE_OPEN ? (
                <Button href={planUrl(plan.id, locale)} variant="primary">
                  {s.choose.replace("{plan}", s.names[plan.id])}
                </Button>
              ) : (
                <p className="aicc-btn aicc-btn--soon" data-commerce="closed">{s.soon}</p>
              )}
            </div>
          ) : (
            <p className="aicc-muted aicc-small">{error ? "" : s.empty}</p>
          )}
        </div>
      </div>
    </form>
  );
}
