import React from "react";
import { Link } from "wouter";
import { ArrowRight, FileText } from "lucide-react";
import { POST_CHECK_PRO_PATH } from "@shared/checkToCheckout";
import { PRO_REPORT_DEMO_SCORE, PRO_REPORT_DEMO_TARGET, proReportPreview } from "@shared/proReportPreview";
import { useTranslation } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export function ReportPreviewContent({ lang }: { lang: string }) {
  const c = proReportPreview(lang);
  return (
    <main className="mx-auto max-w-3xl px-4 pb-20 pt-6 sm:px-7 sm:pt-12" data-testid="report-preview">
      <div className="rounded-3xl border border-white/10 bg-[#111217] p-5 sm:p-8">
        <p className="inline-flex items-center gap-2 rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300" data-testid="report-demo-disclaimer">
          <FileText size={14} aria-hidden /> {c.demo}
        </p>
        <h1 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">{c.title}</h1>
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-zinc-300">{c.intro}</p>
        <section className="mt-6 rounded-2xl border border-amber-400/25 bg-amber-400/[0.05] p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="break-all font-mono text-sm text-white">{PRO_REPORT_DEMO_TARGET}</p>
              <p className="mt-1 text-sm font-medium text-amber-300">{c.risk}</p>
            </div>
            <p className="text-3xl font-semibold text-amber-200">{PRO_REPORT_DEMO_SCORE}<span className="text-sm text-zinc-400">/100</span></p>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300">{c.summary}</p>
        </section>
        <section className="mt-7">
          <h2 className="text-lg font-semibold text-white">{c.findings}</h2>
          <dl className="mt-3 space-y-3">
            {c.checks.map(([heading, detail]) => (
              <div key={heading} className="rounded-xl border border-white/10 p-4">
                <dt className="text-sm font-semibold text-white">{heading}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-zinc-300">{detail}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="mt-7 rounded-2xl bg-cyan-400/[0.08] p-4 sm:p-5">
          <h2 className="text-lg font-semibold text-white">{c.guidance}</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">{c.next}</p>
        </section>
        <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
          <Link href="/#top" className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/15 px-3 text-center text-sm font-semibold text-white hover:bg-white/10" data-testid="report-demo-try">
            {c.free}
          </Link>
          <Link href={POST_CHECK_PRO_PATH} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-cyan-400 px-3 text-center text-sm font-semibold text-zinc-950 hover:bg-cyan-300" data-testid="report-demo-pro">
            {c.plans} <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function ProReportPreview() {
  const { lang } = useTranslation();
  return (
    <div className="min-h-screen bg-[#0A0B0E]">
      <header className="mx-auto flex max-w-3xl items-center justify-between border-b border-white/10 px-4 py-4 sm:px-7">
        <Link href="/" className="text-base font-bold tracking-wider text-white">DARKSHARE</Link>
        <LanguageSwitcher variant="minimal" />
      </header>
      <ReportPreviewContent lang={lang} />
    </div>
  );
}
