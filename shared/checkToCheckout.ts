import { PLAN_DAILY_CHECKS, type PaidPlan } from "./planCatalog";

export const POST_CHECK_PRO_PATH = "/pricing?plan=PRO&src=check";

const COPY = {
  uk: {
    hero: "Перевір посилання, перш ніж платити",
    hint: "Встав посилання або домен. DarkShare покаже ознаки ризику для домену, не відкриваючи сторінку в твоєму браузері.",
    free: "Перевірити безкоштовно",
    title: "Перевіряєш регулярно?",
    pro: `PRO: ${PLAN_DAILY_CHECKS.PRO} перевірок на день і PDF-звіти, якими можна поділитися.`,
    buy: "Перейти до оплати PRO",
    term: "30 днів",
    caution: "Оцінка ризику не гарантує, що сайт безпечний.",
  },
  en: {
    hero: "Check the link before you pay",
    hint: "Paste a link or domain. DarkShare shows risk signals for the domain without opening the page in your browser.",
    free: "Check for free",
    title: "Run checks regularly?",
    pro: `PRO includes ${PLAN_DAILY_CHECKS.PRO} checks a day and shareable PDF reports.`,
    buy: "Continue to PRO checkout",
    term: "30 days",
    caution: "A risk score does not guarantee that a site is safe.",
  },
  ru: {
    hero: "Проверь ссылку, прежде чем платить",
    hint: "Вставь ссылку или домен. DarkShare покажет признаки риска для домена, не открывая страницу в твоём браузере.",
    free: "Проверить бесплатно",
    title: "Проверяешь регулярно?",
    pro: `PRO: ${PLAN_DAILY_CHECKS.PRO} проверок в день и PDF-отчёты, которыми можно поделиться.`,
    buy: "Перейти к оплате PRO",
    term: "30 дней",
    caution: "Оценка риска не гарантирует безопасность сайта.",
  },
  es: {
    hero: "Comprueba el enlace antes de pagar",
    hint: "Pega un enlace o dominio. DarkShare muestra señales de riesgo del dominio sin abrir la página en tu navegador.",
    free: "Comprobar gratis",
    title: "¿Haces verificaciones con frecuencia?",
    pro: `PRO incluye ${PLAN_DAILY_CHECKS.PRO} verificaciones al día e informes PDF para compartir.`,
    buy: "Continuar al pago de PRO",
    term: "30 días",
    caution: "Una puntuación de riesgo no garantiza que el sitio sea seguro.",
  },
  de: {
    hero: "Prüfe den Link, bevor du bezahlst",
    hint: "Füge einen Link oder eine Domain ein. DarkShare zeigt Risikosignale für die Domain, ohne die Seite in deinem Browser zu öffnen.",
    free: "Kostenlos prüfen",
    title: "Prüfst du regelmäßig?",
    pro: `PRO bietet ${PLAN_DAILY_CHECKS.PRO} Prüfungen pro Tag und PDF-Berichte zum Teilen.`,
    buy: "Weiter zum PRO-Kauf",
    term: "30 Tage",
    caution: "Eine Risikobewertung garantiert nicht, dass die Website sicher ist.",
  },
} as const;

export function checkToCheckoutCopy(lang: string) {
  return lang === "uk" || lang === "ru" || lang === "es" || lang === "de" ? COPY[lang] : COPY.en;
}

export function shouldOfferPro(tier: string | null | undefined) {
  return !tier || tier.toUpperCase() === "FREE";
}

// The guest scanner already supports domains. Resolve a pasted web URL to its
// hostname only; never send the path, query, credentials, or fragment to checkout.
export function normalizeGuestCheckTarget(input: string): string {
  const value = input.trim();
  if (!/^https?:\/\//i.test(value)) return value;
  try {
    const { hostname } = new URL(value);
    return hostname || value;
  } catch {
    return value;
  }
}

export function isPaidPlan(value: unknown): value is PaidPlan {
  return value === "PRO" || value === "ENTERPRISE" || value === "GROUPS";
}
