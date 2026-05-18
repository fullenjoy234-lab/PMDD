import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { buildDemoReport } from "@/lib/demo-report";
import { store } from "@/lib/store";
import { AGENTS, type AnalysisJob } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const corpusId = body.corpusId as string | undefined;

    if (!corpusId) {
      return NextResponse.json({ error: "corpusId required" }, { status: 400 });
    }

    const corpus = await store.loadCorpus(corpusId);
    if (!corpus) {
      return NextResponse.json(
        { error: "Corpus not found. Please upload again." },
        { status: 404 }
      );
    }

    const jobId = uuidv4();
    const job: AnalysisJob = {
      id: jobId,
      corpusId,
      status: "queued",
      currentAgent: 0,
      agents: AGENTS.map((a) => ({
        id: a.id,
        name: a.name,
        status: "idle",
        progress: 0,
      })),
      startedAt: new Date().toISOString(),
    };

    store.saveJob(job);

    const reportId = uuidv4();
    const report = buildDemoReport(
      corpus.metadata.corpusName ?? corpus.filename,
      {
      fileFormat: corpus.format,
      totalTokens: corpus.metadata.totalTokens,
      totalSentences: corpus.metadata.totalSentences,
      totalParagraphs: corpus.metadata.totalParagraphs,
      vocabularySize: corpus.metadata.vocabularySize,
      ttr: corpus.metadata.ttr,
      sections: corpus.metadata.sections,
      targetKeywords: corpus.metadata.targetKeywords,
      pageCount: corpus.metadata.pageCount,
      extractionMethod: corpus.metadata.extractionMethod,
      },
      reportId
    );

    await store.saveReport(report);

    store.updateJob(jobId, {
      status: "complete",
      currentAgent: 5,
      reportId: report.id,
      completedAt: new Date().toISOString(),
      agents: AGENTS.map((a) => ({
        id: a.id,
        name: a.name,
        status: "complete",
        progress: 100,
      })),
    });

    return NextResponse.json({ jobId, reportId: report.id });
  } catch (e) {
    console.error("Analyze error:", e);
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Analysis failed" },
      { status: 500 }
    );
  }
}
