import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PRO_FUNNEL_STEPS, toProFunnelCounts } from "./proFunnel";

test("aggregate rows use only known steps and coerce safe database count strings", () => {
  const counts = toProFunnelCounts([
    { step: "web_free_result", count: "20" },
    { step: "bot_free_result", count: 11 },
    { step: "web_pro_checkout", count: 4 },
    { step: "bot_pro_invoice", count: "-2" },
    { step: "unknown_step", count: 999 },
    { step: "__proto__", count: 100 },
  ]);
  assert.equal(counts.web_free_result, 20);
  assert.equal(counts.bot_free_result, 11);
  assert.equal(counts.web_pro_checkout, 4);
  assert.equal(counts.bot_pro_checkout, 0);
  assert.equal(counts.bot_pro_invoice, 0);
  assert.deepEqual(Object.keys(counts).sort(), [...PRO_FUNNEL_STEPS].sort());
});

test("collector writes aggregate-only values and the routes require appropriate authentication", () => {
  const source = readFileSync(new URL("../server/proFunnel.ts", import.meta.url), "utf8");
  const routes = readFileSync(new URL("../server/routes.ts", import.meta.url), "utf8");
  assert.match(source, /INSERT INTO ds_pro_funnel_daily \(day, step, count\)/);
  assert.match(source, /ON CONFLICT \(day, step\) DO UPDATE/);
  assert.match(source, /UPPER\(tier\) = 'PRO' AND status = 'approved'/);
  assert.match(routes, /app\.get\("\/api\/admin\/pro-funnel", requireAdmin,/);
  assert.match(routes, /app\.post\("\/api\/metrics\/pro-checkout", loadUser, requireAuth,/);
  assert.doesNotMatch(source, /\b(user_id|username|target|tx_hash|invoice_id)\b/);
});
