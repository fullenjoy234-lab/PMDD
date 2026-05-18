import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import type { PMDDReport } from "../types";

const styles = StyleSheet.create({
  page: { padding: 40, fontSize: 10, fontFamily: "Helvetica" },
  title: { fontSize: 18, marginBottom: 8, fontWeight: "bold" },
  subtitle: { fontSize: 11, marginBottom: 16, color: "#444" },
  section: { marginTop: 16, marginBottom: 8 },
  heading: { fontSize: 12, fontWeight: "bold", marginBottom: 6, color: "#0891b2" },
  body: { fontSize: 9, lineHeight: 1.5, marginBottom: 4 },
  scoreBox: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 12,
    padding: 12,
    backgroundColor: "#f0f9ff",
  },
  score: { fontSize: 14, fontWeight: "bold" },
  table: { marginTop: 8 },
  row: { flexDirection: "row", borderBottomWidth: 0.5, borderColor: "#ccc", paddingVertical: 4 },
  cell: { flex: 1, fontSize: 8 },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    fontSize: 7,
    color: "#888",
    textAlign: "center",
  },
});

export function ReportPDF({ report }: { report: PMDDReport }) {
  return (
    <Document title={`PMDD Report — ${report.meta.corpusName}`}>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>PMDD — Pragmatic Meaning Drift Detector</Text>
        <Text style={styles.subtitle}>
          Agentic AI Linguistic Analysis Report | {report.meta.systemVersion}
        </Text>
        <Text style={styles.body}>Corpus: {report.meta.corpusName}</Text>
        <Text style={styles.body}>
          Analysis Date: {new Date(report.meta.analysisDate).toLocaleString()} UTC
        </Text>
        <Text style={styles.body}>
          Format: .{report.meta.fileFormat} | Tokens: {report.meta.totalTokens} | Sections:{" "}
          {report.meta.sections}
        </Text>

        <View style={styles.scoreBox}>
          <View>
            <Text style={styles.score}>{report.scores.overall}/100</Text>
            <Text>Overall Drift</Text>
          </View>
          <View>
            <Text style={styles.score}>{report.scores.pragmatic}</Text>
            <Text>Pragmatic</Text>
          </View>
          <View>
            <Text style={styles.score}>{report.scores.semantic}</Text>
            <Text>Semantic</Text>
          </View>
          <View>
            <Text style={styles.score}>{report.scores.register}</Text>
            <Text>Register</Text>
          </View>
        </View>

        <Text style={styles.heading}>Executive Summary</Text>
        <Text style={styles.body}>{report.executiveSummary}</Text>

        <Text style={styles.footer}>
          Confidential Research Output — For Academic Use | PMDD v2.0 | Page 1
        </Text>
      </Page>

      <Page size="A4" style={styles.page}>
        <Text style={styles.heading}>Section A — Pragmatic Drift Analysis</Text>
        <View style={styles.table}>
          <View style={styles.row}>
            <Text style={[styles.cell, { fontWeight: "bold" }]}>Speech Act</Text>
            <Text style={styles.cell}>Sec 1</Text>
            <Text style={styles.cell}>Sec 2</Text>
            <Text style={styles.cell}>Sec 3</Text>
            <Text style={styles.cell}>Drift</Text>
          </View>
          {report.pragmatic.speechActs.map((row) => (
            <View key={row.type} style={styles.row}>
              <Text style={styles.cell}>{row.type}</Text>
              <Text style={styles.cell}>{row.section1}%</Text>
              <Text style={styles.cell}>{row.section2}%</Text>
              <Text style={styles.cell}>{row.section3}%</Text>
              <Text style={styles.cell}>{row.drift}</Text>
            </View>
          ))}
        </View>

        <Text style={[styles.heading, { marginTop: 16 }]}>Gricean Maxim Violations</Text>
        {report.pragmatic.griceanViolations.map((row) => (
          <Text key={row.maxim} style={styles.body}>
            {row.maxim}: Sec1={row.section1} Sec2={row.section2} Sec3={row.section3} ({row.change})
          </Text>
        ))}

        <Text style={styles.footer}>
          Confidential Research Output — For Academic Use | PMDD v2.0 | Page 2
        </Text>
      </Page>

      <Page size="A4" style={styles.page}>
        <Text style={styles.heading}>Section B — Semantic Field & Register</Text>
        {report.semanticRegister.driftMap.map((row) => (
          <Text key={row.keyword} style={styles.body}>
            {row.keyword}: {row.field1} → {row.field2} → {row.field3} [{row.driftType}]
          </Text>
        ))}

        <Text style={[styles.heading, { marginTop: 12 }]}>Section C — Corpus Statistics</Text>
        {report.corpusStats.collocations.slice(0, 5).map((row, i) => (
          <Text key={i} style={styles.body}>
            {row.keyword}+{row.collocate} ({row.section}) MI={row.miScore}
          </Text>
        ))}

        <Text style={[styles.heading, { marginTop: 12 }]}>Cross-Agent Synthesis</Text>
        {report.crossAgentSynthesis.map((row, i) => (
          <Text key={i} style={styles.body}>
            [{row.confidence}] {row.finding}
          </Text>
        ))}

        <Text style={[styles.heading, { marginTop: 12 }]}>Conclusions</Text>
        <Text style={styles.body}>{report.driftJustification.conclusions}</Text>
        <Text style={styles.body}>{report.driftJustification.limitations}</Text>

        <Text style={styles.footer}>
          End of PMDD Analysis Report — Generated by 5-Agent System | Page 3
        </Text>
      </Page>
    </Document>
  );
}
