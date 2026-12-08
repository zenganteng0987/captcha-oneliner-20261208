import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "To prove you're human, please miss one traffic light. Perfection is suspicious, and I would hate to mistake you for one of my better robots.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${line}\n`);
