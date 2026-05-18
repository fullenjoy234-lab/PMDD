import type { CorpusMetadata, PMDDReport } from "./types";
import { computeOverallScore, getDriftCategory } from "./utils";

export function buildDemoReport(
  corpusName: string,
  meta: Partial<CorpusMetadata> = {},
  reportId: string = DEMO_REPORT_ID
): PMDDReport {
  const pragmatic = meta.targetKeywords?.length ? 78 : 81;
  const semantic = 68;
  const register = 73;
  const overall = computeOverallScore(pragmatic, semantic, register);

  const fullMeta: CorpusMetadata = {
    corpusName: corpusName || "Political Discourse Corpus 2024",
    fileFormat: meta.fileFormat ?? "txt",
    totalTokens: meta.totalTokens ?? 4287,
    totalSentences: meta.totalSentences ?? 186,
    totalParagraphs: meta.totalParagraphs ?? 42,
    vocabularySize: meta.vocabularySize ?? 892,
    ttr: meta.ttr ?? 20.8,
    sections: meta.sections ?? 3,
    language: "English (auto-detect)",
    encoding: "UTF-8",
    targetKeywords: meta.targetKeywords ?? ["reform", "accountability", "governance", "mandate"],
    analysisDate: new Date().toISOString(),
    systemVersion: "PMDD v2.0",
    pageCount: meta.pageCount,
    extractionMethod: meta.extractionMethod,
  };

  return {
    id: reportId,
    meta: fullMeta,
    scores: {
      overall,
      pragmatic,
      semantic,
      register,
      corpusCoverage: 0.94,
      category: getDriftCategory(overall),
    },
    executiveSummary: `Analysis of ${fullMeta.totalSentences} corpus segments reveals statistically significant pragmatic and semantic drift across the corpus sections examined. The frequency of Directive speech acts increased from 18% in Corpus Section 1 to 34% in Corpus Section 3, indicating a measurable shift toward mobilising or prescriptive discourse (see Section 3.1). Gricean Maxim of Quantity violations show a 42% increase in later sections, consistent with increased implicitness and pragmatic complexity (Section 3.2). At the semantic level, the target keyword "reform" demonstrated drift from the Policy/Governance semantic field to the Mobilisation/Action field across corpus sections (Section 4.1), corroborated by collocation analysis showing statistically significant new co-occurrence partners (MI > 3.0, Section 5.2). Register analysis identified 12 instances of formal-to-informal register borrowing (Section 4.2). The Overall Meaning Drift Score of ${overall}/100 places this corpus in the high drift category, justifying further sociolinguistic investigation.`,
    pragmatic: {
      speechActs: [
        { type: "Assertive", section1: 42, section2: 35, section3: 28, drift: "-14%", significance: "Factual / propositional content ratio" },
        { type: "Directive", section1: 18, section2: 28, section3: 34, drift: "+16%", significance: "Mobilising / prescriptive force" },
        { type: "Commissive", section1: 15, section2: 14, section3: 16, drift: "+1%", significance: "Speaker commitment, hedging patterns" },
        { type: "Expressive", section1: 14, section2: 13, section3: 12, drift: "-2%", significance: "Affective and evaluative stance" },
        { type: "Declaration", section1: 11, section2: 10, section3: 10, drift: "-1%", significance: "Institutional / performative register" },
      ],
      chiSquareP: 0.003,
      griceanViolations: [
        { maxim: "Quantity", section1: 8, section2: 14, section3: 18, change: "+10", interpretation: "Implicitness or redundancy shift" },
        { maxim: "Quality", section1: 5, section2: 7, section3: 9, change: "+4", interpretation: "Hedging / epistemic stance" },
        { maxim: "Relation", section1: 3, section2: 5, section3: 6, change: "+3", interpretation: "Topic drift / digressiveness" },
        { maxim: "Manner", section1: 4, section2: 8, section3: 11, change: "+7", interpretation: "Register shift / specialisation" },
      ],
      evidence: [
        {
          segmentId: "SEG-042",
          text: "We must act now to implement comprehensive reform across all sectors without further delay.",
          speechAct: "Directive",
          analysis: "The illocutionary force commands the addressee toward specified action, consistent with Searle's (1969) category of directives.",
          politenessScore: 2,
          ftaLevel: 4,
        },
        {
          segmentId: "SEG-008",
          text: "Historical data suggests that policy outcomes have remained stable over the past decade.",
          speechAct: "Assertive",
          analysis: "Typical of Section 1 discourse — propositional content without directive force.",
          politenessScore: 4,
          ftaLevel: 1,
        },
      ],
    },
    semanticRegister: {
      driftMap: [
        { keyword: "reform", field1: "Policy/Governance (38%)", field2: "Mobilisation/Action (52%)", field3: "Mobilisation/Action (61%)", driftType: "Field Transfer", classification: "Lexical broadening (Traugott 1989)" },
        { keyword: "accountability", field1: "Institutional (45%)", field2: "Institutional (42%)", field3: "Ethical/Moral (48%)", driftType: "Late Shift", classification: "Pragmatic strengthening" },
        { keyword: "governance", field1: "Administrative (52%)", field2: "Administrative (50%)", field3: "Administrative (51%)", driftType: "Stable", classification: "No significant drift detected" },
        { keyword: "mandate", field1: "Legal/Constitutional (41%)", field2: "Political Authority (55%)", field3: "Political Authority (58%)", driftType: "Early Shift", classification: "Semantic narrowing" },
      ],
      registerDistribution: [
        { level: "Formal", section1: "32% (n=28)", section2: "28% (n=24)", section3: "41% (n=35)", hallidayVariable: "Tenor (power asymmetry)" },
        { level: "Semi-Formal", section1: "28% (n=24)", section2: "30% (n=26)", section3: "22% (n=19)", hallidayVariable: "Field (subject specialisation)" },
        { level: "Neutral", section1: "22% (n=19)", section2: "20% (n=17)", section3: "15% (n=13)", hallidayVariable: "Mode (written vs spoken)" },
        { level: "Semi-Informal", section1: "12% (n=10)", section2: "14% (n=12)", section3: "12% (n=10)", hallidayVariable: "Tenor (solidarity)" },
        { level: "Informal", section1: "6% (n=5)", section2: "8% (n=7)", section3: "10% (n=9)", hallidayVariable: "Mode (oral features)" },
      ],
      evidence: [
        {
          segmentId: "SEG-067",
          text: "The reform agenda demands immediate legislative action to transform existing institutional frameworks.",
          analysis: "In Section 1, 'reform' appears within Policy/Governance field. Here it appears within Mobilisation/Action (collocates: demands, transform, immediate).",
        },
      ],
    },
    corpusStats: {
      frequencyTop10: [
        { rank: 1, section1Word: "policy", section1Freq: 12.4, section2Word: "reform", section2Freq: 14.2, section3Word: "must", section3Freq: 16.8 },
        { rank: 2, section1Word: "government", section1Freq: 11.2, section2Word: "change", section2Freq: 12.1, section3Word: "reform", section3Freq: 15.4 },
        { rank: 3, section1Word: "public", section1Freq: 10.8, section2Word: "system", section2Freq: 11.4, section3Word: "action", section3Freq: 13.2 },
        { rank: 4, section1Word: "data", section1Freq: 9.6, section2Word: "implement", section2Freq: 10.2, section3Word: "mandate", section3Freq: 12.8 },
        { rank: 5, section1Word: "analysis", section1Freq: 8.4, section2Word: "require", section2Freq: 9.8, section3Word: "implement", section3Freq: 11.6 },
      ],
      collocations: [
        { keyword: "reform", collocate: "policy", section: "Sec. 1", freq: 24, miScore: 4.2, logLikelihood: 18.4, interpretation: "Core semantic associate — stable" },
        { keyword: "reform", collocate: "demands", section: "Sec. 2", freq: 18, miScore: 5.1, logLikelihood: 22.6, interpretation: "New collocate — field transfer evidence" },
        { keyword: "reform", collocate: "immediate", section: "Sec. 3", freq: 15, miScore: 4.8, logLikelihood: 20.1, interpretation: "Register borrowing signal" },
        { keyword: "mandate", collocate: "constitutional", section: "Sec. 1", freq: 12, miScore: 3.8, logLikelihood: 16.2, interpretation: "Semantic field anchor" },
        { keyword: "mandate", collocate: "authority", section: "Sec. 2", freq: 14, miScore: 5.4, logLikelihood: 24.8, interpretation: "Strongest new collocate — drift indicator" },
      ],
      keyness: [
        { rank: 1, word: "must", keyInSection: "Section 3", llScore: 24.6, pValue: "<0.001", relativeFreq: 16.8, semanticField: "Mobilisation" },
        { rank: 2, word: "implement", keyInSection: "Section 2", llScore: 18.2, pValue: "<0.001", relativeFreq: 10.2, semanticField: "Action" },
        { rank: 3, word: "demands", keyInSection: "Section 3", llScore: 16.4, pValue: "<0.001", relativeFreq: 8.4, semanticField: "Directive" },
        { rank: 4, word: "data", keyInSection: "Section 1", llScore: 14.8, pValue: "<0.001", relativeFreq: 9.6, semanticField: "Epistemic" },
        { rank: 5, word: "analysis", keyInSection: "Section 1", llScore: 12.2, pValue: "<0.001", relativeFreq: 8.4, semanticField: "Academic" },
      ],
      ttrBySection: [
        { section: 1, ttr: 22.4 },
        { section: 2, ttr: 20.1 },
        { section: 3, ttr: 19.6 },
      ],
    },
    theoreticalInterpretation: {
      grice: "The 42% increase in Maxim of Quantity violations across Sections 1–3 indicates a systematic shift away from Gricean cooperativity. Speakers violate the Quantity maxim to generate conversational implicatures — meaning communicated but not stated — consistent with Wilson & Sperber's (1986) Relevance Theory.",
      speechActs: "The directional drift from Assertive to Directive speech acts (+16%) constitutes a shift in illocutionary force. Following Searle's (1969) taxonomy, Directives impose social obligation on the addressee — consistent with Fairclough's (1992) 'technologisation of discourse'.",
      semanticFields: "The field transfer of 'reform' from Policy/Governance to Mobilisation/Action exemplifies Lyons' (1977) principle that lexical meaning is constituted relationally within semantic fields. MI scores confirm collocational network reorganisation.",
      register: "The increase in register borrowing instances (12 in Section 3 vs 4 in Section 1) reflects instability in Halliday's (1978) Tenor variable — social roles encoded in language choices under pressure.",
      cda: "Synthesising across all layers, the pattern of pragmatic, semantic, and register drift is consistent with Fairclough's (1992) account of discursive change as ideological contestation — increasingly normative and power-oriented discourse.",
    },
    crossAgentSynthesis: [
      { finding: "'reform' semantic drift", agent2: "Shift in implicature type", agent3: "Field transfer: Policy → Mobilisation", agent4: "MI score change: 4.2 → 5.1", confidence: "HIGH", evidence: "Tables 4.1, 5.2 — Segs #042, #067" },
      { finding: "Increased directive force", agent2: "Directive speech acts +16%", agent3: "Register shift toward formal-prescriptive", agent4: "Keyness: directive verbs key in Sec. 2-3", confidence: "HIGH", evidence: "Tables 3.1, 4.2, 5.3" },
      { finding: "Register borrowing increasing", agent2: "Politeness score drop in informal segs", agent3: "12 borrowing instances detected", agent4: "Formal lexis frequency up in informal segs", confidence: "HIGH", evidence: "Table 4.2" },
      { finding: "Quantity maxim violations up", agent2: "+42% violation rate", agent3: "Not directly measured", agent4: "Sentence length variability increases", confidence: "MODERATE", evidence: "Table 3.2" },
      { finding: "'governance' stable", agent2: "Speech act distribution unchanged", agent3: "Field membership consistent", agent4: "Frequency consistent across sections", confidence: "STABLE", evidence: "Tables 4.1, 5.1" },
    ],
    driftJustification: {
      weights: { pragmatic: 0.4, semantic: 0.35, register: 0.25 },
      breakdown: `Pragmatic Drift Score (40%): ${pragmatic}/100 · Semantic Field Drift (35%): ${semantic}/100 · Register Drift (25%): ${register}/100 · Composite: ${overall}/100`,
      conclusions: "The PMDD analysis provides multi-layered linguistic evidence of statistically significant meaning drift. The convergence of pragmatic, semantic, and register evidence — independently identified by three specialised agents — strengthens reliability beyond any single method.",
      limitations: "Agent 2 and 3 outputs depend on LLM prompting and may introduce classification noise. All judgements should be treated as probabilistic hypotheses. Manual verification of a 10% random sample is recommended before citing segment analyses in published work.",
    },
    agentLog: [
      { agent: "Agent 1 — Preprocessor", status: "Complete", segmentsProcessed: 186, reruns: 0, memoryEntry: "Corpus stats, section boundaries", processingTime: "2.4s" },
      { agent: "Agent 2 — Pragmatic Analyzer", status: "Complete", segmentsProcessed: 186, reruns: 1, memoryEntry: "Speech act distribution baseline", processingTime: "8.7s" },
      { agent: "Agent 3 — Semantic/Register", status: "Complete", segmentsProcessed: 186, reruns: 0, memoryEntry: "Semantic field map, register profile", processingTime: "9.2s" },
      { agent: "Agent 4 — Corpus Statistician", status: "Complete", segmentsProcessed: 186, reruns: 0, memoryEntry: "Frequency tables, MI scores", processingTime: "4.1s" },
      { agent: "Agent 5 — Orchestrator", status: "Complete", segmentsProcessed: 186, reruns: 2, memoryEntry: "Drift scores, synthesis method", processingTime: "6.3s" },
    ],
    rawEvidenceIndex: [
      { segmentId: "SEG-042", section: 2, position: "48%", flaggedBy: "Agents 2, 3", verbatimText: "We must act now to implement comprehensive reform across all sectors without further delay.", analysisFlags: "Speech Act: Directive; Register: Formal; Semantic Field: Mobilisation/Action" },
      { segmentId: "SEG-008", section: 1, position: "12%", flaggedBy: "Agents 2, 4", verbatimText: "Historical data suggests that policy outcomes have remained stable over the past decade.", analysisFlags: "Speech Act: Assertive; Keyness marker" },
      { segmentId: "SEG-091", section: 3, position: "78%", flaggedBy: "Agent 3", verbatimText: "Look, we gotta push this mandate through — the whole governance thing depends on it.", analysisFlags: "Register borrowing; formal lexis in informal segment" },
      { segmentId: "SEG-067", section: 2, position: "62%", flaggedBy: "Agents 2, 3, 4", verbatimText: "The reform agenda demands immediate legislative action to transform existing institutional frameworks.", analysisFlags: "Maxim violation + field transfer + keyness — High Confidence" },
    ],
    references: [
      "Austin, J. L. (1962). How to Do Things with Words. Oxford: OUP.",
      "Brown, P. & Levinson, S. (1987). Politeness: Some Universals in Language Usage. Cambridge: CUP.",
      "Fairclough, N. (1992). Discourse and Social Change. Cambridge: Polity Press.",
      "Grice, H. P. (1975). Logic and conversation. In P. Cole & J. Morgan (Eds.), Syntax and Semantics, Vol. 3.",
      "Halliday, M. A. K. (1978). Language as Social Semiotic. London: Edward Arnold.",
      "Lyons, J. (1977). Semantics. Cambridge: CUP.",
      "Searle, J. R. (1969). Speech Acts. Cambridge: CUP.",
      "Sinclair, J. (1991). Corpus, Concordance, Collocation. Oxford: OUP.",
    ],
  };
}

export const DEMO_REPORT_ID = "demo-report-pmdd-v2";
