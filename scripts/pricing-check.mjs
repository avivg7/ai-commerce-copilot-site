// npm run pricing:check: prices/limits must equal the accepted monthly values, facts.json, and (only when a monthly fixture is given) the Control Plane catalog.
import fs from "node:fs";
import { loadTs, loadDictionaries } from "./lib/load.mjs";

// Owner decision (final): monthly USD, one subscription per account. Cents are exact integers, never floats.
const ACCEPTED = { solo: { cents: 999, stores: 1 }, growth: { cents: 1999, stores: 2 }, scale: { cents: 4999, stores: 10 } };
// The Control Plane catalog is NOT read by default: the old default (launch-integration bootstrap-commercial-products.php) holds the retired annual catalog and the monthly Control Plane
// work lives in another worktree. Point AICC_BOOTSTRAP_PHP at a bootstrap file or fixture whose plan rows carry 'plan_code', 'price' (USD per month, decimals allowed) and 'activation_limit'
// to compare; without it the check says so instead of comparing against a stale file. Expected source: docs/monthly-site-facts.md.
const BOOTSTRAP = process.env.AICC_BOOTSTRAP_PHP || "";

const { PLANS, CURRENCY, BILLING_INTERVAL, TRIAL_DAYS, COMMISSION } = await loadTs("src/data/plans.ts");
const errors = [];

for (const [id, want] of Object.entries(ACCEPTED)) {
  const p = PLANS.find((x) => x.id === id);
  if (!p) { errors.push(`plan "${id}" missing from src/data/plans.ts`); continue; }
  if (p.priceCents !== want.cents) errors.push(`${id}: priceCents ${p.priceCents} != accepted ${want.cents}`);
  if (Math.round(p.price * 100) !== p.priceCents) errors.push(`${id}: price ${p.price} does not equal priceCents ${p.priceCents}`);
  if (p.stores !== want.stores) errors.push(`${id}: stores ${p.stores} != accepted ${want.stores}`);
}
if (PLANS.length !== 3) errors.push(`expected exactly 3 plans, found ${PLANS.length}`);
if (CURRENCY !== "USD") errors.push(`currency ${CURRENCY} != USD`);
if (BILLING_INTERVAL !== "month") errors.push(`billing interval ${BILLING_INTERVAL} != month`);
if (TRIAL_DAYS !== 30) errors.push(`trial ${TRIAL_DAYS} != 30 days`);
if (COMMISSION !== "none") errors.push(`commission ${COMMISSION} != none`);
const fmt = (c) => (c / 100).toFixed(2);
console.log("accepted values   :", Object.entries(ACCEPTED).map(([k, v]) => `${k} $${fmt(v.cents)}/mo/${v.stores}`).join("  "));
console.log("src/data/plans.ts :", PLANS.map((p) => `${p.id} $${fmt(p.priceCents)}/mo/${p.stores}`).join("  "));

// facts.json (shared with the Control Plane theme) is generated from plans.ts
{
  const facts = JSON.parse(fs.readFileSync(new URL("../brand/content/facts.json", import.meta.url), "utf8"));
  for (const p of PLANS) {
    const f = facts.plans.find((x) => x.id === p.id);
    if (!f) errors.push(`facts.json has no plan "${p.id}"`);
    else if (f.priceCents !== p.priceCents || f.price !== p.price || f.stores !== p.stores) errors.push(`facts.json ${p.id} differs from plans.ts (run npm run facts:build)`);
  }
  if (facts.plans.length !== PLANS.length) errors.push("facts.json lists a different number of plans than plans.ts");
}

if (BOOTSTRAP && fs.existsSync(BOOTSTRAP)) {
  const phpAll = fs.readFileSync(BOOTSTRAP, "utf8");
  // The bootstrap also seeds the LEGACY annual products (same plan code "solo"): only the MONTHLY CATALOG block ($monthly_catalog = array( ... );) is the sellable catalog.
  const at = phpAll.indexOf("$monthly_catalog = array(");
  const php = at >= 0 ? phpAll.slice(at, phpAll.indexOf("\n\t\t);", at) + 1) : "";
  if (!php) errors.push("Control Plane bootstrap has no $monthly_catalog block (the legacy annual catalog alone cannot be compared)");
  const found = {};
  const re = /'plan_code'\s*=>\s*'(\w+)'[\s\S]*?'price'\s*=>\s*'?(\d+(?:\.\d+)?)'?[\s\S]*?'activation_limit'\s*=>\s*(\d+)/g;
  let m;
  while ((m = re.exec(php))) found[m[1]] = { cents: Math.round(Number(m[2]) * 100), stores: Number(m[3]) };
  console.log("Control Plane     :", Object.entries(found).map(([k, v]) => `${k} $${fmt(v.cents)}/${v.stores}`).join("  ") || "(none parsed)");
  for (const p of PLANS) {
    const f = found[p.id];
    if (!f) errors.push(`Control Plane catalog has no plan "${p.id}" (parsed: ${Object.keys(found).join(", ") || "none"})`);
    else {
      if (f.cents !== p.priceCents) errors.push(`${p.id}: site $${fmt(p.priceCents)} != Control Plane $${fmt(f.cents)}`);
      if (f.stores !== p.stores) errors.push(`${p.id}: site ${p.stores} stores != Control Plane ${f.stores}`);
    }
  }
} else {
  console.log(BOOTSTRAP ? `Control Plane catalog file not found (${BOOTSTRAP}); compared to accepted values and facts.json only.` : "Control Plane catalog not compared (AICC_BOOTSTRAP_PHP not set; see docs/monthly-site-facts.md). Compared to accepted values and facts.json only.");
}

// Money format per language: es "US$9.99", ru "$9.99 (USD)", en/he "$9.99". Cents always shown when present.
{
  const { formatPrice, currencySuffix } = await loadTs("src/data/plans.ts");
  const want = { en: "$9.99", he: "$9.99", es: "US$9.99", ru: "$9.99 (USD)" };
  for (const [l, w] of Object.entries(want)) {
    const got = formatPrice(9.99, l) + currencySuffix(l);
    if (got !== w) errors.push(`[${l}] price format "${got}" != "${w}"`);
  }
  console.log("money format      :", Object.keys(want).map((l) => formatPrice(9.99, l) + currencySuffix(l)).join("  "));
}

// No literal price in any dictionary may differ from a plan price (copy uses {priceSolo} etc.).
const dicts = await loadDictionaries();
const prices = new Set(PLANS.map((p) => p.price));
const legalPending = [];
const walk = (o, path, cb) => {
  if (typeof o === "string") cb(o, path);
  else if (Array.isArray(o)) o.forEach((v, i) => walk(v, `${path}[${i}]`, cb));
  else if (o && typeof o === "object") for (const k of Object.keys(o)) walk(o[k], path ? `${path}.${k}` : k, cb);
};
for (const [l, d] of Object.entries(dicts)) {
  walk(d, "", (s, p) => {
    // the counsel-approved legal pages still say "per year / 365 days" until the amendments are approved: reported, listed in docs/monthly-legal-flags.md
    if (/^legal\./.test(p) && /\b(per year|365)\b/.test(s)) { legalPending.push(`[${l}] ${p}`); return; }
    for (const m of s.matchAll(/\$\s?(\d[\d,]*(?:\.\d+)?)/g)) {
      if (!prices.has(Number(m[1].replace(/,/g, "")))) errors.push(`[${l}] ${p}: literal price "$${m[1]}" is not a plan price`);
      else errors.push(`[${l}] ${p}: hard-coded plan price "$${m[1]}"; use {price<Plan>} so plans.ts stays the only source`);
    }
  });
}

if (legalPending.length) console.log(`LEGAL-PENDING: ${legalPending.length} legal.* string(s) still state the retired annual model (per year / 365 days): ${[...new Set(legalPending.map((x) => x.replace(/^\[\w+\] /, "")))].join(", ")}`);
if (errors.length) {
  console.error("\nFAIL pricing:check");
  errors.forEach((e) => console.error("  " + e));
  process.exit(1);
}
console.log("PASS pricing:check");
