import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { POST_CHECK_PRO_PATH, checkToCheckoutCopy, normalizeGuestCheckTarget, shouldOfferPro } from "./checkToCheckout";
import { checkoutPath, parseCheckoutIntent } from "../client/src/lib/checkoutIntent";

test("a full pasted link becomes a domain check, without path, login, query or fragment", () => {
  assert.equal(normalizeGuestCheckTarget(" https://example.com/payment?ref=demo#page "), "example.com");
  assert.equal(normalizeGuestCheckTarget("https://user:pass@example.com/checkout"), "example.com");
  assert.equal(normalizeGuestCheckTarget(" contact@example.com "), "contact@example.com");
  assert.equal(normalizeGuestCheckTarget(" 203.0.113.1 "), "203.0.113.1");
});

test("only guest and Free users are offered PRO after a result", () => {
  assert.equal(shouldOfferPro(undefined), true);
  assert.equal(shouldOfferPro("free"), true);
  for (const tier of ["PRO", "ENTERPRISE", "GROUPS"]) assert.equal(shouldOfferPro(tier), false);
  assert.equal(POST_CHECK_PRO_PATH, "/pricing?plan=PRO&src=check");
  assert.match(checkToCheckoutCopy("uk").pro, /50/);
});

test("continue after sign-in preserves the selected product and period, not arbitrary URLs", () => {
  const now = 1_000_000;
  const parse = (input: unknown) => parseCheckoutIntent(JSON.stringify(input), now);
  const intent = parse({ kind: "subscription", plan: "PRO", yearly: true, at: now - 1 });
  assert.ok(intent);
  assert.equal(checkoutPath(intent), "/pricing?plan=PRO&period=yearly");
  const audit = parse({ kind: "audit", at: now });
  assert.ok(audit);
  assert.equal(checkoutPath(audit), "/pricing?single=1");
  assert.equal(parse({ kind: "subscription", plan: "https://example.com", yearly: false, at: now }), null);
  assert.equal(parse({ kind: "subscription", plan: "PRO", yearly: false, at: now - 900_001 }), null);
  assert.equal(parse({ kind: "audit", at: now + 1 }), null);
  assert.equal(parseCheckoutIntent("not json", now), null);
});

test("result buttons open checkout without calling a payment provider automatically", () => {
  const bot = readFileSync(new URL("../server/bot.ts", import.meta.url), "utf8");
  const home = readFileSync(new URL("../client/src/pages/Home.tsx", import.meta.url), "utf8");
  const app = readFileSync(new URL("../client/src/App.tsx", import.meta.url), "utf8");
  assert.match(bot, /cb\(flow\.buy, "bot_pay_tier_PRO"/);
  assert.match(home, /setResult\(data as QuickCheckResponse\)/);
  assert.match(home, /href=\{isAuthenticated \? POST_CHECK_PRO_PATH : "\/login"\}/);
  assert.match(home, /rememberCheckout\(\{ kind: "subscription", plan: "PRO", yearly: false \}\)/);
  assert.doesNotMatch(home, /<PromoBar|expiresIn:.*Результат/);
  assert.match(app, /location !== "\/dashboard" \|\| !isAuthenticated \|\| requiresTwoFactor/);
});
