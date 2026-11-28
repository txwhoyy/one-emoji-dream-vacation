import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "🗻", "utf8");
console.log("Wrote one emoji to /output/entry.txt: 🗻");
