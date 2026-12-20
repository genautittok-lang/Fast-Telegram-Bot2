import { monthlyPlanUsd } from "@shared/planCatalog";
import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { OSINT_SOURCES } from "@/data/osintSources";
import {
  Shield,
  Key,
  Copy,
  Check,
  ChevronRight,
  Code2,
  Terminal,
  Send,
  Loader2,
  FileText,
  Eye,
  EyeOff,
  Globe,
  Zap,
  Lock,
  PlayCircle,
  BookOpen,
  Layers,
  Radio,
  Download,
  Search,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Seo } from "@/components/Seo";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/lib/auth";
import { useTranslation } from "@/lib/i18n";
import { PublicShell } from "@/components/PublicShell";
import { apiRequest } from "@/lib/queryClient";
import { useLocation } from "wouter";

interface ApiKeyResponse {
  key: string;
  masked: string;
}

const endpoints = [
  {
    method: "POST",
    path: "/api/v1/check",
    title: "v1 · Check (API key)",
    description: "Stateless OSINT check authenticated by API key. Counts against your monthly quota. PRO and ENTERPRISE only.",
    requestBody: {
      type: "string (ip | wallet | email | phone | domain | url | bot | cve | hash | username | card)",
      value: "string",
    },
    requestExample: JSON.stringify({ type: "ip", value: "8.8.8.8" }, null, 2),
    responseExample: JSON.stringify({
      type: "ip",
      target: "8.8.8.8",
      risk_score: 15,
      risk_level: "low",
      summary: "Google Public DNS — no threats detected",
      findings: ["Geolocation: US", "ISP: Google LLC", "Not on any blacklist"],
      sources_scanned: ["ip-api", "abuseipdb", "otx", "..."],
      sources_total: 159,
      timestamp: "2026-04-29T12:00:00Z",
    }, null, 2),
    icon: Zap,
    color: "text-cyan-300",
    bg: "from-cyan-500/20 via-cyan-500/5 to-transparent",
    border: "border-cyan-500/30",
  },
  {
    method: "POST",
    path: "/api/v1/check/bulk",
    title: "v1 · Bulk Check (Enterprise)",
    description: "Run up to 100 OSINT checks in a single call with controlled concurrency. ENTERPRISE plan only.",
    requestBody: {
      checks: "Array<{ type: string, value: string }> (max 100)",
    },
    requestExample: JSON.stringify({
      checks: [
        { type: "ip", value: "8.8.8.8" },
        { type: "domain", value: "example.com" },
        { type: "email", value: "test@example.com" },
      ],
    }, null, 2),
    responseExample: JSON.stringify({
      count: 3,
      results: [
        { type: "ip", target: "8.8.8.8", risk_score: 15, risk_level: "low" },
        { type: "domain", target: "example.com", risk_score: 22, risk_level: "low" },
        { type: "email", target: "test@example.com", risk_score: 38, risk_level: "medium" },
      ],
    }, null, 2),
    icon: Layers,
    color: "text-purple-400",
    bg: "from-purple-500/20 via-purple-500/5 to-transparent",
    border: "border-purple-500/30",
  },
  {
    method: "GET",
    path: "/api/v1/watchlist",
    title: "v1 · Watchlist",
    description: "List watched targets with optional webhook delivery on threshold-cross. Use POST to add (with webhook_url + threshold), DELETE /:id to remove.",
    requestBody: null,
    requestExample: null,
    responseExample: JSON.stringify({
      count: 1,
      items: [{
        id: 7,
        type: "domain",
        target: "example.com",
        threshold: 70,
        webhook_url: "https://your-server.com/hooks/darkshare",
        status: "low",
        last_check: "2026-04-29T18:00:00Z",
        last_score: 22,
        alerts_on: true,
      }],
    }, null, 2),
    icon: Radio,
    color: "text-amber-400",
    bg: "from-amber-500/20 via-amber-500/5 to-transparent",
    border: "border-amber-500/30",
  },
  {
    method: "GET",
    path: "/api/v1/feed",
    title: "v1 · Live IOC Feed (SSE)",
    description: "Server-Sent Events stream of fresh malware URLs and IOCs from URLhaus + ThreatFox, updated every 60s. Replays last 20 cached items on connect, ping every 25s.",
    requestBody: null,
    requestExample: null,
    responseExample: `event: data
data: {"id":"urlhaus:3120912","type":"malware_url","source":"urlhaus.abuse.ch","indicator":"http://bad.example/payload.exe","threat":"malware_download","tags":["emotet"],"timestamp":"2026-04-29T17:55:00Z"}

event: data
data: {"id":"threatfox:8821334","type":"malicious_ip","source":"threatfox.abuse.ch","indicator":"185.X.X.X","threat":"Cobalt Strike","tags":["c2"],"timestamp":"2026-04-29T17:56:12Z"}`,
    icon: Radio,
    color: "text-emerald-400",
    bg: "from-emerald-500/20 via-emerald-500/5 to-transparent",
    border: "border-emerald-500/30",
  },
  {
    method: "GET",
    path: "/api/v1/usage",
    title: "v1 · Quota / Usage",
    description: "Inspect current monthly usage and rate-limit caps for your API key. Headers `X-RateLimit-Limit-Month` and `X-RateLimit-Remaining-Month` are returned on every v1 response.",
    requestBody: null,
    requestExample: null,
    responseExample: JSON.stringify({
      tier: "PRO",
      used_30d: 1284,
      limit_month: 5000,
      remaining: 3716,
      burst_per_sec: 5,
      reset_at: "2026-05-29T18:00:00Z",
    }, null, 2),
    icon: Eye,
    color: "text-zinc-300",
    bg: "from-zinc-500/20 via-zinc-500/5 to-transparent",
    border: "border-zinc-500/30",
  },
  {
    method: "POST",
    path: "/api/check",
    title: "Perform a Check",
    description: "Run an OSINT check on a target (IP, email, domain, wallet, phone, URL, bot, CVE, hash, username, or card).",
    requestBody: {
      type: "string (ip | wallet | email | phone | domain | url | bot | cve | hash | username | card)",
      target: "string",
    },
    requestExample: JSON.stringify({ type: "ip", target: "8.8.8.8" }, null, 2),
    responseExample: JSON.stringify({
      id: 42,
      type: "ip",
      target: "8.8.8.8",
      riskScore: 15,
      riskLevel: "low",
      summary: "Google Public DNS - No threats detected",
      findings: ["Geolocation: US", "ISP: Google LLC", "Not on any blacklist"],
      sources: ["ip-api", "abuseipdb"],
      timestamp: "2026-02-06T12:00:00Z",
    }, null, 2),
    icon: Search,
    color: "text-blue-400",
    bg: "from-blue-500/20 via-blue-500/5 to-transparent",
    border: "border-blue-500/30",
  },
  {
    method: "POST",
    path: "/api/bulk-check",
    title: "Bulk Check",
    description: "Run multiple OSINT checks at once. Submit an array of targets to be checked in parallel.",
    requestBody: {
      type: "string",
      targets: "string[] (max 50)",
    },
    requestExample: JSON.stringify({ type: "email", targets: ["user@example.com", "admin@test.org"] }, null, 2),
    responseExample: JSON.stringify({
      results: [
        { target: "user@example.com", riskScore: 25, riskLevel: "low", status: "completed" },
        { target: "admin@test.org", riskScore: 72, riskLevel: "high", status: "completed" },
      ],
      total: 2,
      completed: 2,
    }, null, 2),
    icon: Layers,
    color: "text-purple-400",
    bg: "from-purple-500/20 via-purple-500/5 to-transparent",
    border: "border-purple-500/30",
  },
  {
    method: "GET",
    path: "/api/reports",
    title: "List Reports",
    description: "Retrieve a list of all your previous check reports, sorted by date.",
    requestBody: null,
    requestExample: null,
    responseExample: JSON.stringify([
      {
        id: 42,
        type: "ip",
        target: "8.8.8.8",
        riskLevel: "low",
        riskScore: 15,
        createdAt: "2026-02-06T12:00:00Z",
      },
    ], null, 2),
    icon: FileText,
    color: "text-green-400",
    bg: "from-green-500/20 via-green-500/5 to-transparent",
    border: "border-green-500/30",
  },
  {
    method: "GET",
    path: "/api/reports/:id/pdf",
    title: "Download PDF Report",
    description: "Download a detailed PDF report for a specific check by its ID.",
    requestBody: null,
    requestExample: null,
    responseExample: "Binary PDF file (application/pdf)",
    icon: Download,
    color: "text-orange-400",
    bg: "from-orange-500/20 via-orange-500/5 to-transparent",
    border: "border-orange-500/30",
  },
  {
    method: "POST",
    path: "/api/watches",
    title: "Create Watch",
    description: "Create a monitoring watch to continuously track a target and receive alerts on changes.",
    requestBody: {
      type: "string",
      target: "string",
      interval: "number (minutes, min: 60)",
    },
    requestExample: JSON.stringify({ type: "domain", target: "example.com", interval: 360 }, null, 2),
    responseExample: JSON.stringify({
      id: 7,
      type: "domain",
      target: "example.com",
      interval: 360,
      active: true,
      createdAt: "2026-02-06T12:00:00Z",
    }, null, 2),
    icon: Radio,
    color: "text-cyan-400",
    bg: "from-cyan-500/20 via-cyan-500/5 to-transparent",
    border: "border-cyan-500/30",
  },
  {
    method: "GET",
    path: "/api/watches",
    title: "List Watches",
    description: "Retrieve all active monitoring watches for your account.",
    requestBody: null,
    requestExample: null,
    responseExample: JSON.stringify([
      {
        id: 7,
        type: "domain",
        target: "example.com",
        interval: 360,
        active: true,
        lastCheck: "2026-02-06T18:00:00Z",
        createdAt: "2026-02-06T12:00:00Z",
      },
    ], null, 2),
    icon: Eye,
    color: "text-amber-400",
    bg: "from-amber-500/20 via-amber-500/5 to-transparent",
    border: "border-amber-500/30",
  },
];

function generateCurl(endpoint: typeof endpoints[0], apiKey: string) {
  const base = "https://www.darkshare.store";
  const headers = `-H "Authorization: Bearer ${apiKey || "YOUR_API_KEY"}" -H "Content-Type: application/json"`;

  if (endpoint.method === "GET") {
    return `curl -X GET "${base}${endpoint.path}" \\\n  ${headers}`;
  }
  return `curl -X POST "${base}${endpoint.path}" \\\n  ${headers} \\\n  -d '${endpoint.requestExample}'`;
}

function generateJS(endpoint: typeof endpoints[0], apiKey: string) {
  const key = apiKey || "YOUR_API_KEY";
  if (endpoint.method === "GET") {
    return `const response = await fetch("https://darkshare.store${endpoint.path}", {
  method: "GET",
  headers: {
    "Authorization": "Bearer ${key}",
  },
});

const data = await response.json();
console.log(data);`;
  }
  return `const response = await fetch("https://darkshare.store${endpoint.path}", {
  method: "POST",
  headers: {
    "Authorization": "Bearer ${key}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify(${endpoint.requestExample}),
});

const data = await response.json();
console.log(data);`;
}

export default function ApiDocs() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const { t } = useTranslation();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showKey, setShowKey] = useState(false);
  const [activeEndpoint, setActiveEndpoint] = useState(0);
  const [tryType, setTryType] = useState("ip");
  const [tryTarget, setTryTarget] = useState("");
  const [tryResult, setTryResult] = useState<string | null>(null);

  const userTier = (user?.tier || "").toUpperCase();
  const hasApiAccess = isAuthenticated && (userTier === "PRO" || userTier === "ENTERPRISE");
  const isEnterprise = isAuthenticated && userTier === "ENTERPRISE";

  const { data: apiKeyData, isLoading: keyLoading } = useQuery<ApiKeyResponse>({
    queryKey: ["/api/user/api-key"],
    enabled: !!hasApiAccess,
  });

  const tryMutation = useMutation({
    mutationFn: async ({ type, target }: { type: string; target: string }) => {
      const res = await apiRequest("POST", "/api/check", { type, value: target });
      return res.json();
    },
    onSuccess: (data) => {
      setTryResult(JSON.stringify(data, null, 2));
    },
    onError: (error: Error) => {
      setTryResult(JSON.stringify({ error: error.message }, null, 2));
    },
  });

  const apiKey = apiKeyData?.key || "";

  const handleCopyKey = async () => {
    if (!apiKey) return;
    try {
      await navigator.clipboard.writeText(apiKey);
      setCopiedKey(true);
      toast({ title: t("common.copied"), description: "API key copied to clipboard" });
      setTimeout(() => setCopiedKey(false), 2000);
    } catch {
      toast({ title: t("common.error"), variant: "destructive" });
    }
  };

  const handleCopyCode = async (code: string, id: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(id);
      toast({ title: t("common.copied") });
      setTimeout(() => setCopiedCode(null), 2000);
    } catch {
      toast({ title: t("common.error"), variant: "destructive" });
    }
  };

  const currentEndpoint = endpoints[activeEndpoint];
  const placeholderKey = apiKey || "YOUR_API_KEY";
  const curlCode = generateCurl(currentEndpoint, placeholderKey);
  const jsCode = generateJS(currentEndpoint, placeholderKey);

  return (
    <PublicShell>
      <Seo
        title="API Documentation — REST endpoints, examples & SDK"
        description="DARKSHARE REST API: 17 OSINT modules, monitoring, bulk checks, PDF reports. Bearer authentication, ready-to-use cURL / JS / Python examples. PRO, ENTERPRISE & GROUPS plans."
        keywords="OSINT API, threat intelligence API, REST API security, IP API, wallet API, email API"
        path="/api-docs"
        type="article"
      />
      <div className="min-h-screen bg-background relative overflow-hidden">
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 p-4 md:p-8 max-w-6xl mx-auto space-y-8">
          {/* Premium hero */}
          <div className="rounded-2xl border border-white/10 bg-[#0E0E12] p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> v1 · stable
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-2.5 py-1 font-mono text-cyan-300">
                REST · JSON
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-zinc-400">
                Bearer auth
              </span>
            </div>
            <h1 className="mt-4 text-balance text-[32px] font-semibold leading-[1.05] tracking-tight text-white sm:text-[44px]" data-testid="text-api-title">
              DarkShare API.
              <br />
              <span className="text-cyan-300">{OSINT_SOURCES.length}+ OSINT sources, one endpoint.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-zinc-400">
              Programmatic access to the same risk-scoring engine that powers the web app and the
              Telegram bot. Run scans from your CI, your fraud pipeline, or your own dashboards.
            </p>

            {/* Plan-aware key panel */}
            <div className="mt-6 rounded-xl border border-white/10 bg-black/30 p-4">
              {hasApiAccess ? (
                <>
                  <div className="mb-2 flex items-center gap-2">
                    <Key className="h-4 w-4 text-cyan-300" />
                    <div className="text-[12.5px] font-medium text-white">Your API key</div>
                    <span className="ml-auto rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10.5px] text-emerald-300">{userTier}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 truncate rounded-lg border border-white/10 bg-black/40 px-3 py-2 font-mono text-[13px] text-zinc-300" data-testid="text-api-key">
                      {keyLoading ? (
                        <span className="inline-flex items-center gap-2 text-zinc-500"><Loader2 className="h-3.5 w-3.5 animate-spin" /> loading…</span>
                      ) : showKey ? apiKey : apiKey.replace(/./g, "•")}
                    </div>
                    <button
                      onClick={() => setShowKey((v) => !v)}
                      className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
                      data-testid="button-toggle-key-visibility"
                    >
                      {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                    <button
                      onClick={handleCopyKey}
                      className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
                      data-testid="button-copy-api-key"
                    >
                      {copiedKey ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                    </button>
                  </div>
                  <p className="mt-2 font-mono text-[11px] text-zinc-500">
                    Add to every request: <span className="text-cyan-300">Authorization: Bearer &lt;key&gt;</span>
                  </p>
                </>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[12.5px] font-medium text-white">API access requires PRO or Enterprise</div>
                    <p className="mt-1 text-[12.5px] text-zinc-500">
                      Read the docs free — generate a real key on the <span className="text-cyan-300">{monthlyPlanUsd("PRO")}/mo PRO</span> or <span className="text-cyan-300">{monthlyPlanUsd("ENTERPRISE")}/mo Enterprise</span> plan.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setLocation("/pricing")}
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-[13px] font-medium text-black transition-colors hover:bg-zinc-200"
                      data-testid="button-upgrade-enterprise"
                    >
                      See plans <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    {!isAuthenticated && (
                      <button
                        onClick={() => setLocation("/login")}
                        className="inline-flex h-10 items-center rounded-lg border border-white/10 bg-white/[0.02] px-4 text-[13px] font-medium text-zinc-200 transition-colors hover:border-white/20"
                        data-testid="button-sign-in"
                      >
                        Sign in
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-1"
            >
              <p className="text-xs text-muted-foreground font-mono tracking-wider px-2 pb-2">ENDPOINTS</p>
              {endpoints.map((ep, i) => (
                <button
                  key={ep.path + ep.method}
                  onClick={() => setActiveEndpoint(i)}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm transition-all duration-200 text-left ${
                    activeEndpoint === i
                      ? "bg-white/[0.04] border border-cyan-400/30 text-white"
                      : "text-muted-foreground hover:text-white hover:bg-white/5 border border-transparent"
                  }`}
                  data-testid={`button-endpoint-${i}`}
                >
                  <ep.icon className={`w-4 h-4 flex-shrink-0 ${activeEndpoint === i ? "text-primary" : ep.color}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge
                        variant="outline"
                        className={`text-[9px] px-1.5 py-0 font-mono ${
                          ep.method === "POST"
                            ? "border-cyan-500/40 text-cyan-300"
                            : "border-emerald-500/40 text-emerald-300"
                        }`}
                      >
                        {ep.method}
                      </Badge>
                      <span className="font-mono text-xs truncate">{ep.path}</span>
                    </div>
                  </div>
                  {activeEndpoint === i && (
                    <ChevronRight className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                  )}
                </button>
              ))}
            </motion.div>

            <motion.div
              key={activeEndpoint}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              <Card className="p-5 border border-white/10 bg-[#0E0E12]">
                <div className="flex items-center gap-3 mb-3 flex-wrap">
                  <Badge
                    variant="outline"
                    className={`font-mono text-xs ${
                      currentEndpoint.method === "POST"
                        ? "border-cyan-500/50 text-cyan-300 bg-cyan-500/10"
                        : "border-emerald-500/50 text-emerald-300 bg-emerald-500/10"
                    }`}
                  >
                    {currentEndpoint.method}
                  </Badge>
                  <code className="font-mono text-sm text-white">{currentEndpoint.path}</code>
                </div>
                <h3 className="text-lg font-semibold mb-1">{currentEndpoint.title}</h3>
                <p className="text-sm text-muted-foreground">{currentEndpoint.description}</p>

                {currentEndpoint.requestBody && (
                  <div className="mt-4">
                    <p className="text-xs font-mono text-muted-foreground mb-2 tracking-wider">REQUEST BODY</p>
                    <div className="bg-black/40 rounded-lg p-3 border border-white/10 overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-muted-foreground text-xs font-mono">
                            <td className="pb-2 pr-4">Parameter</td>
                            <td className="pb-2">Type</td>
                          </tr>
                        </thead>
                        <tbody>
                          {Object.entries(currentEndpoint.requestBody).map(([key, val]) => (
                            <tr key={key} className="border-t border-white/5">
                              <td className="py-2 pr-4 font-mono text-primary text-xs">{key}</td>
                              <td className="py-2 font-mono text-xs text-muted-foreground">{val}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </Card>

              <Card className="p-0 border border-white/10 overflow-hidden">
                <Tabs defaultValue="curl">
                  <div className="flex items-center justify-between px-4 pt-3 pb-0 gap-2 flex-wrap">
                    <TabsList className="bg-white/5 border border-white/10">
                      <TabsTrigger value="curl" className="text-xs font-mono gap-1.5" data-testid="tab-curl">
                        <Terminal className="w-3.5 h-3.5" />
                        cURL
                      </TabsTrigger>
                      <TabsTrigger value="js" className="text-xs font-mono gap-1.5" data-testid="tab-js">
                        <Code2 className="w-3.5 h-3.5" />
                        JavaScript
                      </TabsTrigger>
                    </TabsList>
                  </div>
                  <TabsContent value="curl" className="mt-0 p-4">
                    <div className="relative">
                      <pre className="bg-black/60 rounded-lg p-4 font-mono text-xs text-green-400 overflow-x-auto border border-white/5 whitespace-pre-wrap break-all">
                        {curlCode}
                      </pre>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="absolute top-2 right-2"
                        onClick={() => handleCopyCode(curlCode, `curl-${activeEndpoint}`)}
                        data-testid="button-copy-curl"
                      >
                        {copiedCode === `curl-${activeEndpoint}` ? (
                          <Check className="w-3.5 h-3.5 text-green-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </Button>
                    </div>
                  </TabsContent>
                  <TabsContent value="js" className="mt-0 p-4">
                    <div className="relative">
                      <pre className="bg-black/60 rounded-lg p-4 font-mono text-xs text-cyan-400 overflow-x-auto border border-white/5 whitespace-pre-wrap break-all">
                        {jsCode}
                      </pre>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="absolute top-2 right-2"
                        onClick={() => handleCopyCode(jsCode, `js-${activeEndpoint}`)}
                        data-testid="button-copy-js"
                      >
                        {copiedCode === `js-${activeEndpoint}` ? (
                          <Check className="w-3.5 h-3.5 text-green-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>
              </Card>

              {currentEndpoint.responseExample && (
                <Card className="p-4 border border-white/10">
                  <p className="text-xs font-mono text-muted-foreground mb-2 tracking-wider">RESPONSE EXAMPLE</p>
                  <pre className="bg-black/60 rounded-lg p-4 font-mono text-xs text-amber-300 overflow-x-auto border border-white/5 whitespace-pre-wrap break-all">
                    {typeof currentEndpoint.responseExample === "string"
                      ? currentEndpoint.responseExample
                      : JSON.stringify(currentEndpoint.responseExample, null, 2)}
                  </pre>
                </Card>
              )}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="p-5 border border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 via-transparent to-primary/5">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                  <PlayCircle className="w-4 h-4 text-cyan-400" />
                </div>
                <h2 className="font-semibold">Try It</h2>
                <Badge variant="outline" className="text-[10px] border-cyan-500/30 text-cyan-400">
                  Interactive
                </Badge>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Select value={tryType} onValueChange={setTryType}>
                  <SelectTrigger className="w-full sm:w-[160px] bg-black/40 border-white/10" data-testid="select-try-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ip">IP Address</SelectItem>
                    <SelectItem value="email">Email</SelectItem>
                    <SelectItem value="domain">Domain</SelectItem>
                    <SelectItem value="wallet">Wallet</SelectItem>
                    <SelectItem value="phone">Phone</SelectItem>
                    <SelectItem value="url">URL</SelectItem>
                    <SelectItem value="username">Username</SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  placeholder="Enter target value..."
                  value={tryTarget}
                  onChange={(e) => setTryTarget(e.target.value)}
                  className="flex-1 bg-black/40 border-white/10 font-mono text-sm"
                  data-testid="input-try-target"
                />
                <Button
                  onClick={() => {
                    if (!tryTarget.trim()) {
                      toast({ title: "Enter a target", variant: "destructive" });
                      return;
                    }
                    tryMutation.mutate({ type: tryType, target: tryTarget.trim() });
                  }}
                  disabled={tryMutation.isPending}
                  className="gap-2"
                  data-testid="button-try-send"
                >
                  {tryMutation.isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  {t("common.submit")}
                </Button>
              </div>
              {tryResult && (
                <div className="mt-4 relative">
                  <pre className="bg-black/60 rounded-lg p-4 font-mono text-xs text-green-400 overflow-x-auto border border-white/5 max-h-[400px] overflow-y-auto whitespace-pre-wrap break-all" data-testid="text-try-result">
                    {tryResult}
                  </pre>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute top-2 right-2"
                    onClick={() => handleCopyCode(tryResult, "try-result")}
                    data-testid="button-copy-try-result"
                  >
                    {copiedCode === "try-result" ? (
                      <Check className="w-3.5 h-3.5 text-green-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </Button>
                </div>
              )}
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="p-5 border border-white/10">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                <h2 className="font-semibold text-sm">Authentication, Quotas & Webhooks</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-black/30 rounded-lg p-4 border border-white/5">
                  <Globe className="w-5 h-5 text-cyan-300 mb-2" />
                  <p className="text-xs font-mono text-zinc-500 mb-1">BASE URL</p>
                  <p className="font-mono text-sm text-white">https://darkshare.store</p>
                </div>
                <div className="bg-black/30 rounded-lg p-4 border border-white/5">
                  <Lock className="w-5 h-5 text-cyan-300 mb-2" />
                  <p className="text-xs font-mono text-zinc-500 mb-1">AUTH HEADER</p>
                  <p className="font-mono text-xs text-white break-all">Authorization: Bearer dk_…</p>
                  <p className="font-mono text-xs text-zinc-400 mt-1">or X-API-Key: dk_…</p>
                </div>
                <div className="bg-black/30 rounded-lg p-4 border border-white/5">
                  <Zap className="w-5 h-5 text-cyan-300 mb-2" />
                  <p className="text-xs font-mono text-zinc-500 mb-1">RESPONSE HEADERS</p>
                  <p className="font-mono text-[11px] text-white">X-RateLimit-Limit-Month</p>
                  <p className="font-mono text-[11px] text-white">X-RateLimit-Remaining-Month</p>
                  <p className="font-mono text-[11px] text-white">X-RateLimit-Burst-Per-Sec</p>
                </div>
              </div>

              <div className="mt-4 overflow-hidden rounded-lg border border-white/10">
                <table className="w-full text-sm">
                  <thead className="bg-white/[0.03] text-zinc-400">
                    <tr>
                      <th className="text-left font-medium px-4 py-2">Plan</th>
                      <th className="text-left font-medium px-4 py-2">Monthly quota</th>
                      <th className="text-left font-medium px-4 py-2">Burst</th>
                      <th className="text-left font-medium px-4 py-2">Bulk</th>
                      <th className="text-left font-medium px-4 py-2">Watchlist size</th>
                      <th className="text-left font-medium px-4 py-2">SSE feed</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono text-zinc-300">
                    <tr className="border-t border-white/10">
                      <td className="px-4 py-2 text-zinc-400">FREE</td>
                      <td className="px-4 py-2">—</td>
                      <td className="px-4 py-2">—</td>
                      <td className="px-4 py-2">—</td>
                      <td className="px-4 py-2">—</td>
                      <td className="px-4 py-2">—</td>
                    </tr>
                    <tr className="border-t border-white/10">
                      <td className="px-4 py-2 text-cyan-300">PRO</td>
                      <td className="px-4 py-2">5,000 req</td>
                      <td className="px-4 py-2">5 req/s</td>
                      <td className="px-4 py-2 text-zinc-500">—</td>
                      <td className="px-4 py-2">25</td>
                      <td className="px-4 py-2 text-emerald-400">yes</td>
                    </tr>
                    <tr className="border-t border-white/10">
                      <td className="px-4 py-2 text-cyan-300">ENTERPRISE</td>
                      <td className="px-4 py-2">50,000 req</td>
                      <td className="px-4 py-2">20 req/s</td>
                      <td className="px-4 py-2 text-emerald-400">100/req</td>
                      <td className="px-4 py-2">200</td>
                      <td className="px-4 py-2 text-emerald-400">yes</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="bg-black/30 rounded-lg p-4 border border-white/10">
                  <p className="text-[11px] font-mono text-zinc-500 mb-2">WEBHOOK SIGNATURE</p>
                  <p className="text-xs text-zinc-300 mb-3">
                    When a watchlist target crosses its risk threshold we POST to your <code className="text-cyan-300 font-mono">webhook_url</code> with header:
                  </p>
                  <pre className="text-[11px] font-mono text-cyan-200 bg-black/40 rounded p-2 overflow-x-auto">X-DarkShare-Signature: hex(HMAC_SHA256(your_api_secret, body))</pre>
                  <p className="text-[11px] text-zinc-500 mt-2">
                    Verify by recomputing on your side; reject mismatches. Payload includes <code className="font-mono">event</code>, <code className="font-mono">target</code>, <code className="font-mono">riskScore</code>, <code className="font-mono">findings</code>.
                  </p>
                </div>

                <div className="bg-black/30 rounded-lg p-4 border border-white/10">
                  <p className="text-[11px] font-mono text-zinc-500 mb-2">HTTP STATUS CODES</p>
                  <ul className="text-xs text-zinc-300 space-y-1 font-mono">
                    <li><span className="text-emerald-400">200</span> success</li>
                    <li><span className="text-amber-400">400</span> bad request / validation error</li>
                    <li><span className="text-amber-400">401</span> missing or invalid API key</li>
                    <li><span className="text-amber-400">403</span> tier-gated endpoint or suspended account</li>
                    <li><span className="text-rose-400">429</span> burst or monthly quota exceeded (see <code>Retry-After</code>)</li>
                    <li><span className="text-rose-400">500</span> internal error — safe to retry</li>
                  </ul>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </PublicShell>
  );
}
