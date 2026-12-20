import { planBenefit } from "../shared/planMarketing";
import { monthlyPlanUsd, TELEGRAM_PLAN_PRICES_STARS, type PaidPlan } from "../shared/planCatalog";
import type { Language } from "./i18n";

export const BOT_PAID_PLANS = ["PRO", "ENTERPRISE", "GROUPS"] as const;

export const BOT_CHECKOUT_COPY = {
  uk: {
    plans: "Тарифи та оплата", free: "Зробити безкоштовну перевірку",
    choose: "Оберіть спосіб оплати", month: "30 днів",
    hint: "Вибір способу оплати не списує кошти. Перевір суму перед підтвердженням.",
    promo: "Ввести промокод", support: "Потрібна допомога?",
    welcome: "Обери мову. Далі можна одразу зробити безкоштовну перевірку або переглянути тарифи.",
  },
  en: {
    plans: "Plans & payment", free: "Run a free check",
    choose: "Choose a payment method", month: "30 days",
    hint: "Choosing a payment method does not charge you. Check the amount before confirming.",
    promo: "Enter promo code", support: "Need help?",
    welcome: "Choose your language. Then run a free check or view plans right away.",
  },
  ru: {
    plans: "Тарифы и оплата", free: "Сделать бесплатную проверку",
    choose: "Выберите способ оплаты", month: "30 дней",
    hint: "При выборе способа оплаты деньги не списываются. Проверь сумму перед подтверждением.",
    promo: "Ввести промокод", support: "Нужна помощь?",
    welcome: "Выбери язык. Затем можно сразу сделать бесплатную проверку или посмотреть тарифы.",
  },
  es: {
    plans: "Planes y pago", free: "Hacer una verificación gratis",
    choose: "Elige cómo pagar", month: "30 días",
    hint: "Elegir el método no genera un cargo. Comprueba el importe antes de confirmar.",
    promo: "Introducir código", support: "¿Necesitas ayuda?",
    welcome: "Elige el idioma. Después puedes hacer una verificación gratis o ver los planes.",
  },
  de: {
    plans: "Tarife und Zahlung", free: "Kostenlose Prüfung starten",
    choose: "Zahlungsart wählen", month: "30 Tage",
    hint: "Die Auswahl kostet nichts. Prüfe den Betrag vor der Bestätigung.",
    promo: "Gutscheincode eingeben", support: "Brauchst du Hilfe?",
    welcome: "Wähle deine Sprache. Danach kannst du kostenlos prüfen oder die Tarife ansehen.",
  },
} satisfies Record<Language, Record<string, string>>;

export function botCheckoutPlan(plan: PaidPlan, lang: Language, cryptoAvailable = false) {
  const stars = TELEGRAM_PLAN_PRICES_STARS[plan].monthly;
  const crypto = cryptoAvailable ? monthlyPlanUsd(plan) : undefined;
  return {
    plan,
    benefit: planBenefit(plan, lang),
    quote: crypto ? `${crypto} USD · ${stars} Stars` : `${stars} Stars`,
    starsAction: `bot_pay_method_${plan}_stars`,
    starsLabel: `⭐ Telegram Stars · ${stars}`,
    crypto: crypto ? { action: `bot_pay_method_${plan}_crypto`, label: `Crypto Pay · ${crypto} USD` } : undefined,
  };
}
