"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { SpeechActRow } from "@/lib/types";

export function SpeechActChart({ data }: { data: SpeechActRow[] }) {
  const chartData = data.map((row) => ({
    name: row.type,
    "Section 1": row.section1,
    "Section 2": row.section2,
    "Section 3": row.section3,
  }));

  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
        <XAxis dataKey="name" tick={{ fill: "currentColor", fontSize: 12 }} />
        <YAxis tick={{ fill: "currentColor", fontSize: 12 }} unit="%" />
        <Tooltip
          contentStyle={{
            background: "rgba(15,23,42,0.95)",
            border: "1px solid rgba(34,211,238,0.3)",
            borderRadius: "12px",
          }}
        />
        <Legend />
        <Bar dataKey="Section 1" fill="#22d3ee" radius={[4, 4, 0, 0]} />
        <Bar dataKey="Section 2" fill="#a78bfa" radius={[4, 4, 0, 0]} />
        <Bar dataKey="Section 3" fill="#f472b6" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
