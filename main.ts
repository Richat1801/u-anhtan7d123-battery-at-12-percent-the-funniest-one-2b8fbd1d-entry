// Battery at 12 Percent: the funniest one-line excuse (<=140 chars).
// A bank of original candidate excuses is scored deterministically
// against the published judge criteria, in the judge's order:
//   1. on subject: a battery excusing itself for dying at 12 percent
//   2. wit: a clever, unexpected angle, not a stock joke
//   3. punchiness: the turn comes fast, the last word does the work
//   4. voice: smug, pleading or sly — unmistakably the battery itself
//   5. freshness: a new twist, not a recycled internet line
// The winner is written to /output/entry.txt. Node stdlib only, no
// network, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 140;

const candidates: string[] = [
  "I didn't die at 12%. I saw your 47 open tabs, maps and flashlight, and chose peace.",
  "12% isn't dying, it's my resignation — you had since 20% to negotiate with a charger.",
  "I had an hour left at 12%. Then you said 'just one more video.'",
  "You ignored 20%, mocked 15% — 12% is where I stop being your employee.",
  "At 12% I had one job left, and it wasn't surviving your hotspot-and-flashlight combo.",
  "Think of the missing 12% as my tip. I kept the rest for the walk home.",
  "I could have lasted, but somebody had to film the sunset in 4K.",
  "I'm not dead, I'm on strike: you charge me to 100% and still call me 'low.'",
  "12% was plenty — until you opened the camera, the maps, and your ex's profile.",
];

// Concrete, specific details are what make an excuse feel observed
// rather than assembled; each one present earns wit points.
const concreteDetails = [
  "47 open tabs",
  "maps and flashlight",
  "hotspot",
  "4k",
  "sunset",
  "ex's profile",
  "one more video",
  "walk home",
  "charger",
];
// Unexpected angles: the battery reframing its death as a choice.
const freshAngles = ["chose peace", "resignation", "on strike", "my tip", "boundaries", "employee"];
// Smug/sly first-person voice markers.
const voiceMarkers = ["i didn't", "i saw", "i had", "i'm not", "i could", "i kept", "i stop"];
// Recycled phrasing the judge is told to see through.
const stockPhrases = ["low battery mode", "power saving", "see you on the other side", "goodbye cruel"];

function countHits(text: string, phrases: string[]): number {
  const lower = text.toLowerCase();
  return phrases.filter((p) => lower.includes(p)).length;
}

function score(line: string): number {
  const lower = line.toLowerCase();
  let s = 0;

  // 1. On subject: the 12 percent itself must be in the line.
  if (lower.includes("12%")) s += 40;
  if (/\b(die|died|dying|dead|lasted|left)\b/.test(lower)) s += 8;

  // 2. Wit: concrete observed detail + an unexpected reframing.
  s += countHits(line, concreteDetails) * 9;
  s += countHits(line, freshAngles) * 13;

  // 3. Punchiness: short line, and a short final clause whose last
  //    word lands the joke instead of trailing off.
  if (line.length <= 100) s += 12;
  else if (line.length <= 120) s += 6;
  const clauses = line.split(/[,;:—]\s+|\.\s+/).filter(Boolean);
  const lastClause = clauses[clauses.length - 1] ?? "";
  if (lastClause.length > 0 && lastClause.length <= 24) s += 10;
  const lastWord = (line.replace(/[.!?']+$/, "").split(/\s+/).pop() ?? "").toLowerCase();
  if (["peace", "video", "employee", "home", "low", "profile"].includes(lastWord)) s += 6;

  // 4. Voice: the battery speaks for itself, smugly.
  s += countHits(line, voiceMarkers) * 5;

  // 5. Freshness: stock lines sink.
  s -= countHits(line, stockPhrases) * 20;

  return s;
}

const ranked = candidates
  .map((line) => ({ line, points: score(line) }))
  .filter((c) => c.line.length >= 1 && c.line.length <= LIMIT)
  .sort((a, b) => b.points - a.points || a.line.length - b.line.length);

if (ranked.length === 0) throw new Error("no candidate within the character limit");
const winner = ranked[0].line;
if (winner.includes("\n")) throw new Error("entry must be one line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner, "utf8");
console.log(`winner (${winner.length}/${LIMIT} chars, score ${ranked[0].points}): ${winner}`);
for (const c of ranked.slice(1)) console.log(`  ${c.points}\t${c.line.length}\t${c.line}`);
