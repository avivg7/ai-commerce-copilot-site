import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { Container, Section } from "@/components/ui/Primitives";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { SS_STATUS_PATH } from "@/lib/ssStatus";
import { startUrl } from "@/lib/selfService";
import { JOURNEY_PLAN_IDS } from "@/lib/ssJourney";
import { localePath } from "@/lib/routes";
import { withBase } from "@/lib/basePath";

/**
 * Release A: `/get-started/` (+ /he /es /ru) in a build WITHOUT the self-service journey page. The Control Plane pricing cards and its "Get started" link print this Site-owned path; a closed export used to answer 404.
 * It never invents a status and never links to a page that may 404 (the Control Plane /start/ is a 404 while its sign-up switch is off):
 *   static HTML (and without script, or when the status is unknown)  the plain "Free trial registration isn't open yet." with the Live Demo and the plans, the same safe default as the self-service builds (SS_INITIAL coming_soon);
 *   one run-time status read (the same GET {SS_STATUS_PATH} the self-service builds use): open, waitlist, paused or closed_cutoff = the EXISTING Control Plane sign-up page /<lang>/start/ (it renders the truthful state),
 *   carrying only a validated ?plan=solo|growth|scale preselection. mode "off" or any failure = stay here.
 * No new sign-up system, no cookies, no storage. noindex. All visible text is an existing dictionary string.
 */
export function JourneyRedirect({ locale, t }: { locale: Locale; t: Dictionary }) {
  const base = startUrl(locale);
  const script = `(function(){try{var p=new URLSearchParams(location.search).get("plan");var ok=${JSON.stringify(JOURNEY_PLAN_IDS)};var u=${JSON.stringify(base)};if(p&&ok.indexOf(p)>-1)u+=(u.indexOf("?")>-1?"&":"?")+"plan="+p;var c=window.AbortController?new AbortController():null;var tm=setTimeout(function(){c&&c.abort()},5000);fetch(${JSON.stringify(SS_STATUS_PATH)},{method:"GET",credentials:"omit",cache:"no-store",headers:{Accept:"application/json"},signal:c?c.signal:undefined}).then(function(r){return r.ok?r.json():null}).then(function(j){clearTimeout(tm);var m=j&&j.mode;if(m==="open"||m==="waitlist"||m==="paused"||m==="closed_cutoff")location.replace(u)}).catch(function(){})}catch(e){}})();`;
  return (
    <Section>
      <Container>
        <h1 className="aicc-display" data-aicc-redirect="signup" role="status">
          {t.ea.ss.state.line.soon}
        </h1>
        <p>
          <a className="aicc-btn aicc-btn--lg aicc-btn--primary" href={withBase(`${localePath(locale)}#demo`)}>
            {t.ea.ss.state.demo}
          </a>{" "}
          <LocaleLink locale={locale} route="pricing" className="aicc-btn aicc-btn--lg aicc-btn--outline">
            {t.common.nav.pricing}
          </LocaleLink>
        </p>
        <script dangerouslySetInnerHTML={{ __html: script }} />
      </Container>
    </Section>
  );
}
