// Missed the 9 AM Call: writes one excuse line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry — I joined the wrong 9 AM call and gave my update, confidently, to strangers.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
