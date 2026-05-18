"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { Play, FileText } from "lucide-react";
import { AgentPipeline } from "@/components/pipeline/agent-pipeline";
import { CorpusUpload } from "@/components/upload/corpus-upload";
import { DriftGauge } from "@/components/charts/drift-gauge";
import { GlassCard } from "@/components/ui/glass-card";
import { AGENTS, type AgentStatus } from "@/lib/types";

export default function DashboardPage() {
  const router = useRouter();
  const [keywords, setKeywords] = useState("reform, accountability, governance, mandate");
  const [corpusId, setCorpusId] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [agents, setAgents] = useState(
    AGENTS.map((a) => ({
      id: a.id,
      name: a.name,
      status: "idle" as AgentStatus,
      progress: 0,
    }))
  );
  const [reportId, setReportId] = useState<string | null>(null);
  const [analyzeError, setAnalyzeError] = useState<string | null>(null);

  const runAnalysis = useCallback(async () => {
    if (!corpusId) return;
    setAnalyzing(true);
    setReportId(null);
    setAnalyzeError(null);

    try {
    for (let i = 0; i < AGENTS.length; i++) {
      const agentId = AGENTS[i].id;
      setAgents((prev) =>
        prev.map((a) =>
          a.id === agentId ? { ...a, status: "running", progress: 0 } : a
        )
      );

      for (let p = 0; p <= 100; p += 25) {
        await new Promise((r) => setTimeout(r, 120));
        setAgents((prev) =>
          prev.map((a) => (a.id === agentId ? { ...a, progress: p } : a))
        );
      }

      setAgents((prev) =>
        prev.map((a) =>
          a.id === agentId ? { ...a, status: "complete", progress: 100 } : a
        )
      );
    }

    const res = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ corpusId }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error ?? "Analysis failed");
    }
    setReportId(data.reportId);
    } catch (e) {
      setAnalyzeError(e instanceof Error ? e.message : "Analysis failed");
      setAgents(
        AGENTS.map((a) => ({
          id: a.id,
          name: a.name,
          status: "idle" as AgentStatus,
          progress: 0,
        }))
      );
    } finally {
      setAnalyzing(false);
    }
  }, [corpusId]);

  const loadSample = useCallback(async () => {
    const res = await fetch("/data/sample-corpus/political-discourse.txt");
    const text = await res.text();
    const blob = new Blob([text], { type: "text/plain" });
    const file = new File([blob], "political-discourse.txt", { type: "text/plain" });
    const form = new FormData();
    form.append("file", file);
    form.append("keywords", keywords);
    const up = await fetch("/api/upload", { method: "POST", body: form });
    const data = await up.json();
    if (data.corpusId) setCorpusId(data.corpusId);
  }, [keywords]);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8">
      <header>
        <h1 className="section-title">Research Dashboard</h1>
        <p className="mt-2 opacity-70">
          Upload a corpus, configure keywords, and run the 5-agent PMDD pipeline.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-2">
        <GlassCard title="Corpus Upload" subtitle="TXT · CSV · JSON · PDF">
          <CorpusUpload
            keywords={keywords}
            onKeywordsChange={setKeywords}
            onUploaded={setCorpusId}
          />
          <button type="button" onClick={loadSample} className="btn-ghost mt-4 w-full text-sm">
            <FileText className="h-4 w-4" />
            Load sample corpus
          </button>
          {corpusId && (
            <p className="mt-2 text-xs text-cyan-400">Corpus ready: {corpusId.slice(0, 8)}…</p>
          )}
        </GlassCard>

        <GlassCard title="Drift Scores" subtitle="Preview after analysis">
          <div className="flex flex-wrap justify-center gap-6 py-4">
            <DriftGauge label="Overall" value={reportId ? 74 : 0} color="#a78bfa" />
            <DriftGauge label="Pragmatic" value={reportId ? 81 : 0} />
            <DriftGauge label="Semantic" value={reportId ? 68 : 0} color="#f472b6" />
            <DriftGauge label="Register" value={reportId ? 73 : 0} color="#34d399" />
          </div>
          <button
            type="button"
            onClick={runAnalysis}
            disabled={!corpusId || analyzing}
            className="btn-primary w-full disabled:opacity-50"
          >
            <Play className="h-4 w-4" />
            {analyzing ? "Running pipeline…" : "Run 5-Agent Analysis"}
          </button>
          {analyzeError && (
            <p className="mt-3 text-sm text-red-400" role="alert">
              {analyzeError}
            </p>
          )}
          {reportId && (
            <button
              type="button"
              onClick={() => router.push(`/reports/${reportId}`)}
              className="btn-ghost mt-3 w-full"
            >
              View full report →
            </button>
          )}
        </GlassCard>
      </div>

      <GlassCard title="Live Agent Pipeline">
        <AgentPipeline agents={agents} />
      </GlassCard>
    </div>
  );
}
