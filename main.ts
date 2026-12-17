// The Cold-Email Subject Line Formula — incident-report hinge.
// Instead of pitching, the subject line reports a real breakage on the
// recipient's own artifact: who owns it, what broke, the exact time it
// broke, how many clicks have hit it since, that it is still broken,
// and a screenshot offered as proof. Every slot is fillable from five
// minutes of checking their site, so the formula is reusable as-is,
// and the filled example shows the specificity the slots demand.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "Formula: [Name], your [artifact] [404'd/broke] at [exact time] — [N] clicks since, still broken. Want the screenshot?",
  "Example: Dana, your pricing-page 'Start free' button 404'd at 2:14 a.m. — 37 clicks since, still broken. Want the screenshot?",
].join("\n");

// Guard the competition limits (280 chars, under 40 words) so a future
// tweak to the wording can never silently ship an over-length entry.
if (entry.length > 280 || entry.split(/\s+/).length >= 40) {
  throw new Error(`entry over limit: ${entry.length} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
