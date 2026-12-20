import { PLAN_DAILY_CHECKS, TELEGRAM_PLAN_PRICES_STARS, type PaidPlan } from "../shared/planCatalog";
import type { Language } from "./i18n";

export const BOT_PAID_PLANS = ["PRO", "ENTERPRISE", "GROUPS"] as const;

export const BOT_CHECKOUT_COPY = {
  uk: {
    plans: "Тарифи та оплата", free: "Зробити безкоштовну перевірку",
    choose: "Оплата через Telegram Stars", month: "30 днів",
    hint: "Кнопка нижче відкриє рахунок. Stars спишуться лише після твого підтвердження.",
    promo: "Ввести промокод", support: "Потрібна допомога?",
    welcome: "Обери мову. Далі можна одразу зробити безкоштовну перевірку або переглянути тарифи.",
    pro: `${PLAN_DAILY_CHECKS.PRO} перевірок на день, PDF-звіти й VPN`,
    enterprise: "Необмежені щоденні перевірки й брендовані звіти",
    groups: "До 10 учасників, ролі та спільні звіти",
  },
  en: {
    plans: "Plans & payment", free: "Run a free check",
    choose: "Pay with Telegram Stars", month: "30 days",
    hint: "The button below opens an invoice. Stars are charged only after you confirm.",
    promo: "Enter promo code", support: "Need help?",
    welcome: "Choose your language. Then run a free check or view plans right away.",
    pro: `${PLAN_DAILY_CHECKS.PRO} checks a day, PDF reports and VPN`,
    enterprise: "Unlimited daily checks and branded reports",
    groups: "Up to 10 members, roles and shared reports",
  },
  ru: {
    plans: "Тарифы и оплата", free: "Сделать бесплатную проверку",
    choose: "Оплата через Telegram Stars", month: "30 дней",
    hint: "Кнопка ниже откроет счёт. Stars спишутся только после подтверждения.",
    promo: "Ввести промокод", support: "Нужна помощь?",
    welcome: "Выбери язык. Затем можно сразу сделать бесплатную проверку или посмотреть тарифы.",
    pro: `${PLAN_DAILY_CHECKS.PRO} проверок в день, PDF-отчёты и VPN`,
    enterprise: "Неограниченные ежедневные проверки и брендированные отчёты",
    groups: "До 10 участников, роли и общие отчёты",
  },
  es: {
    plans: "Planes y pago", free: "Hacer una verificación gratis",
    choose: "Paga con Telegram Stars", month: "30 días",
    hint: "El botón abre una factura. Las Stars solo se descuentan al confirmar.",
    promo: "Introducir código", support: "¿Necesitas ayuda?",
    welcome: "Elige el idioma. Después puedes hacer una verificación gratis o ver los planes.",
    pro: `${PLAN_DAILY_CHECKS.PRO} verificaciones al día, informes PDF y VPN`,
    enterprise: "Verificaciones diarias ilimitadas e informes de marca",
    groups: "Hasta 10 miembros, roles e informes compartidos",
  },
  de: {
    plans: "Tarife und Zahlung", free: "Kostenlose Prüfung starten",
    choose: "Mit Telegram Stars bezahlen", month: "30 Tage",
    hint: "Die Schaltfläche öffnet eine Rechnung. Stars werden erst nach deiner Bestätigung abgebucht.",
    promo: "Gutscheincode eingeben", support: "Brauchst du Hilfe?",
    welcome: "Wähle deine Sprache. Danach kannst du kostenlos prüfen oder die Tarife ansehen.",
    pro: `${PLAN_DAILY_CHECKS.PRO} Prüfungen pro Tag, PDF-Berichte und VPN`,
    enterprise: "Unbegrenzte tägliche Prüfungen und Berichte mit Branding",
    groups: "Bis zu 10 Mitglieder, Rollen und gemeinsame Berichte",
  },
} satisfies Record<Language, Record<string, string>>;

export function botCheckoutPlan(plan: PaidPlan, lang: Language) {
  const copy = BOT_CHECKOUT_COPY[lang];
  const stars = TELEGRAM_PLAN_PRICES_STARS[plan].monthly;
  return {
    plan,
    benefit: plan === "PRO" ? copy.pro : plan === "ENTERPRISE" ? copy.enterprise : copy.groups,
    quote: `${stars} Stars`,
    starsAction: `bot_pay_method_${plan}_stars`,
    starsLabel: `⭐ Telegram Stars · ${stars}`,
  };
}
