import { mkdirSync, writeFileSync } from "node:fs";

// The dying battery's last words at 1% — the entry line, verbatim.
const LINE = "I held on through the alarm, the maps, and the 2 a.m. text to your ex. You're welcome.";

// Gate: the sealed scorer only accepts 1-200 chars, not whitespace-only.
// Reject anything outside the gate instead of writing an invalid entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(
    `entry line fails the 1-200 char gate: ${LINE.length} chars, whitespace-only=${LINE.trim().length === 0}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
