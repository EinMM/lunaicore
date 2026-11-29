// requirements:check: the graphics-memory numbers that repeat on several pages must agree.
// Six files carry them: the EN and AR /downloads/ summary, the EN and AR /start/ landing summary and the
// EN and AR requirements pages. The docs page tables are the reference; the summaries must give the same
// whole-GB figures for Qwen3.5 4B, Gemma 4 E2B and Gemma 4 12B. No dependencies. Run: npm run requirements:check
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8").replace(/\r\n/g, "\n");
const errors = [];
const MODELS = ["Qwen3.5 4B", "Gemma 4 E2B", "Gemma 4 12B"];
const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function tableRow(text, model) {
  const line = text.split("\n").find((l) => l.startsWith(`| ${model} |`));
  if (!line) return null;
  return line.split("|").map((c) => c.trim())[3]; // | model | file | card GB | tested |
}

const reference = {};
for (const lang of ["en", "ar"]) {
  const text = read(`src/content/manual/${lang}/requirements.md`);
  reference[lang] = Object.fromEntries(MODELS.map((m) => [m, tableRow(text, m)]));
  for (const m of MODELS) if (!reference[lang][m]) errors.push(`${lang}/requirements.md: no table row for ${m}`);
}
for (const m of MODELS) if (reference.en[m] !== reference.ar[m]) errors.push(`requirements: EN ${reference.en[m]} and AR ${reference.ar[m]} differ for ${m}`);

// Every "N GB for <model>" (EN) and "N جيجابايت لنموذج <model>" (AR) in the four components.
for (const file of ["DownloadsEn", "DownloadsAr", "LandingEn", "LandingAr"]) {
  const text = read(`src/components/${file}.astro`);
  let found = 0;
  for (const m of MODELS) {
    const patterns = [new RegExp(`(\\d+) GB for ${escape(m)}`, "g"), new RegExp(`(\\d+) جيجابايت لنموذج ${escape(m)}`, "g")];
    for (const pattern of patterns) {
      for (const hit of text.matchAll(pattern)) {
        found++;
        if (hit[1] !== reference.en[m]) errors.push(`${file}.astro: "${hit[0]}" but the requirements table says ${reference.en[m]} GB for ${m}`);
      }
    }
  }
  if (found < 3) errors.push(`${file}.astro: expected the three model figures, found ${found}`);
}
console.log(`requirements:check: reference ${MODELS.map((m) => `${m} ${reference.en[m]}`).join(", ")}`);
for (const e of errors) console.log(`  ERROR: ${e}`);
if (errors.length) {
  console.log(`requirements:check failed: ${errors.length} error(s)`);
  process.exit(1);
}
console.log("requirements:check ok (the requirements tables and the four summaries agree)");
