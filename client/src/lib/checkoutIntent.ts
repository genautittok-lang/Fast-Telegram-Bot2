import { isPaidPlan } from "@shared/checkToCheckout";
import type { PaidPlan } from "@shared/planCatalog";

const KEY = "darkshare.checkout-intent";
const TTL = 15 * 60 * 1000;

type CheckoutIntent =
  | { kind: "subscription"; plan: PaidPlan; yearly: boolean }
  | { kind: "audit" };

export function checkoutPath(intent: CheckoutIntent): string {
  if (intent.kind === "audit") return "/pricing?single=1";
  return `/pricing?plan=${intent.plan}${intent.yearly ? "&period=yearly" : ""}`;
}

export function parseCheckoutIntent(raw: string, now: number): CheckoutIntent | null {
  try {
    const value = JSON.parse(raw);
    if (!value || typeof value.at !== "number" || !Number.isFinite(value.at) || value.at > now || now - value.at > TTL) return null;
    if (value.kind === "audit") return { kind: "audit" };
    if (value.kind === "subscription" && isPaidPlan(value.plan) && typeof value.yearly === "boolean") {
      return { kind: "subscription", plan: value.plan, yearly: value.yearly };
    }
  } catch {}
  return null;
}

export function rememberCheckout(intent: CheckoutIntent) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ ...intent, at: Date.now() }));
  } catch {}
}

export function takeCheckout(): string | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    const intent = raw ? parseCheckoutIntent(raw, Date.now()) : null;
    return intent ? checkoutPath(intent) : null;
  } catch {
    return null;
  }
}
