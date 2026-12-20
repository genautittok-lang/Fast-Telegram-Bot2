import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { ProFunnelSnapshot } from "@shared/proFunnel";

interface Props {
  data?: ProFunnelSnapshot;
  isLoading: boolean;
  isError: boolean;
}

export function ProFunnelCard({ data, isLoading, isError }: Props) {
  const c = data?.counts;
  const rows = c ? [
    ["Результат безкоштовної перевірки", c.web_free_result, c.bot_free_result],
    ["Відкрили оплату PRO", c.web_pro_checkout, c.bot_pro_checkout],
    ["Створено рахунок PRO", c.web_pro_invoice, c.bot_pro_invoice],
  ] as const : [];

  return (
    <Card className="border-white/10 bg-white/[0.03]" data-testid="admin-pro-funnel">
      <CardHeader>
        <CardTitle className="text-base">Від перевірки до оплати PRO</CardTitle>
        <CardDescription>Останні 7 календарних днів (UTC). Кількість дій, а не унікальних людей.</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? <p className="text-sm text-muted-foreground">Завантажую показники…</p> :
          isError || !data ? <p className="text-sm text-muted-foreground">Не вдалося завантажити показники.</p> : (
            <>
              <table className="w-full text-left text-sm">
                <thead className="text-muted-foreground">
                  <tr><th scope="col" className="pb-2 pr-3 font-medium">Етап</th><th scope="col" className="pb-2 text-right font-medium">Сайт</th><th scope="col" className="pb-2 pl-3 text-right font-medium">Бот</th></tr>
                </thead>
                <tbody>
                  {rows.map(([label, web, bot]) => (
                    <tr key={label} className="border-t border-white/10">
                      <th scope="row" className="py-2.5 pr-3 font-normal">{label}</th>
                      <td className="text-right tabular-nums">{web.toLocaleString("uk-UA")}</td>
                      <td className="pl-3 text-right tabular-nums">{bot.toLocaleString("uk-UA")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-sm">Оплачено замовлень PRO, створених за цей період: <strong>{data.approvedProOrders.toLocaleString("uk-UA")}</strong></p>
              <p className="mt-1 text-xs text-muted-foreground">Перехід із сайту в Telegram зараховує рахунок боту. Оплати показані загалом, без прив’язки до першої перевірки. Нові дії рахуються з моменту запуску.</p>
            </>
          )}
      </CardContent>
    </Card>
  );
}
