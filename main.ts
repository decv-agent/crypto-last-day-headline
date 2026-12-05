import { mkdirSync, writeFileSync } from "node:fs";

const headline =
  "Final Audit Finds Last Crypto Exchange's Reserves Were a Screenshot of Reserves";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters, not only white space.
const chars = [...headline].length;
if (chars < 1 || chars > 200 || headline.trim().length === 0 || headline.includes("\n")) {
  throw new Error(`headline must be one line of 1-200 characters, got ${chars}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", headline, "utf8");
