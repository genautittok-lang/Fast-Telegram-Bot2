import { PLAN_DAILY_CHECKS, type PaidPlan } from "./planCatalog";

const copy = {
  uk: {
    title: "Від швидкої перевірки до повного звіту",
    intro: "Почни безкоштовно. З PRO отримай більше перевірок, PDF-звіти й VPN в одному тарифі.",
    proBadge: "Рекомендуємо для щоденних перевірок",
    choose: "Обрати",
    PRO: `${PLAN_DAILY_CHECKS.PRO} перевірок на день, PDF-звіти та VPN для двох пристроїв`,
    ENTERPRISE: "Необмежені щоденні перевірки та звіти з твоїм брендом",
    GROUPS: "Єдина панель для команди: ролі, спільні звіти й до 10 учасників",
  },
  en: {
    title: "From a quick check to a complete report",
    intro: "Start free. With PRO, get more checks, PDF reports and VPN in one plan.",
    proBadge: "Recommended for daily checks",
    choose: "Choose",
    PRO: `${PLAN_DAILY_CHECKS.PRO} checks a day, PDF reports and VPN for two devices`,
    ENTERPRISE: "Unlimited daily checks and reports with your branding",
    GROUPS: "One dashboard for your team: roles, shared reports and up to 10 members",
  },
  ru: {
    title: "От быстрой проверки до полного отчёта",
    intro: "Начни бесплатно. С PRO получишь больше проверок, PDF-отчёты и VPN в одном тарифе.",
    proBadge: "Для ежедневных проверок",
    choose: "Выбрать",
    PRO: `${PLAN_DAILY_CHECKS.PRO} проверок в день, PDF-отчёты и VPN для двух устройств`,
    ENTERPRISE: "Неограниченные ежедневные проверки и отчёты с твоим брендом",
    GROUPS: "Одна панель для команды: роли, общие отчёты и до 10 участников",
  },
  es: {
    title: "De una verificación rápida a un informe completo",
    intro: "Empieza gratis. Con PRO obtén más verificaciones, informes PDF y VPN en un solo plan.",
    proBadge: "Para verificaciones diarias",
    choose: "Elegir",
    PRO: `${PLAN_DAILY_CHECKS.PRO} verificaciones al día, informes PDF y VPN para dos dispositivos`,
    ENTERPRISE: "Verificaciones diarias ilimitadas e informes con tu marca",
    GROUPS: "Un panel para tu equipo: roles, informes compartidos y hasta 10 miembros",
  },
  de: {
    title: "Vom Schnellcheck zum vollständigen Bericht",
    intro: "Starte kostenlos. Mit PRO bekommst du mehr Prüfungen, PDF-Berichte und VPN in einem Tarif.",
    proBadge: "Für tägliche Prüfungen",
    choose: "Wählen",
    PRO: `${PLAN_DAILY_CHECKS.PRO} Prüfungen pro Tag, PDF-Berichte und VPN für zwei Geräte`,
    ENTERPRISE: "Unbegrenzte tägliche Prüfungen und Berichte mit deinem Branding",
    GROUPS: "Ein Dashboard fürs Team: Rollen, gemeinsame Berichte und bis zu 10 Mitglieder",
  },
} as const;

export function planMarketing(lang: string) {
  return lang === "uk" || lang === "ru" || lang === "es" || lang === "de" ? copy[lang] : copy.en;
}

export function planBenefit(tier: PaidPlan, lang: string) {
  return planMarketing(lang)[tier];
}
