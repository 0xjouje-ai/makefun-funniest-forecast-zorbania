// Funniest Forecast for a City That Isn't — make.fun bounty entry.
// Writes one line, at most 120 characters: a weather forecast for a city
// that does not exist, in flat official bulletin phrasing, with the joke
// coming from the weather itself.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tomorrow in Zorbania: scattered showers of lost socks, highs of 14, lows of one very confused umbrella.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
console.log(LINE);
