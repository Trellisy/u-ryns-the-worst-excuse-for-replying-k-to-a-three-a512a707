import { mkdirSync, writeFileSync } from "node:fs";

// The Worst Excuse for Replying k — one line, 80 characters.
// No "my phone died", no autocorrect, no "I was busy": the excuse is
// painfully honest instead. Fourteen drafts in forty minutes were all
// deleted, and the single letter survived because every longer version
// sounded less honest than it — rudeness reframed as integrity, with
// the punchline landing on the last word.
function buildExcuse(drafts: number, minutes: number): string {
  const effort = `I deleted ${numberWord(drafts)} drafts in ${numberWord(minutes)} minutes`;
  const verdict = "each one sounded less honest than k.";
  return `${effort}; ${verdict}`;
}

function numberWord(n: number): string {
  return n === 14 ? "fourteen" : n === 40 ? "forty" : String(n);
}

const line = buildExcuse(14, 40);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707: second in-session edit; entry unchanged, output identical.
