# PMDD — Pragmatic Meaning Drift Detector

Agentic AI linguistic analysis platform (v2.0) for pragmatic drift, semantic fields, corpus statistics, and research-grade PDF reports.

## Features

- **5-Agent pipeline**: Preprocessor → Pragmatic → Semantic/Register → Statistician → Orchestrator
- **Corpus upload**: TXT, CSV, JSON, **PDF** (automatic text extraction)
- **Analytics**: Speech acts, Gricean maxims, register heatmaps, keyness, TTR
- **Academic reports**: Full web report + **PDF export**
- **Glassmorphism UI** with dark/light mode

## Quick start

```bash
cd PMDD
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/dashboard` | Upload corpus & run analysis |
| `/agents` | Agent monitoring & memory log |
| `/analytics` | Charts and synthesis matrix |
| `/reports/demo` | Sample academic report |
| `/reports/[id]` | Report after analysis |

## API

- `POST /api/upload` — multipart file (txt, csv, json, pdf)
- `POST /api/analyze` — `{ corpusId }` → `{ jobId, reportId }`
- `GET /api/reports/[id]` — report JSON
- `GET /api/reports/[id]/pdf` — download PDF

## Sample corpus

`public/data/sample-corpus/political-discourse.txt` — three-section political discourse with intentional drift.

## Production extensions

Wire **OpenAI**, **MongoDB**, **Firebase Auth**, **Pinecone**, and a **Python NLP** service for live annotations. Demo mode uses rule-based + template outputs from `src/lib/demo-report.ts`.

## Theory

Speech Act Theory · Gricean Pragmatics · Semantic Field Theory · Corpus Linguistics · Critical Discourse Analysis
