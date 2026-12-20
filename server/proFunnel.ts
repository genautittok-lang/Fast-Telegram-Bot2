import { pool } from "./db";
import { toProFunnelCounts, type ProFunnelSnapshot, type ProFunnelStep } from "../shared/proFunnel";

export const PRO_FUNNEL_TABLE_SQL = `
  CREATE TABLE IF NOT EXISTS ds_pro_funnel_daily (
    day date NOT NULL,
    step text NOT NULL CHECK (step IN ('web_free_result', 'bot_free_result', 'web_pro_checkout', 'bot_pro_checkout', 'web_pro_invoice', 'bot_pro_invoice')),
    count bigint NOT NULL DEFAULT 0 CHECK (count >= 0),
    PRIMARY KEY (day, step)
  )
`;

let pending = 0;

// Observability is best-effort. No user identifiers, input targets, or payment
// details are stored here. A stalled DB must not stall results or checkout.
export function countProStep(step: ProFunnelStep) {
  if (!pool || pending >= 32) return;
  pending++;
  void pool.query(
    `INSERT INTO ds_pro_funnel_daily (day, step, count)
     VALUES ((NOW() AT TIME ZONE 'UTC')::date, $1, 1)
     ON CONFLICT (day, step) DO UPDATE SET count = ds_pro_funnel_daily.count + 1`,
    [step],
  ).catch(() => {
    // Drop analytics events on failure rather than retrying user actions.
  }).finally(() => { pending--; });
}

export async function readProFunnel(): Promise<ProFunnelSnapshot> {
  if (!pool) throw new Error("Metrics require the database");
  const { rows } = await pool.query(`
    SELECT step, SUM(count)::bigint AS count
    FROM ds_pro_funnel_daily
    WHERE day >= (NOW() AT TIME ZONE 'UTC')::date - 6
      AND day <= (NOW() AT TIME ZONE 'UTC')::date
    GROUP BY step
    UNION ALL
    SELECT 'approved_pro_orders', COUNT(*)::bigint
    FROM ds_payments
    WHERE UPPER(tier) = 'PRO' AND status = 'approved'
      AND created_at >= (NOW() AT TIME ZONE 'UTC')::date - 6
      AND created_at < (NOW() AT TIME ZONE 'UTC')::date + 1
  `);
  const orders = Number(rows.find((row) => row.step === "approved_pro_orders")?.count ?? 0);
  return { days: 7, counts: toProFunnelCounts(rows), approvedProOrders: orders };
}
