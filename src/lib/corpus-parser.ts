import type { FileFormat } from "./types";
import {
  countParagraphs,
  countSentences,
  countTokens,
  detectSections,
  estimateVocabulary,
} from "./utils";

export interface ParsedCorpus {
  text: string;
  format: FileFormat;
  metadata: {
    totalTokens: number;
    totalSentences: number;
    totalParagraphs: number;
    vocabularySize: number;
    ttr: number;
    sections: number;
    pageCount?: number;
    extractionMethod?: string;
  };
}

export async function parseCorpusFile(
  buffer: Buffer,
  filename: string,
  mimeType: string
): Promise<ParsedCorpus> {
  const ext = filename.split(".").pop()?.toLowerCase() ?? "txt";
  let format: FileFormat = "txt";
  let text = "";
  let pageCount: number | undefined;
  let extractionMethod: string | undefined;

  if (ext === "pdf" || mimeType === "application/pdf") {
    format = "pdf";
    const pdfParse = (await import("pdf-parse")).default;
    const data = await pdfParse(buffer);
    text = data.text;
    pageCount = data.numpages;
    extractionMethod = "pdf-parse";
  } else if (ext === "json") {
    format = "json";
    const parsed = JSON.parse(buffer.toString("utf-8"));
    if (typeof parsed === "string") text = parsed;
    else if (Array.isArray(parsed)) text = parsed.map(String).join("\n\n");
    else if (parsed.text) text = String(parsed.text);
    else if (parsed.corpus) text = String(parsed.corpus);
    else text = JSON.stringify(parsed, null, 2);
  } else if (ext === "csv") {
    format = "csv";
    const lines = buffer.toString("utf-8").split("\n");
    text = lines
      .slice(1)
      .map((line) => {
        const cols = line.split(",");
        return cols[cols.length - 1]?.replace(/^"|"$/g, "") ?? line;
      })
      .filter(Boolean)
      .join("\n\n");
  } else {
    format = "txt";
    text = buffer.toString("utf-8");
  }

  text = text.replace(/\r\n/g, "\n").trim();
  const { types, ttr } = estimateVocabulary(text);
  const sections = detectSections(text);

  return {
    text,
    format,
    metadata: {
      totalTokens: countTokens(text),
      totalSentences: countSentences(text),
      totalParagraphs: countParagraphs(text),
      vocabularySize: types,
      ttr,
      sections: Math.max(sections.length, 1),
      pageCount,
      extractionMethod,
    },
  };
}
