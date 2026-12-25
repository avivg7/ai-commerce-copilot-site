// npm run facts:build [-- --check]: the plan-derived part of brand/content/facts.json is GENERATED from src/data/plans.ts (the one place prices live).
//   facts:build          rewrites currency, billingInterval, trialDays, commission and plans[] (id, name, price, priceCents, stores) in facts.json
//   facts:build --check  fails when facts.json differs from what plans.ts says (run by `npm run brand:check`)
// Everything else in facts.json (windows, ranking, banned claims ...) is hand-maintained and untouched.
import fs from "node:fs";
import path from "node:path";
import { loadTs, loadDictionaries, ROOT } from "./lib/load.mjs";

const FILE = path.join(ROOT, "brand/content/facts.json");
const check = process.argv.includes("--check");
const { PLANS, CURRENCY, BILLING_INTERVAL, TRIAL_DAYS, COMMISSION } = await loadTs("src/data/plans.ts");
const dicts = await loadDictionaries();
const facts = JSON.parse(fs.readFileSync(FILE, "utf8"));

const derived = {
  currency: CURRENCY,
  plans: PLANS.map((p) => ({ id: p.id, name: dicts.en.pricing.plans[p.id].name, price: p.price, priceCents: p.priceCents, stores: p.stores, ...(p.featured ? { featured: true } : {}) })),
  billingInterval: BILLING_INTERVAL,
  trialDays: TRIAL_DAYS,
  commission: COMMISSION,
};
const next = { ...facts, ...derived };
const text = JSON.stringify(next, null, 2) + "\n";
const cur = fs.readFileSync(FILE, "utf8");
if (check) {
  if (cur !== text) { console.error("FAIL facts:build --check: brand/content/facts.json is not what src/data/plans.ts generates. Run `npm run facts:build`."); process.exit(1); }
  console.log("facts:build --check: facts.json matches src/data/plans.ts");
} else if (cur !== text) { fs.writeFileSync(FILE, text); console.log("facts:build: wrote brand/content/facts.json"); } else console.log("facts:build: already current");
