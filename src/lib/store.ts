import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import type { AnalysisJob, CorpusUpload, PMDDReport } from "./types";

type StoreMaps = {
  corpora: Map<string, CorpusUpload>;
  jobs: Map<string, AnalysisJob>;
  reports: Map<string, PMDDReport>;
};

const globalForPmdd = globalThis as typeof globalThis & {
  __pmddStore?: StoreMaps;
};

function getMaps(): StoreMaps {
  if (!globalForPmdd.__pmddStore) {
    globalForPmdd.__pmddStore = {
      corpora: new Map(),
      jobs: new Map(),
      reports: new Map(),
    };
  }
  return globalForPmdd.__pmddStore;
}

const UPLOAD_DIR = path.join(process.cwd(), "uploads", "corpora");
const REPORT_DIR = path.join(process.cwd(), "uploads", "reports");

async function ensureDirs() {
  await mkdir(UPLOAD_DIR, { recursive: true });
  await mkdir(REPORT_DIR, { recursive: true });
}

function corpusPath(id: string) {
  return path.join(UPLOAD_DIR, `${id}.json`);
}

function reportPath(id: string) {
  return path.join(REPORT_DIR, `${id}.json`);
}

export const store = {
  async saveCorpus(corpus: CorpusUpload) {
    getMaps().corpora.set(corpus.id, corpus);
    try {
      await ensureDirs();
      await writeFile(corpusPath(corpus.id), JSON.stringify(corpus), "utf-8");
    } catch (e) {
      console.warn("Corpus disk persist failed:", e);
    }
    return corpus;
  },

  getCorpus(id: string) {
    return getMaps().corpora.get(id);
  },

  async loadCorpus(id: string): Promise<CorpusUpload | undefined> {
    const cached = getMaps().corpora.get(id);
    if (cached) return cached;

    try {
      const raw = await readFile(corpusPath(id), "utf-8");
      const corpus = JSON.parse(raw) as CorpusUpload;
      getMaps().corpora.set(id, corpus);
      return corpus;
    } catch {
      return undefined;
    }
  },

  saveJob(job: AnalysisJob) {
    getMaps().jobs.set(job.id, job);
    return job;
  },

  getJob(id: string) {
    return getMaps().jobs.get(id);
  },

  updateJob(id: string, patch: Partial<AnalysisJob>) {
    const job = getMaps().jobs.get(id);
    if (!job) return undefined;
    const updated = { ...job, ...patch };
    getMaps().jobs.set(id, updated);
    return updated;
  },

  async saveReport(report: PMDDReport) {
    getMaps().reports.set(report.id, report);
    try {
      await ensureDirs();
      await writeFile(reportPath(report.id), JSON.stringify(report), "utf-8");
    } catch (e) {
      console.warn("Report disk persist failed:", e);
    }
    return report;
  },

  getReport(id: string) {
    return getMaps().reports.get(id);
  },

  async loadReport(id: string): Promise<PMDDReport | undefined> {
    const cached = getMaps().reports.get(id);
    if (cached) return cached;

    try {
      const raw = await readFile(reportPath(id), "utf-8");
      const report = JSON.parse(raw) as PMDDReport;
      getMaps().reports.set(id, report);
      return report;
    } catch {
      return undefined;
    }
  },

  listReports() {
    return Array.from(getMaps().reports.values());
  },
};
