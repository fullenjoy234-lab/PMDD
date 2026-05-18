"use client";

import { useEffect, useState } from "react";
import { AgentPipeline } from "@/components/pipeline/agent-pipeline";
import { GlassCard } from "@/components/ui/glass-card";
import { buildDemoReport } from "@/lib/demo-report";
import { AGENTS, type AgentStatus } from "@/lib/types";

export default function AgentsPage() {
  const report = buildDemoReport("Political Discourse Corpus 2024");
  const [agents, setAgents] = useState(
    AGENTS.map((a) => ({
      id: a.id,
      name: a.name,
      status: "complete" as AgentStatus,
      progress: 100,
    }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setAgents((prev) =>
        prev.map((a) => ({
          ...a,
          progress: a.status === "complete" ? 100 : Math.min(100, a.progress + 5),
        }))
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-8">
      <header>
        <h1 className="section-title">Agent Monitoring</h1>
        <p className="mt-2 opacity-70">
          Real-time status, episodic memory logs, and orchestration timeline.
        </p>
      </header>

      <AgentPipeline agents={agents} />

      <GlassCard title="Agent Performance Log" subtitle="Table 9.1 — Current run">
        <table className="data-table">
          <thead>
            <tr>
              <th>Agent</th>
              <th>Status</th>
              <th>Segments</th>
              <th>Re-runs</th>
              <th>Memory Entry</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {report.agentLog.map((row, i) => (
              <tr key={i}>
                <td>{row.agent}</td>
                <td className="text-emerald-400">{row.status}</td>
                <td>{row.segmentsProcessed}</td>
                <td>{row.reruns}</td>
                <td className="text-xs">{row.memoryEntry}</td>
                <td>{row.processingTime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>

      <GlassCard title="Episodic Memory System" subtitle="Vector store — demo log">
        <ul className="space-y-3 text-sm">
          <li className="rounded-lg border border-[var(--pmdd-border)] p-3">
            <span className="font-mono text-cyan-400">mem_001</span> — Directive drift
            pattern in political corpora; weight directive detection +0.15
          </li>
          <li className="rounded-lg border border-[var(--pmdd-border)] p-3">
            <span className="font-mono text-cyan-400">mem_002</span> — Field transfer
            template for keyword &quot;reform&quot; → Mobilisation/Action
          </li>
          <li className="rounded-lg border border-[var(--pmdd-border)] p-3">
            <span className="font-mono text-cyan-400">mem_003</span> — Register borrowing
            heuristic: formal lexis in informal segments
          </li>
        </ul>
        <p className="mt-4 text-xs opacity-60">
          Production: entries persist to Pinecone for adaptive learning across runs.
        </p>
      </GlassCard>
    </div>
  );
}
