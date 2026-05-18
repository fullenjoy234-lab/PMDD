"use client";

import { motion } from "framer-motion";

interface DriftGaugeProps {
  label: string;
  value: number;
  max?: number;
  color?: string;
}

export function DriftGauge({ label, value, max = 100, color = "#22d3ee" }: DriftGaugeProps) {
  const pct = Math.min(100, (value / max) * 100);
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative h-28 w-28">
        <svg className="-rotate-90" viewBox="0 0 100 100" aria-hidden>
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" className="opacity-10" />
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold">{value}</span>
          <span className="text-xs opacity-60">/ {max}</span>
        </div>
      </div>
      <span className="text-center text-sm font-medium">{label}</span>
    </div>
  );
}
