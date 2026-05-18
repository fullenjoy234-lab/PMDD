"use client";

import { Download, FileText } from "lucide-react";
import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { SpeechActChart } from "@/components/charts/speech-act-chart";
import { GriceChart } from "@/components/charts/grice-chart";
import { RegisterHeatmap } from "@/components/charts/register-heatmap";
import { DriftGauge } from "@/components/charts/drift-gauge";
import type { PMDDReport } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ReportViewer({ report }: { report: PMDDReport }) {
  const pdfUrl = `/api/reports/${report.id === "demo-report-pmdd-v2" ? "demo" : report.id}/pdf`;

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 pb-24">
      <header className="glass-strong p-8 text-center">
        <p className="text-xs uppercase tracking-widest text-cyan-500">
          Confidential Research Output — For Academic Use
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold md:text-4xl">
          PMDD — Pragmatic Meaning Drift Detector
        </h1>
        <p className="mt-2 opacity-70">Agentic AI Linguistic Analysis Report | {report.meta.systemVersion}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <a href={pdfUrl} className="btn-primary" download>
            <Download className="h-4 w-4" />
            Download PDF
          </a>
          <Link href="/analytics" className="btn-ghost">
            View Analytics
          </Link>
        </div>
      </header>

      <GlassCard title="Overall Meaning Drift" strong>
        <div className="flex flex-wrap items-center justify-center gap-8 py-4">
          <DriftGauge label="Overall" value={report.scores.overall} color="#a78bfa" />
          <DriftGauge label="Pragmatic" value={report.scores.pragmatic} />
          <DriftGauge label="Semantic" value={report.scores.semantic} color="#f472b6" />
          <DriftGauge label="Register" value={report.scores.register} color="#34d399" />
        </div>
        <p className="mt-4 text-center text-sm">
          Category:{" "}
          <span className="font-semibold uppercase text-amber-400">{report.scores.category}</span>
          {" · "}
          Corpus coverage: {Math.round(report.scores.corpusCoverage * 100)}%
        </p>
      </GlassCard>

      <GlassCard title="1. Report Overview & Corpus Metadata">
        <table className="data-table">
          <tbody>
            {[
              ["Corpus Name", report.meta.corpusName],
              ["File Format", `.${report.meta.fileFormat}`],
              ["Total Tokens", report.meta.totalTokens],
              ["Total Sentences", report.meta.totalSentences],
              ["Vocabulary (TTR)", `${report.meta.vocabularySize} / ${report.meta.ttr}%`],
              ["Sections", report.meta.sections],
              ["Target Keywords", report.meta.targetKeywords.join(", ")],
              ["Language", report.meta.language],
            ].map(([k, v]) => (
              <tr key={String(k)}>
                <th className="w-1/3">{k}</th>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>

      <GlassCard title="2. Executive Summary">
        <p className="text-sm leading-relaxed opacity-90">{report.executiveSummary}</p>
      </GlassCard>

      <GlassCard title="3. Section A — Pragmatic Drift Analysis" subtitle="Speech Act Theory · Gricean Pragmatics">
        <h3 className="mb-2 text-sm font-semibold text-cyan-500">3.1 Speech Act Distribution</h3>
        <SpeechActChart data={report.pragmatic.speechActs} />
        <p className="mt-2 text-xs opacity-60">Chi-square p-value: {report.pragmatic.chiSquareP}</p>

        <h3 className="mb-2 mt-6 text-sm font-semibold text-cyan-500">3.2 Gricean Maxim Violations</h3>
        <GriceChart data={report.pragmatic.griceanViolations} />

        <h3 className="mb-2 mt-6 text-sm font-semibold">Corpus Evidence</h3>
        {report.pragmatic.evidence.map((ev) => (
          <blockquote key={ev.segmentId} className="mb-4 border-l-2 border-cyan-500/50 pl-4 text-sm">
            <p className="italic opacity-80">&ldquo;{ev.text}&rdquo;</p>
            <p className="mt-1 text-xs">
              <FileText className="mr-1 inline h-3 w-3" />
              {ev.segmentId} — {ev.speechAct}: {ev.analysis}
            </p>
          </blockquote>
        ))}
      </GlassCard>

      <GlassCard title="4. Section B — Semantic Field & Register">
        <table className="data-table mb-6">
          <thead>
            <tr>
              <th>Keyword</th>
              <th>Section 1</th>
              <th>Section 2</th>
              <th>Section 3</th>
              <th>Drift</th>
            </tr>
          </thead>
          <tbody>
            {report.semanticRegister.driftMap.map((row) => (
              <tr key={row.keyword}>
                <td className="font-medium">{row.keyword}</td>
                <td>{row.field1}</td>
                <td>{row.field2}</td>
                <td>{row.field3}</td>
                <td>{row.driftType}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h3 className="mb-2 text-sm font-semibold">4.2 Register Shift Analysis</h3>
        <RegisterHeatmap data={report.semanticRegister.registerDistribution} />
      </GlassCard>

      <GlassCard title="5. Section C — Corpus Statistical Analysis">
        <table className="data-table mb-4">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Sec 1</th>
              <th>Sec 2</th>
              <th>Sec 3</th>
            </tr>
          </thead>
          <tbody>
            {report.corpusStats.frequencyTop10.map((row) => (
              <tr key={row.rank}>
                <td>{row.rank}</td>
                <td>{row.section1Word} ({row.section1Freq})</td>
                <td>{row.section2Word} ({row.section2Freq})</td>
                <td>{row.section3Word} ({row.section3Freq})</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3 className="mb-2 text-sm font-semibold">Collocation & MI Scores</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Keyword</th>
              <th>Collocate</th>
              <th>Section</th>
              <th>MI</th>
              <th>Interpretation</th>
            </tr>
          </thead>
          <tbody>
            {report.corpusStats.collocations.map((row, i) => (
              <tr key={i}>
                <td>{row.keyword}</td>
                <td>{row.collocate}</td>
                <td>{row.section}</td>
                <td>{row.miScore}</td>
                <td className="text-xs">{row.interpretation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>

      <GlassCard title="6. Section D — Theoretical Interpretation">
        {Object.entries(report.theoreticalInterpretation).map(([key, text]) => (
          <div key={key} className="mb-4">
            <h3 className="text-sm font-semibold capitalize text-violet-400">{key}</h3>
            <p className="mt-1 text-sm leading-relaxed opacity-90">{text}</p>
          </div>
        ))}
      </GlassCard>

      <GlassCard title="7. Section E — Cross-Agent Synthesis">
        <table className="data-table">
          <thead>
            <tr>
              <th>Finding</th>
              <th>Agent 2</th>
              <th>Agent 3</th>
              <th>Agent 4</th>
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
                <td>
                  <span
                    className={cn(
                      "rounded px-2 py-0.5 text-xs font-bold",
                      row.confidence === "HIGH" && "bg-cyan-500/20 text-cyan-400",
                      row.confidence === "MODERATE" && "bg-amber-500/20 text-amber-400",
                      row.confidence === "STABLE" && "bg-emerald-500/20 text-emerald-400"
                    )}
                  >
                    {row.confidence}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>

      <GlassCard title="8. Drift Score Justification & Conclusions">
        <p className="text-sm">{report.driftJustification.breakdown}</p>
        <p className="mt-4 text-sm leading-relaxed">{report.driftJustification.conclusions}</p>
        <p className="mt-4 text-xs opacity-70">{report.driftJustification.limitations}</p>
      </GlassCard>

      <GlassCard title="9. Agent Performance & Memory Log">
        <table className="data-table">
          <thead>
            <tr>
              <th>Agent</th>
              <th>Status</th>
              <th>Segments</th>
              <th>Re-runs</th>
              <th>Memory</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {report.agentLog.map((row, i) => (
              <tr key={i}>
                <td>{row.agent}</td>
                <td>{row.status}</td>
                <td>{row.segmentsProcessed}</td>
                <td>{row.reruns}</td>
                <td className="text-xs">{row.memoryEntry}</td>
                <td>{row.processingTime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>

      <GlassCard title="10. Raw Evidence Index">
        {report.rawEvidenceIndex.map((ev) => (
          <div key={ev.segmentId} className="mb-4 border-b border-[var(--pmdd-border)] pb-4 last:border-0">
            <p className="text-xs font-mono text-cyan-500">
              {ev.segmentId} — Section {ev.section}, {ev.position} — {ev.flaggedBy}
            </p>
            <p className="mt-1 text-sm italic">&ldquo;{ev.verbatimText}&rdquo;</p>
            <p className="mt-1 text-xs opacity-70">{ev.analysisFlags}</p>
          </div>
        ))}
      </GlassCard>

      <GlassCard title="References">
        <ul className="list-inside list-disc space-y-1 text-xs opacity-80">
          {report.references.map((ref, i) => (
            <li key={i}>{ref}</li>
          ))}
        </ul>
      </GlassCard>
    </div>
  );
}
