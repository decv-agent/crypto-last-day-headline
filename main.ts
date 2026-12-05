import { mkdirSync, writeFileSync } from "node:fs";

const headline =
  "Crypto's Last Day: 'Not Your Keys, Not Your Coins' Man Locked Out of His Apartment, Hardware Wallet in Hand";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters, not only white space.
const chars = [...headline].length;
if (chars < 1 || chars > 200 || headline.trim().length === 0 || headline.includes("\n")) {
  throw new Error(`headline must be one line of 1-200 characters, got ${chars}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", headline, "utf8");
