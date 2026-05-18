"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Brain,
  FileSearch,
  Layers,
  Sparkles,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";

const features = [
  {
    icon: Brain,
    title: "5-Agent Architecture",
    desc: "Preprocessor, Pragmatic, Semantic, Statistician, and Orchestrator agents work in concert.",
  },
  {
    icon: FileSearch,
    title: "PDF & Corpus Upload",
    desc: "Analyze TXT, CSV, JSON, and PDF corpora with automatic text extraction.",
  },
  {
    icon: BarChart3,
    title: "Research-Grade Analytics",
    desc: "Speech acts, Gricean maxims, semantic fields, MI scores, and keyness analysis.",
  },
  {
    icon: Layers,
    title: "Academic Reports",
    desc: "Export citation-ready PDF reports matching PMDD v2.0 specification.",
  },
];

const agents = [
  "Corpus Preprocessor",
  "Pragmatic Analyzer",
  "Semantic & Register",
  "Corpus Statistician",
  "Orchestrator",
];

export default function LandingPage() {
  return (
    <div className="relative overflow-hidden">
      <section className="mx-auto max-w-7xl px-4 pb-24 pt-12 text-center sm:px-6 sm:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1 text-xs font-medium text-cyan-400">
            <Sparkles className="h-3 w-3" />
            PMDD v2.0 — Multi-Agent Linguistic System
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl">
            <span className="neon-text">Pragmatic Meaning</span>
            <br />
            Drift Detector
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg opacity-70">
            Advanced agentic AI for pragmatic drift analysis, semantic field mapping,
            corpus linguistics, and cross-agent synthesis — built for researchers.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/dashboard" className="btn-primary text-base px-8 py-3">
              <Zap className="h-5 w-5" />
              Start Analysis
            </Link>
            <Link href="/reports/demo" className="btn-ghost text-base px-8 py-3">
              View Sample Report
            </Link>
          </div>
        </motion.div>

        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {agents.map((name, i) => (
            <span
              key={name}
              className="glass animate-float rounded-full px-4 py-2 text-xs font-medium"
              style={{ animationDelay: `${i * 0.5}s` }}
            >
              Agent {i + 1}: {name}
            </span>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-24 sm:grid-cols-2 lg:grid-cols-4 sm:px-6">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <GlassCard className="h-full transition-colors hover:border-cyan-500/30">
              <f.icon className="mb-3 h-8 w-8 text-cyan-400" />
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm opacity-70">{f.desc}</p>
            </GlassCard>
          </motion.div>
        ))}
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-32 text-center sm:px-6">
        <GlassCard strong className="p-10">
          <h2 className="section-title neon-text">Ready for research?</h2>
          <p className="mt-4 opacity-70">
            Upload your corpus, watch the 5-agent pipeline run, and export a full
            academic PDF report in minutes.
          </p>
          <Link href="/dashboard" className="btn-primary mt-8 inline-flex">
            Launch Dashboard
          </Link>
        </GlassCard>
      </section>
    </div>
  );
}
