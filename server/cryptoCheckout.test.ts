import test from "node:test";
import assert from "node:assert/strict";
import type { Pool } from "pg";
import { inspectCryptoInvoice, openCryptoCheckout } from "./cryptoCheckout";

const row = { id: 8, invoice_id: "99" };
const scope = { userId: 7, tier: "PRO", period: "monthly" } as const;
const now = Date.parse("2030-01-01T00:00:00Z");
const fixture = {
  invoice_id: 99, status: "active", fiat: "USD", amount: "10.00",
  payload: JSON.stringify({ ...scope, paymentId: row.id }),
  expiration_date: new Date(now + 600_000).toISOString(),
  bot_invoice_url: "https://t.me/CryptoBot?start=invoice-test",
};

test("only opens a live USD invoice that matches the account, order, tier and period", () => {
  const match = inspectCryptoInvoice(fixture, row, scope, now);
  assert.equal(match.status, "active");
  if (match.status === "active") assert.equal(match.expiresAt, now + 600_000);
  for (const candidate of [
    { ...fixture, status: "expired" },
    { ...fixture, expiration_date: new Date(now).toISOString() },
    { ...fixture, expiration_date: "unparseable" },
    { ...fixture, amount: "9" },
    { ...fixture, fiat: "EUR" },
    { ...fixture, invoice_id: 100 },
    { ...fixture, payload: JSON.stringify({ ...scope, period: "yearly", paymentId: row.id }) },
    { ...fixture, payload: JSON.stringify({ ...scope, userId: 6, paymentId: row.id }) },
    { ...fixture, payload: JSON.stringify({ ...scope, tier: "GROUPS", paymentId: row.id }) },
    { ...fixture, payload: JSON.stringify({ ...scope, paymentId: row.id, type: "audit" }) },
    { ...fixture, bot_invoice_url: "https://t.me.example.com/invoice" },
  ]) assert.equal(inspectCryptoInvoice(candidate, row, scope, now).status, "unavailable");
});

function mockPool(initial: typeof row[] = [row], locked = true) {
  const statements: string[] = [];
  const db = {
    query: async (sql: string, values?: unknown[]) => {
      statements.push(sql.trim());
      if (sql.includes("pg_try_advisory_xact_lock")) {
        assert.deepEqual(values, [7]);
        return { rows: [{ locked }] };
      }
      if (sql.includes("SELECT id, invoice_id")) {
        assert.match(sql, /user_id = \$1 AND tier = \$2 AND period = \$3 AND amount_usdt = \$4/);
        assert.deepEqual(values, [7, "PRO", "monthly", 10]);
        return { rows: initial };
      }
      if (sql.includes("INSERT INTO")) {
        assert.deepEqual(values, [7, "PRO", "monthly", 10]);
        return { rows: [{ id: row.id }] };
      }
      if (sql.includes("UPDATE ds_payments")) assert.deepEqual(values, [row.invoice_id, row.id]);
      return { rows: [] };
    },
    release: () => { statements.push("release"); },
  };
  return { statements, pool: { connect: async () => db } as unknown as Pool };
}

test("reuses the same provider invoice without another insert or createInvoice", async t => {
  const { pool, statements } = mockPool();
  const provider = t.mock.method(globalThis, "fetch", async (url, opts) => {
    assert.match(String(url), /getInvoices$/);
    assert.deepEqual(JSON.parse(String(opts?.body)), { invoice_ids: "99" });
    return Response.json({ ok: true, result: { items: [fixture] } });
  });
  const result = await openCryptoCheckout(pool, "test token", scope, true);
  assert.equal(result.status, "active");
  assert.equal("reused" in result && result.reused, true);
  assert.equal(provider.mock.callCount(), 1);
  assert.ok(!statements.some(sql => sql.startsWith("INSERT")));
  assert.deepEqual(statements.slice(-2), ["COMMIT", "release"]);
});

test("expired resume never creates, and provider-paid orders await activation", async t => {
  const provider = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ ok: true, result: { items: [{ ...fixture, status: "paid" }] } }));
  assert.equal((await openCryptoCheckout(mockPool().pool, "test", scope, false)).status, "processing");
  provider.mock.mockImplementation(async () =>
    Response.json({ ok: true, result: { items: [{ ...fixture, status: "expired" }] } }));
  const { pool, statements } = mockPool();
  assert.equal((await openCryptoCheckout(pool, "test", scope, true)).status, "unavailable");
  assert.ok(!statements.some(sql => sql.startsWith("INSERT")));
});

test("ordinary checkout creates only when needed and stores provider invoice before returning", async t => {
  const { pool, statements } = mockPool([]);
  const provider = t.mock.method(globalThis, "fetch", async (url, opts) => {
    assert.match(String(url), /createInvoice$/);
    const request = JSON.parse(String(opts?.body));
    assert.equal(request.expires_in, 600);
    assert.equal(request.amount, "10");
    const payload = JSON.parse(request.payload);
    assert.deepEqual(payload, { ...scope, paymentId: row.id, requests: 50, periodDays: 30 });
    return Response.json({ ok: true, result: { ...fixture, payload: request.payload } });
  });
  const result = await openCryptoCheckout(pool, "test", scope, false);
  assert.equal(result.status, "active");
  assert.equal("reused" in result && result.reused, false);
  assert.equal(provider.mock.callCount(), 1);
  assert.match(statements.at(-3)!, /^UPDATE ds_payments/);
  assert.deepEqual(statements.slice(-2), ["COMMIT", "release"]);
});

test("provider failure or concurrent checkout cannot silently create a duplicate", async t => {
  const provider = t.mock.method(globalThis, "fetch", async () => Response.json({ ok: false }, { status: 503 }));
  const busy = mockPool([row], false);
  assert.equal((await openCryptoCheckout(busy.pool, "test", scope, false)).status, "busy");
  assert.equal(provider.mock.callCount(), 0);
  const failed = mockPool();
  await assert.rejects(() => openCryptoCheckout(failed.pool, "test", scope, false), /unavailable/);
  assert.ok(!failed.statements.some(sql => sql.startsWith("INSERT")));
  assert.deepEqual(failed.statements.slice(-2), ["ROLLBACK", "release"]);
});
