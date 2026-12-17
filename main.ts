import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Formula: [Name], your [artifact] [broke/404'd] at [exact time] — [N] clicks since, still broken. Want the screenshot?
Example: Dana, your pricing-page 'Start free' button 404'd at 2:14 a.m. — 37 clicks since, still broken. Want the screenshot?`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
