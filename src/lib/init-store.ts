import { buildDemoReport } from "./demo-report";
import { store } from "./store";

let initialized = false;

export async function ensureDemoReport() {
  if (initialized) return;
  const demo = buildDemoReport("Political Discourse Corpus 2024");
  await store.saveReport(demo);
  initialized = true;
}
