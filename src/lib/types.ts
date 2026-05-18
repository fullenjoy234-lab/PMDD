export type FileFormat = "txt" | "csv" | "json" | "pdf";
export type DriftCategory = "minimal" | "moderate" | "high" | "critical";
export type AgentStatus = "idle" | "running" | "complete" | "error";
export type ConfidenceLevel = "HIGH" | "MODERATE" | "STABLE";

export interface CorpusMetadata {
  corpusName: string;
  fileFormat: FileFormat;
  totalTokens: number;
  totalSentences: number;
  totalParagraphs: number;
  vocabularySize: number;
  ttr: number;
  sections: number;
  language: string;
  encoding: string;
  targetKeywords: string[];
  analysisDate: string;
  systemVersion: string;
  pageCount?: number;
  extractionMethod?: string;
}

export interface DriftScores {
  overall: number;
  pragmatic: number;
  semantic: number;
  register: number;
  corpusCoverage: number;
  category: DriftCategory;
}

export interface SpeechActRow {
  type: string;
  section1: number;
  section2: number;
  section3: number;
  drift: string;
  significance: string;
}

export interface GriceRow {
  maxim: string;
  section1: number;
  section2: number;
  section3: number;
  change: string;
  interpretation: string;
}

export interface CorpusEvidence {
  segmentId: string;
  text: string;
  speechAct?: string;
  analysis: string;
  politenessScore?: number;
  ftaLevel?: number;
}

export interface SemanticDriftRow {
  keyword: string;
  field1: string;
  field2: string;
  field3: string;
  driftType: string;
  classification: string;
}

export interface RegisterRow {
  level: string;
  section1: string;
  section2: string;
  section3: string;
  hallidayVariable: string;
}

export interface FrequencyRow {
  rank: number;
  section1Word: string;
  section1Freq: number;
  section2Word: string;
  section2Freq: number;
  section3Word: string;
  section3Freq: number;
}

export interface CollocationRow {
  keyword: string;
  collocate: string;
  section: string;
  freq: number;
  miScore: number;
  logLikelihood: number;
  interpretation: string;
}

export interface KeynessRow {
  rank: number;
  word: string;
  keyInSection: string;
  llScore: number;
  pValue: string;
  relativeFreq: number;
  semanticField: string;
}

export interface SynthesisRow {
  finding: string;
  agent2: string;
  agent3: string;
  agent4: string;
  confidence: ConfidenceLevel;
  evidence: string;
}

export interface AgentLogRow {
  agent: string;
  status: string;
  segmentsProcessed: number;
  reruns: number;
  memoryEntry: string;
  processingTime: string;
}

export interface RawEvidenceEntry {
  segmentId: string;
  section: number;
  position: string;
  flaggedBy: string;
  verbatimText: string;
  analysisFlags: string;
}

export interface PMDDReport {
  id: string;
  meta: CorpusMetadata;
  scores: DriftScores;
  executiveSummary: string;
  pragmatic: {
    speechActs: SpeechActRow[];
    chiSquareP: number;
    griceanViolations: GriceRow[];
    evidence: CorpusEvidence[];
  };
  semanticRegister: {
    driftMap: SemanticDriftRow[];
    registerDistribution: RegisterRow[];
    evidence: CorpusEvidence[];
  };
  corpusStats: {
    frequencyTop10: FrequencyRow[];
    collocations: CollocationRow[];
    keyness: KeynessRow[];
    ttrBySection: { section: number; ttr: number }[];
  };
  theoreticalInterpretation: {
    grice: string;
    speechActs: string;
    semanticFields: string;
    register: string;
    cda: string;
  };
  crossAgentSynthesis: SynthesisRow[];
  driftJustification: {
    weights: { pragmatic: number; semantic: number; register: number };
    breakdown: string;
    conclusions: string;
    limitations: string;
  };
  agentLog: AgentLogRow[];
  rawEvidenceIndex: RawEvidenceEntry[];
  references: string[];
}

export interface CorpusUpload {
  id: string;
  filename: string;
  format: FileFormat;
  text: string;
  metadata: Partial<CorpusMetadata>;
  uploadedAt: string;
}

export interface AnalysisJob {
  id: string;
  corpusId: string;
  status: "queued" | "running" | "complete" | "error";
  currentAgent: number;
  agents: { id: number; name: string; status: AgentStatus; progress: number }[];
  reportId?: string;
  startedAt: string;
  completedAt?: string;
}

export const AGENTS = [
  { id: 1, name: "Corpus Preprocessor", short: "Preprocessor" },
  { id: 2, name: "Pragmatic Analyzer", short: "Pragmatic" },
  { id: 3, name: "Semantic & Register Analyzer", short: "Semantic" },
  { id: 4, name: "Corpus Statistician", short: "Statistician" },
  { id: 5, name: "Orchestrator & Report Generator", short: "Orchestrator" },
] as const;
