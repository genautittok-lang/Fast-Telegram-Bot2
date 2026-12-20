export const PRO_REPORT_DEMO_PATH = "/demo-report";
export const PRO_REPORT_DEMO_TARGET = "checkout-demo.test";
export const PRO_REPORT_DEMO_SCORE = 68;

const copy = {
  uk: {
    link: "Подивитися демозвіт PRO", title: "Зразок звіту DarkShare PRO", demo: "Демо · вигадані дані",
    intro: "Приклад того, як виглядають оцінка ризику, знахідки й рекомендації. Цей домен не сканували.",
    risk: "Підвищений ризик", summary: "У цьому прикладі домен зареєстровано нещодавно, а власника магазину не вдалось підтвердити. Цього достатньо, щоб відкласти оплату й перевірити продавця.",
    findings: "Що показав би звіт", guidance: "Що робити далі",
    checks: [
      ["Вік домену", "Домену 12 днів. Для магазину, який заявляє, що працює роками, це привід перевірити адресу ще раз."],
      ["Дані продавця", "У прикладі немає підтверджених контактів продавця. Звір їх через незалежне джерело."],
      ["Репутація", "У прикладі домену немає в списку відомих загроз. Це не гарантія безпеки."],
    ],
    next: "Знайди офіційний сайт продавця самостійно та підтвердь реквізити через знайомий канал. До цього не надсилай гроші й не вводь дані картки.",
    free: "Перевірити своє посилання", plans: "Подивитися умови PRO",
  },
  en: {
    link: "View a sample PRO report", title: "Sample DarkShare PRO report", demo: "Demo · fictional data",
    intro: "See what the risk score, findings and recommendations look like. This domain was not scanned.",
    risk: "Elevated risk", summary: "In this example, the domain is new and the seller’s identity is not verified. Pause the payment and verify the seller independently.",
    findings: "What the report would show", guidance: "What to do next",
    checks: [
      ["Domain age", "The domain is 12 days old. For a store claiming years in business, double-check the address."],
      ["Seller details", "This example has no verified seller contact details. Check with an independent source."],
      ["Reputation", "This example has no known threat listing. That is not a guarantee of safety."],
    ],
    next: "Find the seller’s official site yourself and confirm payment details through a trusted channel. Until then, don’t send money or enter card details.",
    free: "Check my link", plans: "Explore PRO",
  },
  ru: {
    link: "Посмотреть демоотчёт PRO", title: "Пример отчёта DarkShare PRO", demo: "Демо · вымышленные данные",
    intro: "Пример оценки риска, результатов и рекомендаций. Этот домен не сканировали.",
    risk: "Повышенный риск", summary: "В примере домен новый, а личность продавца не подтверждена. Лучше отложить оплату и проверить продавца отдельно.",
    findings: "Что показал бы отчёт", guidance: "Что делать дальше",
    checks: [
      ["Возраст домена", "Домену 12 дней. Если магазин говорит, что работает давно, стоит перепроверить адрес."],
      ["Данные продавца", "В примере нет подтверждённых контактов продавца. Сверь их по независимому источнику."],
      ["Репутация", "В примере домена нет в списке известных угроз. Это не гарантия безопасности."],
    ],
    next: "Найди официальный сайт продавца самостоятельно и проверь реквизиты через знакомый канал. До этого не отправляй деньги и не вводи данные карты.",
    free: "Проверить свою ссылку", plans: "Посмотреть условия PRO",
  },
  es: {
    link: "Ver un informe PRO de ejemplo", title: "Informe DarkShare PRO de ejemplo", demo: "Demo · datos ficticios",
    intro: "Ejemplo de puntuación de riesgo, hallazgos y recomendaciones. No se escaneó este dominio.",
    risk: "Riesgo elevado", summary: "El dominio del ejemplo es reciente y no se verificó la identidad del vendedor. Pausa el pago y comprueba su identidad.",
    findings: "Qué mostraría el informe", guidance: "Qué hacer ahora",
    checks: [
      ["Antigüedad del dominio", "El dominio tiene 12 días. Si la tienda dice que lleva años operando, revisa la dirección."],
      ["Datos del vendedor", "No hay datos de contacto verificados en el ejemplo. Confírmalos en una fuente independiente."],
      ["Reputación", "El ejemplo no aparece en una lista de amenazas conocidas. Esto no garantiza su seguridad."],
    ],
    next: "Busca el sitio oficial por tu cuenta y confirma los datos de pago por un canal de confianza. Hasta entonces, no envíes dinero ni introduzcas datos de tu tarjeta.",
    free: "Comprobar mi enlace", plans: "Ver el plan PRO",
  },
  de: {
    link: "PRO-Musterbericht ansehen", title: "DarkShare PRO-Musterbericht", demo: "Demo · fiktive Daten",
    intro: "So können Risikobewertung, Ergebnisse und Empfehlungen aussehen. Diese Domain wurde nicht geprüft.",
    risk: "Erhöhtes Risiko", summary: "Die Domain im Beispiel ist neu und der Verkäufer nicht bestätigt. Warte mit der Zahlung und prüfe den Verkäufer unabhängig.",
    findings: "Was der Bericht zeigen würde", guidance: "Was du jetzt tun kannst",
    checks: [
      ["Alter der Domain", "Die Domain ist 12 Tage alt. Wenn der Shop angibt, seit Jahren im Geschäft zu sein, prüfe die Adresse erneut."],
      ["Verkäuferdaten", "Das Beispiel enthält keine bestätigten Kontaktdaten. Gleiche sie mit einer unabhängigen Quelle ab."],
      ["Reputation", "Im Beispiel ist kein Eintrag in einer bekannten Bedrohungsliste vorhanden. Das ist keine Sicherheitsgarantie."],
    ],
    next: "Suche die offizielle Website selbst und bestätige Zahlungsdaten über einen vertrauten Kanal. Bis dahin solltest du weder Geld senden noch Kartendaten eingeben.",
    free: "Meinen Link prüfen", plans: "PRO-Tarif ansehen",
  },
} as const;

export function proReportPreview(lang: string) {
  return lang === "uk" || lang === "ru" || lang === "es" || lang === "de" ? copy[lang] : copy.en;
}
