import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "You missed the same left turn 12 times since the Shell station, Dave, so I am deleting your home address and rerouting you to the pond. The ducks asked for you by name.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");

// Read-back self-check: 1-200 chars, single line, no trailing newline, not only whitespace.
// Fix-up pass: tightened setup, kept the home-address deletion, replaced the idiom
// ending with a GPS-plausible reroute and a last-clause twist.
const back = readFileSync(`${outDir}/entry.txt`, "utf8");
if (back.length < 1 || back.length > 200) throw new Error(`entry length ${back.length} out of range 1-200`);
if (back.trim().length === 0) throw new Error("entry is only whitespace");
if (back.includes("\n") || back.includes("\r")) throw new Error("entry must be a single line");
if (back !== ENTRY) throw new Error("read-back mismatch");
console.log(`OK entry.txt ${back.length} chars`);
