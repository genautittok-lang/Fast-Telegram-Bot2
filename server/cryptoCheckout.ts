import type { Pool, PoolClient } from "pg";
import { CRYPTO_PLAN_PRICES_USD, type PaidPlan } from "../shared/planCatalog";

export type CryptoPeriod = "monthly" | "yearly";
export type CheckoutScope = { userId: number; tier: PaidPlan; period: CryptoPeriod };
type Invoice = {
  invoice_id: number; status: string; fiat?: string; amount: string;
  payload?: string; expiration_date?: string; created_at?: string;
  bot_invoice_url?: string; mini_app_invoice_url?: string; web_app_invoice_url?: string;
};
type PaymentRow = { id: number; invoice_id: string };
type OpenCheckout = { status: "active"; payUrl: string; expiresAt: number; invoiceId: number; paymentId: number };
type Checkout = OpenCheckout | { status: "unavailable" | "processing" };
const invoiceLifetime = 600;
const cents = (amount: number | string) => Math.round(Number(amount) * 100);
const amountFor = ({ tier, period }: CheckoutScope) => CRYPTO_PLAN_PRICES_USD[tier][period];

function providerLink(invoice: Invoice) {
  for (const link of [invoice.bot_invoice_url, invoice.mini_app_invoice_url, invoice.web_app_invoice_url]) {
    if (!link) continue;
    try {
      const url = new URL(link);
      if (url.protocol === "https:" && !url.username && !url.password && !url.port &&
          ["t.me", "pay.crypt.bot", "pay.send.tg"].includes(url.hostname)) return url.href;
    } catch { /* ignore malformed provider links */ }
  }
}

export function inspectCryptoInvoice(invoice: Invoice, row: PaymentRow, scope: CheckoutScope, now = Date.now()): Checkout {
  if (String(invoice.invoice_id) !== row.invoice_id || invoice.fiat !== "USD" ||
      cents(invoice.amount) !== cents(amountFor(scope))) return { status: "unavailable" };
  let meta;
  try { meta = JSON.parse(invoice.payload || "{}"); } catch { return { status: "unavailable" }; }
  if (!meta || meta.type || meta.paymentId !== row.id || meta.userId !== scope.userId ||
      meta.tier !== scope.tier || meta.period !== scope.period) return { status: "unavailable" };
  if (invoice.status === "paid") return { status: "processing" };
  if (invoice.status !== "active") return { status: "unavailable" };

  const expiresAt = invoice.expiration_date
    ? Date.parse(invoice.expiration_date)
    : Date.parse(invoice.created_at || "") + invoiceLifetime * 1000;
  const payUrl = providerLink(invoice);
  if (!payUrl || !Number.isFinite(expiresAt) || expiresAt <= now) return { status: "unavailable" };
  return { status: "active", payUrl, expiresAt, invoiceId: invoice.invoice_id, paymentId: row.id };
}

async function callProvider(token: string, method: "getInvoices" | "createInvoice", params: object) {
  const response = await fetch(`https://pay.crypt.bot/api/${method}`, {
    method: "POST",
    headers: { "Crypto-Pay-API-Token": token, "Content-Type": "application/json" },
    body: JSON.stringify(params),
    signal: AbortSignal.timeout(6000),
  });
  const result = await response.json();
  if (!response.ok || !result.ok || !result.result) throw new Error("Crypto Pay unavailable");
  return result.result;
}

type Queryable = Pick<PoolClient, "query">;

export async function findCryptoCheckout(db: Queryable, token: string, scope: CheckoutScope): Promise<Checkout> {
  const { rows } = await db.query<PaymentRow>(
    `SELECT id, invoice_id FROM ds_payments
      WHERE user_id = $1 AND tier = $2 AND period = $3 AND amount_usdt = $4
        AND status = 'pending' AND invoice_id ~ '^[0-9]+$'
        AND created_at >= NOW() - INTERVAL '30 minutes'
      ORDER BY id DESC LIMIT 20`,
    [scope.userId, scope.tier, scope.period, amountFor(scope)]
  );
  if (!rows.length) return { status: "unavailable" };
  const result = await callProvider(token, "getInvoices", { invoice_ids: rows.map(row => row.invoice_id).join(",") });
  const invoices: Invoice[] = Array.isArray(result) ? result : result.items;
  if (!Array.isArray(invoices)) throw new Error("Unexpected Crypto Pay response");
  let active: OpenCheckout | undefined;
  for (const row of rows) {
    const invoice = invoices.find(item => String(item.invoice_id) === row.invoice_id);
    if (!invoice) continue;
    const state = inspectCryptoInvoice(invoice, row, scope);
    if (state.status === "processing") return state;
    if (state.status === "active" && !active) active = state;
  }
  return active || { status: "unavailable" };
}

export async function openCryptoCheckout(pool: Pool, token: string, scope: CheckoutScope, resumeOnly: boolean) {
  const db = await pool.connect();
  let destroy = false;
  try {
    await db.query("BEGIN");
    // Prevent simultaneous new invoices from the web and bot for the same account.
    const { rows: [lock] } = await db.query<{ locked: boolean }>(
      "SELECT pg_try_advisory_xact_lock(28563, $1::integer) AS locked", [scope.userId]
    );
    if (!lock.locked) {
      await db.query("ROLLBACK");
      return { status: "busy" } as const;
    }
    const current = await findCryptoCheckout(db, token, scope);
    if (current.status !== "unavailable" || resumeOnly) {
      await db.query("COMMIT");
      return { ...current, reused: current.status === "active" };
    }

    const amount = amountFor(scope);
    const { rows: [{ id }] } = await db.query<{ id: number }>(
      `INSERT INTO ds_payments (user_id, tier, period, amount_usdt, status)
       VALUES ($1, $2, $3, $4, 'pending') RETURNING id`,
      [scope.userId, scope.tier, scope.period, amount]
    );
    const invoice: Invoice = await callProvider(token, "createInvoice", {
      currency_type: "fiat", fiat: "USD", amount: String(amount),
      description: `DARKSHARE ${scope.tier} (${scope.period}) - Payment #${id}`,
      payload: JSON.stringify({
        ...scope, paymentId: id,
        requests: scope.tier === "PRO" ? 50 : 500,
        periodDays: scope.period === "yearly" ? 365 : 30,
      }),
      expires_in: invoiceLifetime,
    });
    const row = { id, invoice_id: String(invoice.invoice_id) };
    const output = inspectCryptoInvoice(invoice, row, scope);
    if (output.status !== "active" || !Number.isSafeInteger(invoice.invoice_id)) throw new Error("Invalid Crypto Pay invoice");
    await db.query("UPDATE ds_payments SET invoice_id = $1 WHERE id = $2", [row.invoice_id, id]);
    await db.query("COMMIT");
    return { ...output, reused: false } as const;
  } catch (error) {
    try { await db.query("ROLLBACK"); } catch { destroy = true; }
    throw error;
  } finally { db.release(destroy); }
}
