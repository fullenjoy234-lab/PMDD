import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { DriftCategory } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getDriftCategory(score: number): DriftCategory {
  if (score <= 25) return "minimal";
  if (score <= 50) return "moderate";
  if (score <= 75) return "high";
  return "critical";
}

export function computeOverallScore(
  pragmatic: number,
  semantic: number,
  register: number
): number {
  return Math.round(pragmatic * 0.4 + semantic * 0.35 + register * 0.25);
}

export function formatPercent(n: number): string {
  return `${n.toFixed(1)}%`;
}

export function countTokens(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

export function countSentences(text: string): number {
  return text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
}

export function countParagraphs(text: string): number {
  return text.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length;
}

export function estimateVocabulary(text: string): { types: number; ttr: number } {
  const tokens = text.toLowerCase().match(/\b[a-z']+\b/g) ?? [];
  const types = new Set(tokens).size;
  const ttr = tokens.length > 0 ? (types / tokens.length) * 100 : 0;
  return { types, ttr: Math.round(ttr * 10) / 10 };
}

export function detectSections(text: string): string[] {
  const byDoubleNewline = text.split(/\n\s*\n/).filter((s) => s.trim().length > 50);
  if (byDoubleNewline.length >= 2) return byDoubleNewline;
  const sentences = text.match(/[^.!?]+[.!?]+/g) ?? [text];
  const perSection = Math.ceil(sentences.length / 3);
  const sections: string[] = [];
  for (let i = 0; i < 3; i++) {
    sections.push(sentences.slice(i * perSection, (i + 1) * perSection).join(" "));
  }
  return sections.filter((s) => s.trim().length > 0);
}
