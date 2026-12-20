import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { BOT_CHECKOUT_COPY, BOT_PAID_PLANS, botCheckoutPlan } from "./botCheckoutView";
import { TELEGRAM_PLAN_PRICES_STARS, monthlyPlanUsd } from "../shared/planCatalog";

test("each bot tier quotes the existing prices and routes to its own checkout", () => {
  for (const tier of BOT_PAID_PLANS) {
    const plan = botCheckoutPlan(tier, "uk", true);
    assert.equal(plan.crypto?.action, `bot_pay_method_${tier}_crypto`);
    assert.ok(plan.quote.includes(monthlyPlanUsd(tier)));
    assert.ok(plan.quote.includes(String(TELEGRAM_PLAN_PRICES_STARS[tier].monthly)));
    assert.equal(plan.starsAction, `bot_pay_method_${tier}_stars`);
    assert.ok(plan.benefit);
  }
});

test("all five locales quote exact Stars and lead to the same payment action", () => {
  for (const lang of Object.keys(BOT_CHECKOUT_COPY) as (keyof typeof BOT_CHECKOUT_COPY)[]) {
    const plan = botCheckoutPlan("PRO", lang);
    assert.equal(plan.starsAction, "bot_pay_method_PRO_stars");
    assert.equal(plan.quote, "500 Stars");
    assert.ok(plan.benefit.includes("50"));
  }
});

test("language selection opens the dashboard and old entry callbacks still work", () => {
  const bot = readFileSync(new URL("./bot.ts", import.meta.url), "utf8");
  assert.doesNotMatch(bot, /loadGateConfig|checkChannelSub|partnerChannelSubscribed/);
  const languageHandler = bot.slice(bot.indexOf("bot.action(/^lang_/"), bot.indexOf("function generateProgressBar"));
  assert.match(languageHandler, /await showDashboard\(ctx, tgId, true\)/);
  assert.match(bot, /\["enter_panel_first", "bot_partner_gate_check"\]/);
  assert.match(bot, /bot.command\(\["plans", "buy"\]/);
  assert.match(bot, /bot.command\(\["support", "paysupport"\]/);
  assert.doesNotMatch(bot, /\bUAH\b|₴/);
});
