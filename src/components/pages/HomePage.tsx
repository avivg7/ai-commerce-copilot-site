import { ArrowRight, Check, Coffee, Compass, MousePointerClick, ShieldCheck, SlidersHorizontal } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { fbProps, txProps } from "@/i18n";
import { Lb, Rich, type RichCtx } from "@/lib/rich";
import { PLANS } from "@/data/plans";
import { COMMERCE_OPEN, TRIAL_SIGNUP_OPEN } from "@/lib/site";
import { startUrl } from "@/lib/selfService";
import { EA_ON, EA_OPEN } from "@/lib/earlyAccess";
import { EaClosingLead, EaCta, EaHeroBadge, EaHeroSupport, EaStatusNote } from "@/components/ea/Ea";
import { SoonBandActions } from "@/components/ui/Soon";
import { SS_INITIAL, SS_ON, getStartedHref } from "@/lib/selfService";
import { SsBand } from "@/components/ss/Ss";
import { SsPricing } from "@/components/ss/SsPlans";
import { localePath } from "@/lib/routes";
import { Button } from "@/components/ui/Button";
import { Container, Section, SectionHeading } from "@/components/ui/Primitives";
import { PricingCard } from "@/components/ui/PricingCard";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { RecoImage } from "@/components/ui/RecoImage";
import { RecoHero } from "@/components/brand/RecoHero";
import { FbtSection } from "@/components/brand/FbtSection";
import { Fb, Strip, Tabs, Track } from "@/components/blocks/Blocks";
import { DashPreview, Flow, InsightsPreview, Loop, RecoAskPanel, RulesDemo } from "@/components/blocks/KitMounts";
import { Faq, JsonLd } from "./shared";
import { faqLd, organizationLd, softwareLd } from "@/lib/jsonld";

export function HomePage({ locale, t }: { locale: Locale; t: Dictionary }) {
  const h = t.home;
  const ctx: RichCtx = { locale, t };
  const R = (text: string) => <Rich text={text} ctx={ctx} />;
  const fb = (path: string) => fbProps(locale, path);
  const tx = (path: string) => { const { lang, dir } = txProps(locale, path); return { lang, dir }; };
  const arrow = <ArrowRight size={18} className="aicc-flip" aria-hidden="true" />;
  const w = h.workspace;
  const confidence = (
    <ul className="aicc-pricing-confidence" {...fb("home.pricing")}>
      <li>{R(h.pricing.confidence.price)}</li>
      <li>{h.pricing.confidence.trial}</li>
      <li>{h.pricing.confidence.renewal}</li>
    </ul>
  );
  // "Try Live Demo": a plain in-page link to the interactive demo (#demo, below the pillars), not the recorded video (that stays on the Product page).
  const demoCta = (variant: "primary" | "secondary") => (
    <a className={`aicc-btn aicc-btn--${variant} aicc-btn--lg`} href="#demo" {...tx("home.hero.ctaDemo")}>
      {h.hero.ctaDemo}
      <span className="aicc-btn__icon"><MousePointerClick size={16} aria-hidden="true" /></span>
    </a>
  );

  return (
    <>
      <JsonLd data={organizationLd(t)} />
      <JsonLd data={softwareLd(locale, t)} />
      <JsonLd data={faqLd(locale, t, "home")} />

      {/* 1. Hero (P24, owner decision): the outcome headline with its accent line, ONE subtitle sentence, the two actions (live demo, pricing) and the animated Reco.
           No disclosure line here (owner decision): the no-guarantee wording is the Terms clause. The category line and the explanatory paragraph stay off the first screen; their facts are said by the sections below (why, workspace, safety). */}
      <section className="aicc-hero aicc-hero--home" aria-labelledby="hero-title" {...fb("home.hero")}>
        <div className="aicc-hero__grid">
          <div className="aicc-hero__copy">
            <div className="aicc-hero__kicker aicc-fade-up" style={{ ["--i" as string]: 0 }}>
              <span className="aicc-eyebrow-pill">{EA_ON ? <EaHeroBadge locale={locale} t={t} ordinary={h.hero.eyebrow} /> : h.hero.eyebrow}</span>
            </div>
            <h1 id="hero-title" className="aicc-hero-title aicc-fade-up" style={{ ["--i" as string]: 1 }}>
              {h.hero.titleLead} <span className="aicc-text-gradient">{h.hero.titleAccent}</span>
            </h1>
            <p className="aicc-hero-lead aicc-fade-up" style={{ ["--i" as string]: 2 }}>{R(h.hero.lead)}</p>
            <div className="aicc-hero-actions aicc-fade-up" style={{ ["--i" as string]: 3 }}>
              {/* P36 (owner correction): the launch offer is SUPPLEMENTARY. Try Live Demo and See Pricing are the two Hero actions in every mode (the P35 build replaced the demo with an inert status chip: never again).
                   A real "Request Free Access" link is added ONLY when the intake is open (EA_OPEN); an announce Hero is the ordinary P24 Hero plus the pill and the support lines. */}
              {EA_ON && EA_OPEN ? <EaCta locale={locale} t={t} variant="primary" /> : null}
              {/* Monthly model: a real "Start free trial" link only when the sign-up is published (NEXT_PUBLIC_AICC_TRIAL_SIGNUP=open); it is never shown in a launch-offer build, which has its own actions */}
              {!EA_ON && TRIAL_SIGNUP_OPEN ? (
                <Button href={startUrl(locale)} variant="primary" size="lg" {...tx("common.trial.start")} icon={<ArrowRight size={16} className="aicc-flip" aria-hidden="true" />}>{t.common.trial.start}</Button>
              ) : null}
              {demoCta(EA_ON && EA_OPEN && !SS_ON || (!EA_ON && TRIAL_SIGNUP_OPEN) ? "secondary" : "primary")}
              <Button href={localePath(locale, "pricing")} variant="secondary" size="lg" {...tx("home.hero.ctaPlans")}>{h.hero.ctaPlans}</Button>
            </div>
            <ul className="aicc-hero-facts aicc-fade-up" style={{ ["--i" as string]: 4 }} aria-label={h.hero.highlightsLabel}>
              {h.hero.highlights.map((x) => (<li key={x}><Check size={16} aria-hidden="true" /><span>{R(x)}</span></li>))}
            </ul>
            {/* P34 (owner request): three short support lines under the launch-offer buttons; nothing in an ordinary build */}
            <EaHeroSupport locale={locale} t={t} />
          </div>
          <div className="aicc-hero__visual">
            <div {...tx("brand.chips")}><RecoHero labels={[t.brand.chips.orders, t.brand.chips.clicks, t.brand.chips.recs, t.brand.chips.insights, t.brand.chips.bundles]} motion={t.brand.motion} /></div>
          </div>
        </div>
      </section>

      {/* 1b. The three pillars, one line each, each linking to the part of the page that shows it (positioning v3) */}
      <section className="aicc-pillars" aria-label={h.pillars.label} {...fb("home.pillars")}>
        <Container>
          <ul className="aicc-pillars__list">
            {([["a", "#demo", Compass], ["b", "#workspace", SlidersHorizontal], ["c", "#demo", ShieldCheck]] as const).map(([k, href, Icon]) => (
              <li key={k}>
                {/* the three outcomes are not a sequence, so they carry an icon each, not 1-2-3 */}
                <span className="aicc-pillars__n" aria-hidden="true"><Icon size={18} /></span>
                <div>
                  <h2 className="aicc-pillars__title">{h.pillars[k].title}</h2>
                  <p>{h.pillars[k].body}</p>
                  <a className="aicc-link aicc-pillars__link" href={href} {...(k === "b" ? { "data-aicc-tab": "ws-t-control" } : {})}>
                    {h.pillars[k].link}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 1c. Visual proof, part 1: where shoppers see the recommendations (product page and cart) */}

      {/* 2. Visual proof, part 2 and the core differentiator: what each recommendation is based on, from the shopper's side and from yours */}
      <FbtSection locale={locale} t={t}>
        <div className="aicc-versus" role="group" aria-label={h.demo.versusLabel} {...fb("home.demo")}>
          <div className="aicc-versus__side" data-side="shopper">
            <h3>{h.demo.shopper.title}</h3>
            <p>{h.demo.shopper.body}</p>
          </div>
          <div className="aicc-versus__side" data-side="merchant">
            <h3>{h.demo.merchant.title}</h3>
            <p>{h.demo.merchant.body}</p>
          </div>
        </div>
      </FbtSection>

      {/* 3. One premium workspace: understand, control, find opportunities, ask Reco (replaces the standalone dashboard, Control and Meet Reco sections) */}
      <Section id="workspace" tone="sunken" labelledBy="workspace-title" fb={fb("home.workspace")} className="aicc-workspace">
        <Container>
          <SectionHeading id="workspace-title" title={w.title} lead={w.lead} />
          <p className="aicc-connector">
            <span className="aicc-connector__thumb" aria-hidden="true"><Coffee size={18} /></span>
            <span {...tx("home.connectorNote")}>{h.connectorNote}</span>
            <a className="aicc-link" href="#demo">{w.connectorLink}</a>
          </p>
          <Tabs
            id="ws"
            label={w.tabsLabel}
            tabs={[
              {
                key: "understand", label: w.understand.tab, title: w.understand.title,
                children: (
                  <>
                    <p className="aicc-lead aicc-tabs__lead">{w.understand.lead}</p>
                    <DashPreview locale={locale} t={t} widget />
                    <p className="aicc-muted aicc-small aicc-tabs__note">{w.understand.note}</p>
                  </>
                ),
              },
              {
                key: "control", label: w.control.tab, title: w.control.title,
                children: (
                  <>
                    <p className="aicc-lead aicc-tabs__lead"><Lb text={w.control.lead} locale={locale} /></p>
                    <RulesDemo locale={locale} t={t} />
                    <p className="aicc-muted aicc-small aicc-tabs__note">{w.control.note}</p>
                    <p><LocaleLink locale={locale} route="product" hash="control" className="aicc-link">{w.control.link}</LocaleLink></p>
                  </>
                ),
              },
              {
                key: "insights", label: w.insights.tab, title: w.insights.title,
                children: (
                  <>
                    <p className="aicc-lead aicc-tabs__lead">{w.insights.lead}</p>
                    <InsightsPreview locale={locale} t={t} />
                    <p className="aicc-muted aicc-small aicc-tabs__note">{w.insights.note}</p>
                  </>
                ),
              },
              {
                key: "ask", label: w.ask.tab, title: w.ask.title,
                children: (
                  <>
                    <p className="aicc-lead aicc-tabs__lead">{w.ask.lead}</p>
                    <p className="aicc-tabs__detail">{w.ask.detail}</p>
                    <div className="aicc-askrow">
                      <div className="aicc-reco-figure aicc-reco-figure--small">
                        <RecoImage pose="thinking" sizes="(min-width: 62rem) 200px, 40vw" displayWidth={170} />
                      </div>
                      <RecoAskPanel locale={locale} t={t} />
                    </div>
                    <p className="aicc-muted aicc-small aicc-tabs__note">{w.ask.note}</p>
                    <p><LocaleLink locale={locale} route="product" hash="ask" className="aicc-link">{w.ask.link}</LocaleLink></p>
                  </>
                ),
              },
            ]}
          />
        </Container>
      </Section>

      {/* 3b. Depth, later: why recommendations start from the basket (order history, evidence, safe fallbacks) */}
      <Section id="why" tone="surface" labelledBy="why-title" fb={fb("home.why")}>
        <Container>
          <SectionHeading id="why-title" title={h.why.title} lead={h.why.lead} />
          <Strip ctx={ctx} items={[h.why.points.intent, h.why.points.evidence, h.why.points.fallback]} />
          <p style={{ marginBlockStart: "1.5rem" }}>
            <LocaleLink locale={locale} route="product" hash="how-decided" className="aicc-link">{h.why.link}</LocaleLink>
          </p>
        </Container>
      </Section>

      {/* 4. How it works */}
      <Section id="how-it-works" tone="sunken" labelledBy="how-title" fb={fb("home.how")}>
        <Container>
          <SectionHeading id="how-title" title={h.how.title} lead={h.how.lead} />
          <Track items={[h.how.steps.connect, h.how.steps.learn, h.how.steps.recommend]} />
          <div className="aicc-loopband aicc-loopband--inline">
            <Loop
              locale={locale}
              t={t}
              links={[
                "#how-it-works",
                "#why",
                "#demo",
                { href: "#workspace", tab: "ws-t-understand" },
                { href: "#workspace", tab: "ws-t-insights" },
                { href: "#workspace", tab: "ws-t-control" },
                "#how-it-works",
              ]}
            />
          </div>
        </Container>
      </Section>

      {/* 5. Store safety */}
      <Section tone="surface" labelledBy="safety-title" fb={fb("home.safety")}>
        <Container>
          <SectionHeading id="safety-title" title={h.safety.title} lead={h.safety.lead} />
          <div className="aicc-twocol aicc-twocol--even">
            <ul className="aicc-lines aicc-lines--big">
              {(["a", "b", "c", "d"] as const).map((k) => (
                <li key={k}><Check size={22} aria-hidden="true" /><span>{h.safety.points[k]}</span></li>
              ))}
            </ul>
            <div className="aicc-stackgap">
              <Flow locale={locale} t={t} kind="order" />
              <Flow locale={locale} t={t} kind="down" />
            </div>
          </div>
          <p className="aicc-muted aicc-small" style={{ marginBlockStart: "1.5rem", maxInlineSize: "52rem" }}>{h.safety.supporting}</p>
          <p style={{ marginBlockStart: "0.75rem" }}>
            <LocaleLink locale={locale} route="data-and-trust" className="aicc-link">{h.safety.link}</LocaleLink>
            {" · "}
            <LocaleLink locale={locale} route="product" hash="safety" className="aicc-link">{h.safety.more}</LocaleLink>
          </p>
        </Container>
      </Section>

      {/* 6. Pricing, value first. P40: a self-service build has its own section (the premium pricing block: header, three plan cards, the ONE launch panel; src/components/ss/SsPlans.tsx); the ordinary section below is the P39 one, untouched (OFF builds are byte-identical) */}
      {SS_ON ? (
      <Section tone="sunken" labelledBy="pricing-title" fb={fb("home.pricing")}>
        <Container>
          <SsPricing locale={locale} t={t} titleId="pricing-title" />
          {EA_ON ? (
            /* the ordinary after-trial view keeps the two confidence lines (without the guarantee line), exactly as the launch-offer build does */
            <div data-ea-after="">
              <ul className="aicc-pricing-confidence" {...fb("home.pricing")}>
                <li>{R(h.pricing.confidence.price)}</li>
                <li>{h.pricing.confidence.renewal}</li>
              </ul>
            </div>
          ) : confidence}
          <p style={{ marginBlockStart: "1rem" }}>
            <LocaleLink locale={locale} route="pricing" className="aicc-link">{h.pricing.link}</LocaleLink>
          </p>
        </Container>
      </Section>
      ) : (
      <Section tone="sunken" labelledBy="pricing-title" fb={fb("home.pricing")}>
        <Container>
          <SectionHeading id="pricing-title" title={h.pricing.title} lead={h.pricing.lead} />
          <div className="aicc-plans">
            {PLANS.map((p) => (
              <PricingCard
                key={p.id}
                id={p.id}
                name={t.pricing.plans[p.id].name}
                price={p.price}
                locale={locale}
                storesLabel={p.stores === 1 ? t.common.plan.oneStore : t.common.plan.upToStores.replace("{n}", String(p.stores))}
                fit={t.pricing.plans[p.id].fit}
                perMonth={t.common.plan.perMonth}
                trial={t.common.trial}
                features={[]}
                cta={t.common.plan.choose.replace("{plan}", t.pricing.plans[p.id].name)}
                soon={t.common.soon.label}
                compact
                ea={t.ea.plan}
                demoLabel={h.hero.ctaDemo}
              />
            ))}
          </div>
          {/* P34: while the offer is live the owner's three support lines replace this list (its 14-day guarantee line is hidden while the product is free); it returns after the end date.
               An ordinary build renders exactly the old single list (byte-identical pages). */}
          {EA_ON ? (
            <>
              {/* P36: ONE plain line under the cards while requests are not open */}
              <EaStatusNote locale={locale} t={t} />
              <p className="aicc-small" data-ea-live style={{ marginBlockStart: "0.75rem", textAlign: "center" }} {...tx("ea.section")}>
                <LocaleLink locale={locale} route="pricing" hash="early-access" className="aicc-link">{t.ea.section.link}</LocaleLink>
              </p>
              {/* review P34-6: the ended view gets the list back WITHOUT the guarantee line: a campaign build never carries it in the DOM (like the cards) */}
              <div data-ea-after="">
                <ul className="aicc-pricing-confidence" {...fb("home.pricing")}>
                  <li>{R(h.pricing.confidence.price)}</li>
                  <li>{h.pricing.confidence.renewal}</li>
                </ul>
              </div>
            </>
          ) : confidence}
          <p style={{ marginBlockStart: "1rem" }}>
            <LocaleLink locale={locale} route="pricing" className="aicc-link">{h.pricing.link}</LocaleLink>
          </p>
        </Container>
      </Section>
      )}

      {/* 7. FAQ */}
      <Section tone="surface" labelledBy="questions-title" fb={fb("home.questions")}>
        <Container narrow>
          <SectionHeading id="questions-title" title={h.questions.title} lead={h.questions.lead} />
          <Faq locale={locale} t={t} page="home" />
          <p style={{ marginBlockStart: "1.5rem" }}>
            <LocaleLink locale={locale} route="questions" className="aicc-link"><Fb locale={locale} k="common.seeAllQuestions">{t.common.seeAllQuestions}</Fb></LocaleLink>
          </p>
        </Container>
      </Section>

      {/* 8. Final CTA (no mascot here) */}
      <Section tone="inverse" labelledBy="final-title" fb={fb("home.final")}>
        <Container>
          <div className="aicc-final">
            <div className="aicc-stack aicc-stack--lg">
              <h2 id="final-title" className="aicc-h2">{h.final.title}</h2>
              {EA_ON ? (
                <div className="aicc-stack aicc-stack--lg" data-ea-live>
                  {SS_ON ? null : <EaClosingLead locale={locale} t={t} />}
                  {SS_ON ? (
                    /* P37: the self-service sign-up is the primary band action; Try Live Demo and See Pricing stay */
                    <SsBand locale={locale} t={t}>
                      {demoCta(SS_INITIAL === "link" ? "secondary" : "primary")}
                      <Button href={localePath(locale, "pricing")} variant="ghost" size="lg" {...tx("common.seePricing")}>{t.common.seePricing}</Button>
                    </SsBand>
                  ) : (
                  <div className="aicc-hero-actions">
                    {EA_OPEN ? <EaCta locale={locale} t={t} variant="primary" /> : null}
                    {demoCta(EA_OPEN ? "secondary" : "primary")}
                    <Button href={localePath(locale, "pricing")} variant="ghost" size="lg" {...tx("common.seePricing")}>{t.common.seePricing}</Button>
                  </div>
                  )}
                </div>
              ) : null}
              {SS_ON && !EA_ON ? (
                <SsBand locale={locale} t={t}>
                  <Button href={localePath(locale, "pricing")} variant="ghost" size="lg" {...tx("common.seePricing")}>{t.common.seePricing}</Button>
                </SsBand>
              ) : (
              <div className="aicc-stack aicc-stack--lg" {...(EA_ON ? { "data-ea-after": "" } : {})}>
                {COMMERCE_OPEN ? <p className="aicc-lead">{h.final.body}</p> : <p className="aicc-lead" {...tx("common.soon.band")}>{t.common.soon.band}</p>}
                <p className="aicc-lead aicc-lead--sub">{R(h.final.billing)}</p>
                {COMMERCE_OPEN ? (
                  <div className="aicc-hero-actions">
                    <Button href={getStartedHref(locale)} variant="primary" size="lg" {...tx("common.getStarted")}>
                      {t.common.getStarted}
                      {arrow}
                    </Button>
                    <Button href={localePath(locale, "pricing")} variant="ghost" size="lg" {...tx("common.seePricing")}>
                      {t.common.seePricing}
                    </Button>
                  </div>
                ) : (
                  <SoonBandActions locale={locale} t={t} />
                )}
              </div>
              )}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
