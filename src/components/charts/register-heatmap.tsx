"use client";

import type { RegisterRow } from "@/lib/types";
import { cn } from "@/lib/utils";

function parsePercent(s: string): number {
  const m = s.match(/(\d+)/);
  return m ? parseInt(m[1], 10) : 0;
}

export function RegisterHeatmap({ data }: { data: RegisterRow[] }) {
  const sections = ["Section 1", "Section 2", "Section 3"];
  const cols = ["section1", "section2", "section3"] as const;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm" role="grid" aria-label="Register distribution heatmap">
        <thead>
          <tr>
            <th className="p-2 text-left font-semibold text-cyan-500">Register</th>
            {sections.map((s) => (
              <th key={s} className="p-2 text-center font-semibold">
                {s}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.level}>
              <td className="p-2 font-medium">{row.level}</td>
              {cols.map((col) => {
                const val = parsePercent(row[col]);
                return (
                  <td key={col} className="p-1">
                    <div
                      className={cn(
                        "rounded-lg px-2 py-3 text-center text-xs font-medium",
                        val > 35 && "bg-cyan-500/40 text-white",
                        val > 25 && val <= 35 && "bg-cyan-500/25",
                        val > 15 && val <= 25 && "bg-violet-500/20",
                        val <= 15 && "bg-white/5"
                      )}
                      title={row[col]}
                    >
                      {row[col]}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
