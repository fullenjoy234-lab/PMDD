"use client";

import { useEffect, useState } from "react";
import { SpeechActChart } from "@/components/charts/speech-act-chart";
import { GriceChart } from "@/components/charts/grice-chart";
import { RegisterHeatmap } from "@/components/charts/register-heatmap";
import { DriftGauge } from "@/components/charts/drift-gauge";
import { GlassCard } from "@/components/ui/glass-card";
import type { PMDDReport } from "@/lib/types";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function AnalyticsPage() {
  const [report, setReport] = useState<PMDDReport | null>(null);

  useEffect(() => {
    fetch("/api/reports/demo")
      .then((r) => r.json())
      .then(setReport);
  }, []);

  if (!report) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="animate-pulse opacity-60">Loading analytics…</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8">
      <header>
        <h1 className="section-title">Analytics</h1>
        <p className="mt-2 opacity-70">
          Semantic graphs, corpus statistics, speech act charts, and register heatmaps.
        </p>
      </header>

      <div className="flex flex-wrap justify-center gap-6">
        <DriftGauge label="Overall" value={report.scores.overall} color="#a78bfa" />
        <DriftGauge label="Pragmatic" value={report.scores.pragmatic} />
        <DriftGauge label="Semantic" value={report.scores.semantic} color="#f472b6" />
        <DriftGauge label="Register" value={report.scores.register} color="#34d399" />
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <GlassCard title="Speech Act Distribution" subtitle="Table 3.1">
          <SpeechActChart data={report.pragmatic.speechActs} />
        </GlassCard>
        <GlassCard title="Gricean Maxim Violations" subtitle="Table 3.2">
          <GriceChart data={report.pragmatic.griceanViolations} />
        </GlassCard>
      </div>

      <GlassCard title="Register Shift Heatmap" subtitle="Table 4.2">
        <RegisterHeatmap data={report.semanticRegister.registerDistribution} />
      </GlassCard>

      <GlassCard title="Type-Token Ratio by Section">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={report.corpusStats.ttrBySection}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
            <XAxis dataKey="section" tickFormatter={(s) => `Section ${s}`} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="ttr" fill="#22d3ee" radius={[4, 4, 0, 0]} name="TTR %" />
          </BarChart>
        </ResponsiveContainer>
      </GlassCard>

      <GlassCard title="Keyness Analysis" subtitle="Table 5.3">
        <table className="data-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Word</th>
              <th>Key Section</th>
              <th>LL</th>
              <th>Field</th>
            </tr>
          </thead>
          <tbody>
            {report.corpusStats.keyness.map((row) => (
              <tr key={row.rank}>
                <td>{row.rank}</td>
                <td className="font-medium">{row.word}</td>
                <td>{row.keyInSection}</td>
                <td>{row.llScore}</td>
                <td>{row.semanticField}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>

      <GlassCard title="Cross-Agent Synthesis Matrix" subtitle="Table 7.1">
        <table className="data-table">
          <thead>
            <tr>
              <th>Finding</th>
              <th>Pragmatic</th>
              <th>Semantic</th>
              <th>Statistical</th>
              <th>Confidence</th>
            </tr>
          </thead>
          <tbody>
            {report.crossAgentSynthesis.map((row, i) => (
              <tr key={i}>
                <td className="font-medium">{row.finding}</td>
                <td className="text-xs">{row.agent2}</td>
                <td className="text-xs">{row.agent3}</td>
                <td className="text-xs">{row.agent4}</td>
                <td>{row.confidence}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>
    </div>
  );
}
