"use client";

import {
  Line,
  LineChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { GriceRow } from "@/lib/types";

export function GriceChart({ data }: { data: GriceRow[] }) {
  const chartData = data.map((row) => ({
    maxim: row.maxim,
    "Sec. 1": row.section1,
    "Sec. 2": row.section2,
    "Sec. 3": row.section3,
  }));

  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
        <XAxis dataKey="maxim" tick={{ fill: "currentColor", fontSize: 12 }} />
        <YAxis tick={{ fill: "currentColor", fontSize: 12 }} label={{ value: "/100 segs", angle: -90, position: "insideLeft" }} />
        <Tooltip contentStyle={{ background: "rgba(15,23,42,0.95)", borderRadius: "12px" }} />
        <Line type="monotone" dataKey="Sec. 1" stroke="#22d3ee" strokeWidth={2} dot />
        <Line type="monotone" dataKey="Sec. 2" stroke="#a78bfa" strokeWidth={2} dot />
        <Line type="monotone" dataKey="Sec. 3" stroke="#f472b6" strokeWidth={2} dot />
      </LineChart>
    </ResponsiveContainer>
  );
}
