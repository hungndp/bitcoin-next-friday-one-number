// Bitcoin Next Friday: One Number, One Reason
// One exact USD call for Friday, Dec 18, 2026, plus the single flow
// mechanism behind it. Deterministic: no network, no randomness, no clock.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- SETUP: the dated call -------------------------------------------------
const SETUP = "BTC $45,180 next Friday, Dec 18:";

// --- PUNCH: the one reason, sized against daily miner issuance ------------
const PUNCH =
  "ETF redemptions hit thin holiday books, forcing BlackRock IBIT to sell 3x the 450 BTC miners issue that day.";

// --- helpers ---------------------------------------------------------------
function assemble(setup: string, punch: string): string {
  return `${setup.trim()} ${punch.trim()}`;
}

function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry.txt must be 1-160 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry.txt must be one line");
  }
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// --- main ------------------------------------------------------------------
const entry = assemble(SETUP, PUNCH);
assertGate(entry);

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), entry, "utf8");
console.log(`wrote ${[...entry].length} chars to ${join(dir, "entry.txt")}`);
