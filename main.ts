// The machine keeps receipts: a weekend ledger, read back on Monday.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Saturday: 14 cups for your book club. Sunday, 2 a.m.: one 'emergency' decaf. Monday, 6:58: Brew — I'm not slow, I'm rationing the survivor.";

const charCount = [...excuse].length;

if (charCount > 160) {
  throw new Error(`Entry is ${charCount} characters; the cap is 160.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");

console.log(excuse);
console.log(`(${charCount}/160 characters)`);
