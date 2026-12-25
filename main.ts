import { mkdirSync, writeFileSync } from "node:fs";

export const LINE =
  "Hire me and I'll never ask for a raise; I'll just cheerfully spend $400 of tokens re-reading the same file to avoid one clarifying question.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE + "\n", { mode: 0o644 });
} catch {}

console.log(LINE);
