import { mkdirSync, writeFileSync } from "node:fs";

// Warning Label for Humans: One Line, Big Laugh
// A single-line safety warning label for every human being (<=160 chars).
const LINE =
  "WARNING: This human runs on caffeine, spite, and 3% battery. Do not shake, do not restart, and never ask for directions — it will confidently get you lost.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
