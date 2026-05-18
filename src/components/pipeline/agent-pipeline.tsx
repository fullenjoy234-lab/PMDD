"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Circle, Loader2 } from "lucide-react";
import { AGENTS, type AgentStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

interface AgentState {
  id: number;
  name: string;
  status: AgentStatus;
  progress: number;
}

export function AgentPipeline({ agents }: { agents: AgentState[] }) {
  return (
    <ol className="space-y-4" aria-label="Agent pipeline">
      {AGENTS.map((agent, i) => {
        const state = agents.find((a) => a.id === agent.id) ?? {
          id: agent.id,
          name: agent.name,
          status: "idle" as AgentStatus,
          progress: 0,
        };

        return (
          <li key={agent.id} className="relative">
            {i < AGENTS.length - 1 && (
              <div
                className={cn(
                  "absolute left-5 top-10 h-full w-0.5",
                  state.status === "complete" ? "bg-cyan-500/50" : "bg-white/10"
                )}
              />
            )}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "glass flex items-center gap-4 p-4",
                state.status === "running" && "ring-1 ring-cyan-500/50"
              )}
            >
              <StatusIcon status={state.status} />
              <div className="min-w-0 flex-1">
                <p className="font-semibold">
                  Agent {agent.id} — {agent.short}
                </p>
                <p className="text-xs opacity-60">{agent.name}</p>
                {state.status === "running" && (
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full bg-gradient-to-r from-cyan-500 to-violet-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${state.progress}%` }}
                    />
                  </div>
                )}
              </div>
              <span className="text-xs font-mono uppercase opacity-50">
                {state.status}
              </span>
            </motion.div>
          </li>
        );
      })}
    </ol>
  );
}

function StatusIcon({ status }: { status: AgentStatus }) {
  if (status === "complete")
    return <CheckCircle2 className="h-10 w-10 shrink-0 text-cyan-400" />;
  if (status === "running")
    return <Loader2 className="h-10 w-10 shrink-0 animate-spin text-violet-400" />;
  return <Circle className="h-10 w-10 shrink-0 opacity-30" />;
}
