import { NextRequest, NextResponse } from "next/server";
import { renderToBuffer } from "@react-pdf/renderer";
import React from "react";
import { buildDemoReport } from "@/lib/demo-report";
import { ensureDemoReport } from "@/lib/init-store";
import { ReportPDF } from "@/lib/pdf/report-document";
import { store } from "@/lib/store";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await ensureDemoReport();

    let report = (await store.loadReport(id)) ?? store.getReport(id);
    if (!report && id === "demo") {
      report = buildDemoReport("Political Discourse Corpus 2024");
    }
    if (!report) {
      return NextResponse.json({ error: "Report not found" }, { status: 404 });
    }

    const buffer = await renderToBuffer(<ReportPDF report={report} />);

    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="PMDD_Report_${report.meta.corpusName.replace(/\s+/g, "_")}.pdf"`,
      },
    });
  } catch (e) {
    console.error("PDF generation error:", e);
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "PDF generation failed" },
      { status: 500 }
    );
  }
}
