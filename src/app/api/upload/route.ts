import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { parseCorpusFile } from "@/lib/corpus-parser";
import { ensureDemoReport } from "@/lib/init-store";
import { store } from "@/lib/store";
import type { CorpusUpload } from "@/lib/types";

const MAX_SIZE = 25 * 1024 * 1024;

export async function POST(req: NextRequest) {
  await ensureDemoReport();
  try {
    const form = await req.formData();
    const file = form.get("file") as File | null;
    const keywordsRaw = (form.get("keywords") as string) ?? "";

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: "File exceeds 25MB limit" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const parsed = await parseCorpusFile(buffer, file.name, file.type);
    const targetKeywords = keywordsRaw
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean);

    const corpus: CorpusUpload = {
      id: uuidv4(),
      filename: file.name,
      format: parsed.format,
      text: parsed.text,
      metadata: {
        corpusName: file.name.replace(/\.[^.]+$/, ""),
        fileFormat: parsed.format,
        targetKeywords:
          targetKeywords.length > 0
            ? targetKeywords
            : ["reform", "accountability", "governance"],
        ...parsed.metadata,
      },
      uploadedAt: new Date().toISOString(),
    };

    await store.saveCorpus(corpus);

    return NextResponse.json({
      corpusId: corpus.id,
      format: corpus.format,
      metadata: corpus.metadata,
      preview: parsed.text.slice(0, 500),
    });
  } catch (e) {
    console.error("Upload error:", e);
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Upload failed" },
      { status: 500 }
    );
  }
}
