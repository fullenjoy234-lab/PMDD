"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ReportViewer } from "@/components/report/report-viewer";
import type { PMDDReport } from "@/lib/types";

export default function ReportPage() {
  const params = useParams();
  const id = params.id as string;
  const [report, setReport] = useState<PMDDReport | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/reports/${id}`)
      .then((r) => {
        if (!r.ok) throw new Error("Report not found");
        return r.json();
      })
      .then(setReport)
      .catch((e) => setError(e.message));
  }, [id]);

  if (error) {
    return (
      <p className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
        <span className="text-red-400">{error}</span>
        <a href="/reports/demo" className="btn-ghost inline-block">
          View demo report
        </a>
      </p>
    );
  }

  if (!report) {
    return (
      <p className="flex min-h-[50vh] items-center justify-center animate-pulse opacity-60">
        Generating report view…
      </p>
    );
  }

  return <ReportViewer report={report} />;
}
