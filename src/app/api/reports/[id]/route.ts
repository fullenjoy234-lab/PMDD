import { NextRequest, NextResponse } from "next/server";
import { buildDemoReport } from "@/lib/demo-report";
import { ensureDemoReport } from "@/lib/init-store";
import { store } from "@/lib/store";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await ensureDemoReport();

  if (id === "demo") {
    const demo = buildDemoReport("Political Discourse Corpus 2024");
    return NextResponse.json(demo);
  }

  const report = (await store.loadReport(id)) ?? store.getReport(id);
  if (!report) {
    return NextResponse.json({ error: "Report not found" }, { status: 404 });
  }

  return NextResponse.json(report);
}
