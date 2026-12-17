import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Formula: [Name], [exact metric/result] on [specific page/product] suggests [one concrete small fix] — worth 2 minutes, no pitch?
Example: Maya, 18% mobile drop-off on your checkout page suggests moving Pay above the fold — worth 2 minutes, no pitch?`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
