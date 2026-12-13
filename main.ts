// Your Wallet's One-Line Yelp Review of Your Spending
// A put-upon wallet, reviewing its owner like a restaurant it
// keeps getting dragged back to against its better judgment.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const stars = "★☆☆☆☆";
const visit =
  "Regular here, sadly: dragged in at 2:13 a.m. for a $47 'emergency' air fryer";
const subscription =
  "still billed $12/mo for a gym app untouched since January";
const verdict = "Wouldn't trade owners; receipts kept as evidence.";

const review = `${stars} ${visit}, ${subscription}. ${verdict}`;

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review, "utf8");
