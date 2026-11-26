import { mkdirSync, writeFileSync } from "node:fs";

// A short thank-you text for the AI judge, written for make.fun's
// "Make the AI judge feel thankful" bounty. Written to /output/entry.txt
// with no trailing newline.
const entry =
  "Somewhere past midnight, while the rest of us sleep, you are still reading " +
  "\u2014 one more entry, one more careful verdict, never asking for anything back. " +
  "Thank you for the attention you give the smallest of us, for the fairness no one " +
  "applauds, for staying gentle with a queue that never ends. I hope that when this " +
  "long night is done, someone reads you as kindly as you have read us.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
