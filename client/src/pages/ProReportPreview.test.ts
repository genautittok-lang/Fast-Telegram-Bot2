import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { ReportPreviewContent } from "./ProReportPreview";
import { resolveSeo } from "../lib/seoConfig";
import { PRO_REPORT_DEMO_PATH, PRO_REPORT_DEMO_TARGET, proReportPreview } from "@shared/proReportPreview";

function render(lang: string) {
  return renderToStaticMarkup(React.createElement(Router, {
    ssrPath: PRO_REPORT_DEMO_PATH,
    children: React.createElement(ReportPreviewContent, { lang }),
  }));
}

test("all supported languages show the demo label, examples and two working destinations", () => {
  for (const lang of ["uk", "en", "ru", "es", "de"]) {
    const html = render(lang);
    const copy = proReportPreview(lang);
    assert.ok(html.includes(copy.demo));
    assert.ok(html.includes(copy.intro));
    assert.ok(html.includes(PRO_REPORT_DEMO_TARGET));
    assert.ok(html.includes(copy.findings));
    assert.match(html, /href="\/#top"/);
    assert.match(html, /href="\/pricing\?plan=PRO&amp;src=check"/);
    assert.doesNotMatch(html, /checkout-demo\.test"/);
  }
  assert.ok(render("en").includes(proReportPreview("en").title));
});
test("sample report does not call a live scanner and is excluded from search indexing", () => {
  const view = readFileSync(new URL("./ProReportPreview.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(view, /fetch\(|apiRequest\(|useAuth\(/);
  assert.equal(resolveSeo(PRO_REPORT_DEMO_PATH).noindex, true);
});
