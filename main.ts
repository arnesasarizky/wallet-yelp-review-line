// Your Wallet's One-Line Yelp Review of Your Spending
// A deterministic one-liner: the wallet rates its owner's habits.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★★☆☆☆ Would not recommend: $54.20 at 2:04 a.m. for LED socks he'll wear once, and Calm at $14.99/mo since February to soothe a man asleep by the intro — I'm thin, he's hopeful, we cope.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review + "\n", "utf8");
