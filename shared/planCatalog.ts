// Canonical amounts for Crypto Pay; keep these in sync with what invoices charge.
// Telegram Stars are a separate currency and are never quoted as an exact USD amount.
export const CRYPTO_PLAN_PRICES_USD = {
  PRO: { monthly: 10, yearly: 100 },
  ENTERPRISE: { monthly: 35, yearly: 349 },
  GROUPS: { monthly: 55, yearly: 549 },
} as const;

export const TELEGRAM_PLAN_PRICES_STARS = {
  PRO: { monthly: 500, yearly: 5000 },
  ENTERPRISE: { monthly: 1750, yearly: 17500 },
  GROUPS: { monthly: 2750, yearly: 27500 },
} as const;

export type PaidPlan = keyof typeof CRYPTO_PLAN_PRICES_USD;

export const monthlyPlanUsd = (plan: PaidPlan) => `$${CRYPTO_PLAN_PRICES_USD[plan].monthly}`;

export const ANONYMOUS_DAILY_CHECKS = 3;
export const SIGNUP_BONUS_CHECKS = 5;
export const PLAN_DAILY_CHECKS: Readonly<Record<string, number>> = {
  FREE: 1,
  PRO: 50,
  ENTERPRISE: Infinity,
  GROUPS: Infinity,
};

export const SINGLE_AUDIT_USD = 3;
export const SINGLE_AUDIT_CHECKS = 5;

export function discountedUsd(amount: number, percent: number) {
  return Math.round(amount * (1 - percent / 100) * 100) / 100;
}
