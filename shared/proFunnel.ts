export const PRO_FUNNEL_STEPS = [
  "web_free_result", "bot_free_result",
  "web_pro_checkout", "bot_pro_checkout",
  "web_pro_invoice", "bot_pro_invoice",
] as const;

export type ProFunnelStep = (typeof PRO_FUNNEL_STEPS)[number];
export type ProFunnelCounts = Record<ProFunnelStep, number>;
export interface ProFunnelSnapshot {
  days: 7;
  counts: ProFunnelCounts;
  approvedProOrders: number;
}

export function toProFunnelCounts(rows: readonly { step: unknown; count: unknown }[]): ProFunnelCounts {
  const result: ProFunnelCounts = {
    web_free_result: 0, bot_free_result: 0, web_pro_checkout: 0, bot_pro_checkout: 0,
    web_pro_invoice: 0, bot_pro_invoice: 0,
  };
  for (const { step, count } of rows) {
    if (typeof step !== "string" || !PRO_FUNNEL_STEPS.includes(step as ProFunnelStep)) continue;
    const value = typeof count === "number" || (typeof count === "string" && /^\d+$/.test(count)) ? Number(count) : NaN;
    if (Number.isSafeInteger(value) && value >= 0) result[step as ProFunnelStep] = value;
  }
  return result;
}
