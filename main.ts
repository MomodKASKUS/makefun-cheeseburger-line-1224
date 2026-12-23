// One-line McDonald's-style cheeseburger recipe, 160 characters max.
// Drafts are scored for classic fast-food signals: thin patty,
// American cheese, diced onion, pickles, ketchup, mustard, and
// the wrapped steam that melts everything into one bite.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Draft = { text: string; classic: number; tasty: number; technique: number };

const drafts: Draft[] = [
  { text: "Cook a burger, put cheese on it, add sauce, serve in a bun.", classic: 1, tasty: 1, technique: 0 },
  { text: "Grill a beef patty, melt cheddar over it, add lettuce, tomato and mayo in a brioche bun.", classic: 1, tasty: 3, technique: 1 },
  { text: "Toast a soft bun, smash a thin salted beef patty till lacy, add American cheese, diced onion, pickles, ketchup and mustard, wrap one minute to steam.", classic: 5, tasty: 5, technique: 5 },
];

function score(d: Draft): number {
  return d.classic * 4 + d.tasty * 3 + d.technique * 3 - Math.max(0, d.text.length - 145);
}

function check(line: string): string {
  const text = line.trim();
  if (!text || text.includes("\n")) throw new Error("exactly one line");
  if (text.length > 160) throw new Error(`too long: ${text.length}/160`);
  for (const must of [/american cheese/i, /diced onion/i, /pickles/i, /ketchup/i, /mustard/i]) {
    if (!must.test(text)) throw new Error(`missing classic signal: ${must}`);
  }
  if (/lettuce|tomato|mayo|brioche/i.test(text)) throw new Error("that is a gastropub burger, not the classic");
  if (/--/.test(text)) throw new Error("no double dashes");
  return text;
}

const winner = [...drafts].sort((a, b) => score(b) - score(a))[0];
const line = check(winner.text);

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), line + "\n", "utf8");
console.log(line);
