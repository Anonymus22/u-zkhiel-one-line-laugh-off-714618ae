import { mkdirSync, writeFileSync } from "node:fs";

// One original joke line for the One-Line Laugh-Off.
// It must stand alone on a cold read: a domestic robot, a sudden twist,
// and no setup notes or explanation.
const JOKE =
  "My Roomba escaped last week. Now it sends postcards from the neighbors' house and refuses to come home.";

// Enforce the gate in code: 1-200 characters, single line, not only whitespace.
if (JOKE.length < 1 || JOKE.length > 200) {
  throw new Error(`Joke must be 1-200 characters, got ${JOKE.length}`);
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  throw new Error("Joke must be a single line");
}
if (JOKE.trim().length === 0) {
  throw new Error("Joke must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
// No trailing newline: the gate counts characters.
writeFileSync("/output/entry.txt", JOKE, "utf8");
