import assert from "node:assert/strict";
import { test } from "node:test";
import {
  ANONYMOUS_DAILY_CHECKS, CRYPTO_PLAN_PRICES_USD, PLAN_DAILY_CHECKS, SIGNUP_BONUS_CHECKS,
  SINGLE_AUDIT_CHECKS, SINGLE_AUDIT_USD, TELEGRAM_PLAN_PRICES_STARS, discountedUsd, monthlyPlanUsd,
} from "./planCatalog";
import { translations } from "../server/i18n";
import { resolveSeo } from "../client/src/lib/seoConfig";

test("keeps the existing Crypto Pay and Telegram Stars charge amounts", () => {
  assert.deepEqual(CRYPTO_PLAN_PRICES_USD, {
    PRO: { monthly: 10, yearly: 100 },
    ENTERPRISE: { monthly: 35, yearly: 349 },
    GROUPS: { monthly: 55, yearly: 549 },
  });
  assert.deepEqual(TELEGRAM_PLAN_PRICES_STARS, {
    PRO: { monthly: 500, yearly: 5000 },
    ENTERPRISE: { monthly: 1750, yearly: 17500 },
    GROUPS: { monthly: 2750, yearly: 27500 },
  });
  assert.equal(discountedUsd(CRYPTO_PLAN_PRICES_USD.PRO.monthly, 50), 5);
  assert.equal(discountedUsd(CRYPTO_PLAN_PRICES_USD.ENTERPRISE.yearly, 17), 289.67);
});

test("shows the advertised monthly Crypto Pay amounts in SEO and every bot locale", () => {
  const title = resolveSeo("/pricing").title;
  for (const [plan, key] of [["PRO", "pro"], ["ENTERPRISE", "enterprise"], ["GROUPS", "groups"]] as const) {
    const display = monthlyPlanUsd(plan);
    assert.ok(title.includes(display));
    for (const locale of Object.values(translations)) assert.ok(locale.upgrade[key].includes(display));
  }
});

test("keeps guest scans, signup bonus, daily limits and audit credits separate", () => {
  assert.equal(ANONYMOUS_DAILY_CHECKS, 3);
  assert.equal(SIGNUP_BONUS_CHECKS, 5);
  assert.deepEqual(PLAN_DAILY_CHECKS, { FREE: 1, PRO: 50, ENTERPRISE: Infinity, GROUPS: Infinity });
  assert.equal(SINGLE_AUDIT_USD, 3);
  assert.equal(SINGLE_AUDIT_CHECKS, 5);
});
